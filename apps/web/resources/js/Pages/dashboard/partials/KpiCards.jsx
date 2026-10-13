import React from 'react';
import { usePage } from '@inertiajs/react';
import { Bug, TrendingUp, MapPin, AlertTriangle, Activity, Calendar } from 'lucide-react';

function KpiCard({ title, value, icon: Icon, iconColor, bgColor }) {
    return (
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between min-h-[140px]">
            <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-xl ${bgColor} ${iconColor}`}>
                    <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-xs sm:text-sm font-semibold text-slate-500 leading-tight">{title}</h3>
            </div>
            <div className="mt-auto">
                <p className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">{value}</p>
            </div>
        </div>
    );
}

export default function KpiCards() {
    const { kpi, filters } = usePage().props;
    
    // Default fallback in case kpi is missing
    const data = kpi || {
        total_serangan: "0",
        prediksi_serangan: "-",
        kec_terdampak: "0",
        opt_aktif: "0",
        endemis_tinggi: "0",
        puncak_serangan: "-"
    };

    const yearLabel = filters?.year ? ` (${filters.year})` : '';

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
            {/* Focal Card */}
            <div className="col-span-2 md:col-span-1 bg-slate-900 p-5 rounded-3xl shadow-sm flex flex-col justify-between relative overflow-hidden group min-h-[140px]">
                <div className="absolute -top-4 -right-4 p-8 opacity-5 group-hover:scale-110 transition-transform duration-500">
                    <AlertTriangle className="w-24 h-24 text-white" />
                </div>
                <div className="relative z-10 flex items-center gap-3 mb-2">
                    <div className="p-2 bg-slate-800 rounded-xl text-slate-300 border border-slate-700/50">
                        <AlertTriangle className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-semibold text-slate-300">Total Serangan{yearLabel}</h3>
                </div>
                <div className="relative z-10 mt-auto">
                    <p className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{data.total_serangan} <span className="text-lg font-medium text-slate-400">Ha</span></p>
                </div>
            </div>

            <KpiCard title={`Prediksi Serangan${yearLabel}`} value={data.prediksi_serangan} icon={TrendingUp} iconColor="text-indigo-600" bgColor="bg-indigo-50" />
            <KpiCard title={`Kec. Terdampak${yearLabel}`} value={data.kec_terdampak} icon={MapPin} iconColor="text-rose-600" bgColor="bg-rose-50" />
            <KpiCard title="OPT Aktif" value={data.opt_aktif} icon={Bug} iconColor="text-amber-600" bgColor="bg-amber-50" />
            <KpiCard title="Endemis Tinggi" value={data.endemis_tinggi} icon={Activity} iconColor="text-rose-600" bgColor="bg-rose-50" />
            {/* <KpiCard title={`Puncak Serangan${yearLabel}`} value={data.puncak_serangan} icon={Calendar} iconColor="text-emerald-600" bgColor="bg-emerald-50" /> */}
        </div>
    );
}
