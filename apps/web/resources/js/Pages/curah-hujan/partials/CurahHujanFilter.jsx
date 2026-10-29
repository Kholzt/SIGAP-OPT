import React from "react";
import { Search, Filter, RotateCcw } from "lucide-react";

const BULAN_NAMES = [
    { val: 1, name: "Januari" },
    { val: 2, name: "Februari" },
    { val: 3, name: "Maret" },
    { val: 4, name: "April" },
    { val: 5, name: "Mei" },
    { val: 6, name: "Juni" },
    { val: 7, name: "Juli" },
    { val: 8, name: "Agustus" },
    { val: 9, name: "September" },
    { val: 10, name: "Oktober" },
    { val: 11, name: "November" },
    { val: 12, name: "Desember" },
];

export default function CurahHujanFilter({
    allKecamatan = [],
    availableYears = [],
    filters = {},
    filterValues,
    setFilterValues,
    onFilter,
    onReset,
}) {
    return (
        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-xs space-y-3">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                {/* Search */}
                <div className="relative flex-1 max-w-sm">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        placeholder="Cari kecamatan..."
                        value={filterValues.search}
                        onChange={(e) =>
                            setFilterValues((prev) => ({
                                ...prev,
                                search: e.target.value,
                            }))
                        }
                        onKeyDown={(e) => e.key === "Enter" && onFilter()}
                        className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100 transition"
                    />
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center gap-2.5">
                    {/* Tahun */}
                    <select
                        value={filterValues.tahun}
                        onChange={(e) =>
                            setFilterValues((prev) => ({
                                ...prev,
                                tahun: e.target.value,
                            }))
                        }
                        className="text-sm font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-md py-2 px-3 focus:ring-2 focus:ring-primary-100 outline-none cursor-pointer"
                    >
                        <option value="">Semua Tahun</option>
                        {availableYears.map((y) => (
                            <option key={y} value={y}>
                                Tahun {y}
                            </option>
                        ))}
                    </select>

                    {/* Bulan */}
                    <select
                        value={filterValues.bulan}
                        onChange={(e) =>
                            setFilterValues((prev) => ({
                                ...prev,
                                bulan: e.target.value,
                            }))
                        }
                        className="text-sm font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-md py-2 px-3 focus:ring-2 focus:ring-primary-100 outline-none cursor-pointer"
                    >
                        <option value="">Semua Bulan</option>
                        {BULAN_NAMES.map((b) => (
                            <option key={b.val} value={b.val}>
                                {b.name}
                            </option>
                        ))}
                    </select>

                    {/* Musim */}
                    <select
                        value={filterValues.musim || ""}
                        onChange={(e) =>
                            setFilterValues((prev) => ({
                                ...prev,
                                musim: e.target.value,
                            }))
                        }
                        className="text-sm font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-md py-2 px-3 focus:ring-2 focus:ring-primary-100 outline-none cursor-pointer"
                    >
                        <option value="">Semua Musim</option>
                        <option value="MK">Kemarau (MK: Apr-Sep)</option>
                        <option value="MP">Penghujan (MP: Okt-Mar)</option>
                    </select>

                    {/* Kecamatan */}
                    <select
                        value={filterValues.kecamatan_id}
                        onChange={(e) =>
                            setFilterValues((prev) => ({
                                ...prev,
                                kecamatan_id: e.target.value,
                            }))
                        }
                        className="text-sm font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-md py-2 px-3 focus:ring-2 focus:ring-primary-100 outline-none cursor-pointer"
                    >
                        <option value="">Semua Kecamatan</option>
                        {allKecamatan.map((k) => (
                            <option key={k.id} value={k.id}>
                                {k.nama_kecamatan}
                            </option>
                        ))}
                    </select>

                    <button
                        onClick={onFilter}
                        className="flex items-center gap-1.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold px-3.5 py-2 rounded-md transition shadow-xs"
                    >
                        <Filter className="w-3.5 h-3.5" />
                        Filter
                    </button>

                    <button
                        onClick={onReset}
                        className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-sm font-semibold px-3 py-2 rounded-md transition"
                        title="Reset Filter"
                    >
                        <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
