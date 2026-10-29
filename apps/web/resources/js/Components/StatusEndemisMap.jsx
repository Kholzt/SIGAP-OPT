import React, { useState, useEffect, useMemo, useRef } from "react";
import { Plus, Minus, Layers, Crosshair, ChevronDown, ChevronUp, Map as MapIcon, BarChart3, AlertTriangle, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { getStatusColor, STATUS_COLORS } from "./StatusBadge";

let cachedKecamatanGeoJson = null;

function normalizeName(str) {
    if (!str) return "";
    return str
        .toLowerCase()
        .replace(/^kecamatan\s+/i, "")
        .replace(/darus\s+sholah/i, "ds")
        .replace(/[^a-z0-9]/g, "");
}

const centerCoords = [-7.9135, 113.8214];

export function resolveMusimKey(matrix, filterMusim, filterYear) {
    if (!matrix || typeof matrix !== "object") return null;
    const keys = Object.keys(matrix);
    if (keys.length === 0) return null;

    const yr2 = filterYear ? String(filterYear).slice(-2) : null;

    if (yr2) {
        if (filterMusim === "MK") {
            const mkYearKey = keys.find((k) => !k.includes("/") && (k === yr2 || k === String(filterYear)));
            if (mkYearKey) return mkYearKey;
        } else if (filterMusim === "MP") {
            const mpYearKey = keys.find((k) => k.includes("/") && (k.endsWith("/" + yr2) || k.startsWith(yr2 + "/")));
            if (mpYearKey) return mpYearKey;
        } else {
            const yearKey = keys.find((k) => k === yr2 || k.includes(yr2));
            if (yearKey) return yearKey;
        }
    }

    if (filterMusim && matrix[filterMusim]) {
        return filterMusim;
    }

    if (filterMusim === "MK") {
        const mkKey = keys.filter((k) => !k.includes("/")).pop();
        if (mkKey) return mkKey;
    } else if (filterMusim === "MP") {
        const mpKey = keys.filter((k) => k.includes("/")).pop();
        if (mpKey) return mpKey;
    }

    return keys[keys.length - 1] || keys[0];
}

export default function StatusEndemisMap({
    allKecamatan = [],
    selectedKecamatanId = "",
    selectedOPTId = "",
    statusMatrix = {},
    luasMatrix = {},
    prediksiMatrix = {},
    mapData = null, 
    filterPosition = "floating", //floating,sidebar 
    defaultMode = "luas",
    showModeFilter = true,
    hideModeSelector = false,
    filters = {},
    onFilterChange = null,
    showKecamatanOnly = false,
}) {
    const [isClient, setIsClient] = useState(false);
    const [mapComponents, setMapComponents] = useState(null);
    const [kecamatanGeoJson, setKecamatanGeoJson] = useState(cachedKecamatanGeoJson);
    const [mapLayer, setMapLayer] = useState("satellite");
    const [mapMode, setMapMode] = useState(defaultMode);
    const [isPanelOpen, setIsPanelOpen] = useState(true);
    const [isLegendOpen, setIsLegendOpen] = useState(true);
    const geoJsonRef = useRef(null);

    const selectedMusim = filters?.musim || "";

    useEffect(() => {
        setIsClient(true);
        Promise.all([import("react-leaflet"), import("leaflet")]).then(([RL]) => {
            setMapComponents({
                MapContainer: RL.MapContainer,
                TileLayer: RL.TileLayer,
                GeoJSON: RL.GeoJSON,
                useMap: RL.useMap,
            });
        });

        if (!cachedKecamatanGeoJson) {
            fetch("/data/batas_kecamatan.json")
                .then((res) => res.json())
                .then((data) => {
                    cachedKecamatanGeoJson = data;
                    setKecamatanGeoJson(data);
                })
                .catch(console.error);
        }
    }, []);

    const selectedKecamatanObj = useMemo(() => {
        if (!selectedKecamatanId) return null;
        return allKecamatan.find((k) => String(k.id) === String(selectedKecamatanId));
    }, [selectedKecamatanId, allKecamatan]);

    const finalMapData = useMemo(() => {
        if (mapData) return mapData;
        const data = {};
        
        const effectiveStatusMusim = resolveMusimKey(statusMatrix, selectedMusim, filters?.year);
        
        const yr2 = filters?.year ? String(filters.year).slice(-2) : null;
        const luasKeys = Object.keys(luasMatrix || {});
        let targetLuasMusims = [];

        if (yr2 && !selectedMusim) {
            targetLuasMusims = luasKeys.filter((k) => k === yr2 || k.includes(yr2));
        }
        if (targetLuasMusims.length === 0) {
            const single = resolveMusimKey(luasMatrix, selectedMusim, filters?.year);
            if (single) targetLuasMusims = [single];
        }

        const getMetricValue = (matrix, targetMusims, kecId) => {
            if (!matrix) return 0;
            let total = 0;
            const musimsToScan = targetMusims.length ? targetMusims : Object.keys(matrix);

            musimsToScan.forEach((mKey) => {
                const kecObj = matrix[mKey]?.[kecId] || (matrix[kecId] ? matrix[kecId] : null);
                if (kecObj) {
                    if (selectedOPTId) {
                        total += Number(kecObj[selectedOPTId] || 0);
                    } else {
                        total += Object.values(kecObj).reduce((acc, val) => acc + Number(val || 0), 0);
                    }
                }
            });
            return total;
        };

        allKecamatan.forEach((k) => {
            let status = "Aman";

            const statusObj = effectiveStatusMusim && statusMatrix[effectiveStatusMusim]
                ? statusMatrix[effectiveStatusMusim][k.id]
                : statusMatrix[k.id];

            if (statusObj) {
                if (selectedOPTId) {
                    status = statusObj[selectedOPTId] || "Aman";
                } else {
                    const priority = { Endemis: 4, Sporadis: 3, Potensial: 2, Aman: 1 };
                    let maxPrio = 0;
                    Object.values(statusObj).forEach((st) => {
                        const p = priority[st] || 1;
                        if (p > maxPrio) {
                            maxPrio = p;
                            status = st;
                        }
                    });
                }
            }

            const luas = getMetricValue(luasMatrix, targetLuasMusims, k.id);
            const prediksi = getMetricValue(prediksiMatrix, targetLuasMusims, k.id);

            data[k.id] = { luas, prediksi, status };
        });
        return data;
    }, [mapData, statusMatrix, luasMatrix, prediksiMatrix, selectedOPTId, selectedMusim, filters?.year, allKecamatan]);

    const filteredGeoJson = useMemo(() => {
        if (!kecamatanGeoJson?.features) return null;
        if (!selectedKecamatanObj) return kecamatanGeoJson;

        const normSelected = normalizeName(selectedKecamatanObj.nama_kecamatan);
        const features = kecamatanGeoJson.features.filter((f) => 
            normalizeName(f.properties?.KECAMATAN) === normSelected
        );
        return { type: "FeatureCollection", features: features.length ? features : kecamatanGeoJson.features };
    }, [kecamatanGeoJson, selectedKecamatanObj]);

    const dataRanges = useMemo(() => {
        let maxVal = 0;
        let minVal = 0;
        if (finalMapData) {
            const values = Object.values(finalMapData).map(d => mapMode === 'prediksi' ? Number(d.prediksi || 0) : Number(d.luas || 0));
            if (values.length) {
                maxVal = Math.max(...values);
                minVal = Math.min(...values);
            }
        }
        const step = (maxVal - minVal) / 3;
        return { 
            min: minVal, 
            max: maxVal, 
            t1: minVal + step, 
            t2: minVal + (step * 2) 
        };
    }, [finalMapData, mapMode]);

    const getAreaColor = (ha) => {
        if (dataRanges.max === 0) return '#10B981';
        if (ha >= dataRanges.t2) return '#EF4444';
        if (ha >= dataRanges.t1) return '#F59E0B';
        return '#10B981';
    };

    if (!isClient || !mapComponents) {
        return (
            <div className="h-full w-full flex flex-col items-center justify-center text-slate-400 bg-slate-900 border border-slate-700/50">
                <MapIcon className="w-8 h-8 opacity-50 mb-3" />
                <span className="font-medium text-sm">Memuat Peta Spasial GIS...</span>
            </div>
        );
    }

    const { MapContainer, TileLayer, GeoJSON, useMap } = mapComponents;

    const styleFeature = (feature) => {
        const kecId = allKecamatan.find((k) => normalizeName(k.nama_kecamatan) === normalizeName(feature.properties?.KECAMATAN))?.id;
        const data = kecId && finalMapData ? finalMapData[kecId] : null;

        let fillColor = '#cbd5e1';
        if (data) {
            fillColor = mapMode === 'luas' ? getAreaColor(data.luas) : mapMode === 'endemis' ? getStatusColor(data.status) : getAreaColor(data.prediksi);
        }

        return {
            fillColor,
            weight: 2,
            opacity: 0.9,
            color: "#ffffff",
            dashArray: "3",
            fillOpacity: mapLayer === 'satellite' ? 0.6 : 0.75,
        };
    };

    const onEachFeature = (feature, layer) => {
        const rawKecName = feature.properties?.KECAMATAN || "Kecamatan";
        const cleanKecName = rawKecName.replace(/^kecamatan\s+/i, "");
        const kecId = allKecamatan.find((k) => normalizeName(k.nama_kecamatan) === normalizeName(rawKecName))?.id;
        const data = kecId && finalMapData ? finalMapData[kecId] : { luas: 0, status: 'Aman', prediksi: 0 };

        const valText = mapMode === 'luas' ? `${data.luas} Ha` : mapMode === 'endemis' ? data.status : `${data.prediksi} Ha`;
        const badgeColor = mapMode === 'luas' ? getAreaColor(data.luas) : mapMode === 'endemis' ? getStatusColor(data.status) : getAreaColor(data.prediksi);
        const labelText = mapMode === 'luas' ? 'Luas Serangan:' : mapMode === 'endemis' ? 'Status Endemis:' : 'Prediksi:';

        layer.bindTooltip(`
            <div style="font-family: inherit; padding: 4px;">
                <h4 style="font-weight: 700; margin: 0; font-size: 13px; color: #0f172a;">Kecamatan ${cleanKecName}</h4>
                <p style="margin: 2px 0 6px 0; font-size: 11px; color: #64748b;">Kabupaten Bondowoso</p>
                <div style="display: inline-block; padding: 3px 8px; border-radius: 6px; font-weight: 600; font-size: 11px; color: #fff; background-color: ${badgeColor};">
                    ${labelText} ${valText}
                </div>
            </div>
        `, { sticky: true, direction: "top" });

        layer.on({
            mouseover: (e) => { e.target.setStyle({ weight: 3.5, color: "#ffffff", dashArray: "", fillOpacity: 0.9 }).bringToFront(); },
            mouseout: (e) => { if (geoJsonRef.current) geoJsonRef.current.resetStyle(e.target); },
        });
    };

    return (
        <div className="relative w-full h-full overflow-hidden">
            <MapContainer center={centerCoords} zoom={11} zoomControl={false} className="h-full w-full z-0 absolute inset-0">
                <TileLayer url={mapLayer === "satellite" ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" : mapLayer === "terrain" ? "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png" : "https://{s}.tile.openstreetmap.org/{z}/{y}/{x}.png"} attribution="&copy; SIGAP-TANI" />
                {mapLayer === "satellite" && <TileLayer url="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}" />}
                {filteredGeoJson && <GeoJSON key={`${mapMode}_${mapLayer}_${selectedKecamatanId}_${selectedOPTId}_${selectedMusim}_${filters?.year || ""}`} ref={geoJsonRef} data={filteredGeoJson} style={styleFeature} onEachFeature={onEachFeature} />}
                <MapActionHandler useMap={useMap} mapLayer={mapLayer} setMapLayer={setMapLayer} selectedKecamatanObj={selectedKecamatanObj} />
            </MapContainer>

            {showModeFilter && (
                <FilterOverlay 
                    filterPosition={filterPosition} isPanelOpen={isPanelOpen} setIsPanelOpen={setIsPanelOpen}
                    mapMode={mapMode} setMapMode={setMapMode} hideModeSelector={hideModeSelector}
                    filters={filters} selectedOPTId={selectedOPTId} selectedKecamatanId={selectedKecamatanId}
                    allKecamatan={allKecamatan} onFilterChange={onFilterChange}
                    showKecamatanOnly={showKecamatanOnly}
                />
            )}
            <LegendOverlay isLegendOpen={isLegendOpen} setIsLegendOpen={setIsLegendOpen} mapMode={mapMode} dataRanges={dataRanges} />
        </div>
    );
}

// --- Subcomponents ---

function MapActionHandler({ useMap, mapLayer, setMapLayer, selectedKecamatanObj }) {
    const map = useMap();
    useEffect(() => {
        if (selectedKecamatanObj) return; // Zoom ditangani ref, atau set static
        map.setView(centerCoords, 11);
    }, [map, selectedKecamatanObj]);

    return (
        <div className="absolute top-5 right-5 z-[1000] flex flex-col gap-2">
            <button onClick={() => map.zoomIn()} className="w-10 h-10 bg-white shadow-sm border border-slate-200 rounded-xl text-slate-700 flex items-center justify-center hover:bg-slate-50 transition cursor-pointer" title="Zoom In"><Plus className="w-5 h-5" /></button>
            <button onClick={() => map.zoomOut()} className="w-10 h-10 bg-white shadow-sm border border-slate-200 rounded-xl text-slate-700 flex items-center justify-center hover:bg-slate-50 transition cursor-pointer" title="Zoom Out"><Minus className="w-5 h-5" /></button>
            <button onClick={() => setMapLayer(mapLayer === "satellite" ? "terrain" : mapLayer === "terrain" ? "street" : "satellite")} className="w-10 h-10 bg-white shadow-sm border border-slate-200 rounded-xl text-slate-700 flex items-center justify-center hover:bg-slate-50 transition cursor-pointer" title="Ganti Layer"><Layers className="w-5 h-5" /></button>
            <button onClick={() => map.setView(centerCoords, 11)} className="w-10 h-10 bg-white shadow-sm border border-slate-200 rounded-xl text-slate-700 flex items-center justify-center hover:bg-slate-50 transition cursor-pointer" title="Kembali ke tengah"><Crosshair className="w-5 h-5" /></button>
        </div>
    );
}

function FilterOverlay({ filterPosition, isPanelOpen, setIsPanelOpen, ...contentProps }) {
    if (filterPosition === 'floating') {
        return (
            <div className="absolute top-5 left-5 z-[1000] w-[260px]">
                <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden transition-all duration-300">
                    <div className="flex items-center justify-between p-3.5 cursor-pointer hover:bg-slate-50 transition-colors border-b border-transparent data-[open=true]:border-slate-100" data-open={isPanelOpen} onClick={() => setIsPanelOpen(!isPanelOpen)}>
                        <div className="flex items-center gap-2.5">
                            <div className="p-1.5 bg-slate-100 text-slate-600 rounded-lg"><MapIcon className="w-4 h-4" /></div>
                            <h3 className="text-sm font-bold text-slate-800">Visualisasi Peta</h3>
                        </div>
                        {isPanelOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                    </div>
                    <div className={`transition-all duration-300 ease-in-out ${isPanelOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                        <FilterContent {...contentProps} />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={`absolute top-0 left-0 h-full z-[1000] transition-transform duration-300 ${isPanelOpen ? 'translate-x-0' : '-translate-x-[280px]'}`}>
            <div className="w-[280px] h-full bg-white shadow-xl border-r border-slate-200 flex flex-col relative">
                <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <div className="flex items-center gap-2.5">
                        <MapIcon className="w-5 h-5 text-primary-600" />
                        <h3 className="text-sm font-bold text-slate-800">Visualisasi Peta</h3>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    <FilterContent {...contentProps} />
                </div>
                <button onClick={() => setIsPanelOpen(!isPanelOpen)} className="absolute top-4 -right-10 w-10 h-10 bg-white border border-l-0 border-slate-200 shadow-sm rounded-r-xl flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors">
                    {isPanelOpen ? <PanelLeftClose className="w-5 h-5" /> : <PanelLeftOpen className="w-5 h-5" />}
                </button>
            </div>
        </div>
    );
}

function FilterContent({ mapMode, setMapMode, hideModeSelector, filters, selectedOPTId, selectedKecamatanId, allKecamatan, onFilterChange, showKecamatanOnly = false }) {
    const handleFilterChange = (key, val) => onFilterChange && onFilterChange(key, val);

    const hasKecamatan = allKecamatan && allKecamatan.length > 0;
    
    const hasOptList = filters?.opt_list && filters.opt_list.length > 0;
    const hasMusim = filters && filters.hasOwnProperty('musim');
    const hasYears = filters?.available_years && filters.available_years.length > 0;
    const hasAnyFilterData = hasKecamatan || (!showKecamatanOnly && (hasOptList || hasMusim || hasYears));

    return (
        <div className="flex flex-col h-full overflow-y-auto">
            <div className="p-4 space-y-4">
                {!hideModeSelector && (
                    <div className="space-y-2">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mode Visualisasi</p>
                        <div className="flex bg-slate-100 p-1 rounded-md">
                            {['luas', 'endemis', 'prediksi'].map(mode => (
                                <button key={mode} onClick={() => setMapMode(mode)} className={`flex-1 py-1.5 px-2 text-[11px] font-semibold rounded transition-all capitalize ${mapMode === mode ? 'bg-white shadow-xs text-primary-700' : 'text-slate-500 hover:text-slate-700'}`}>
                                    {mode}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
                {onFilterChange && hasAnyFilterData && (
                    <div className={`${!hideModeSelector ? 'border-t border-slate-200 pt-4' : ''} space-y-3`}>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                            {showKecamatanOnly ? "Fokus Wilayah" : "Filter Data"}
                        </p>
                        
                        {hasKecamatan && (
                            <select value={selectedKecamatanId || ""} onChange={(e) => handleFilterChange('kecamatan_id', e.target.value)} className="w-full text-sm font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-md py-2 px-3 focus:ring-2 focus:ring-primary-100 outline-none cursor-pointer">
                                <option value="">Semua Kecamatan</option>
                                {allKecamatan.map(k => <option key={k.id} value={k.id}>{k.nama_kecamatan}</option>)}
                            </select>
                        )}
                        
                        {!showKecamatanOnly && hasOptList && (
                            <select value={filters?.opt_id || selectedOPTId || ""} onChange={(e) => handleFilterChange('opt_id', e.target.value)} className="w-full text-sm font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-md py-2 px-3 focus:ring-2 focus:ring-primary-100 outline-none cursor-pointer">
                                <option value="">Semua Jenis OPT</option>
                                {(filters.opt_list).map(opt => <option key={opt.id} value={opt.id}>{opt.nama_opt}</option>)}
                            </select>
                        )}
                        
                        {!showKecamatanOnly && hasMusim && (
                            <select value={filters?.musim || ""} onChange={(e) => handleFilterChange('musim', e.target.value)} className="w-full text-sm font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-md py-2 px-3 focus:ring-2 focus:ring-primary-100 outline-none cursor-pointer">
                                <option value="">Semua Musim</option>
                                <option value="MK">Kemarau (MK)</option>
                                <option value="MP">Penghujan (MP)</option>
                            </select>
                        )}

                        {!showKecamatanOnly && hasYears && (
                            <select value={filters?.year || ""} onChange={(e) => handleFilterChange('year', e.target.value)} className="w-full text-sm font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-md py-2 px-3 focus:ring-2 focus:ring-primary-100 outline-none cursor-pointer">
                                {(filters.available_years).map(y => <option key={y} value={y}>Tahun {y}</option>)}
                            </select>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

function LegendOverlay({ isLegendOpen, setIsLegendOpen, mapMode, dataRanges }) {
    const formatNumber = (num) => Number.isInteger(num) ? num : num.toFixed(1);

    const items = mapMode === 'endemis' ? [
        { color: STATUS_COLORS.Endemis.hex, label: 'Endemis' },
        { color: STATUS_COLORS.Sporadis.hex, label: 'Sporadis' },
        { color: STATUS_COLORS.Potensial.hex, label: 'Potensial' },
        { color: STATUS_COLORS.Aman.hex, label: 'Aman' }
    ] : [
        { color: '#EF4444', label: `> ${formatNumber(dataRanges?.t2 || 0)} Ha` },
        { color: '#F59E0B', label: `${formatNumber(dataRanges?.t1 || 0)} - ${formatNumber(dataRanges?.t2 || 0)} Ha` },
        { color: '#10B981', label: `0 - ${formatNumber(dataRanges?.t1 || 0)} Ha` }
    ];

    return (
        <div className="absolute bottom-5 right-5 z-[1000] w-[180px]">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden transition-all duration-300">
                <div className="flex items-center justify-between p-3 cursor-pointer hover:bg-slate-50 transition-colors border-b border-transparent data-[open=true]:border-slate-100" data-open={isLegendOpen} onClick={() => setIsLegendOpen(!isLegendOpen)}>
                    <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4 text-slate-500" />
                        <h3 className="text-[11px] font-bold text-slate-800">Legenda</h3>
                    </div>
                    {isLegendOpen ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronUp className="w-4 h-4 text-slate-400" />}
                </div>
                <div className={`transition-all duration-300 ease-in-out ${isLegendOpen ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                    <div className="p-3 bg-slate-50/50 border-t border-slate-100">
                        <div className="space-y-2">
                            {items.map((item, i) => (
                                <div key={i} className="flex items-center gap-2.5 text-[11px] font-semibold text-slate-700">
                                    <div className="w-3 h-3 rounded-full shadow-sm border border-black/5" style={{ backgroundColor: item.color }}></div> {item.label}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
