import React from 'react';
import { usePage, router } from '@inertiajs/react';
import { Filter } from 'lucide-react';

export default function DashboardFilter() {
    const { filters } = usePage().props;
    
    const availableYears = filters?.available_years || [new Date().getFullYear()];
    const currentYearFilter = filters?.year || new Date().getFullYear();
    const optList = filters?.opt_list || [];
    const currentOptFilter = filters?.opt_id || '';
    const currentMusimFilter = filters?.musim || '';

    const handleFilterChange = (key, value) => {
        router.get(route('dashboard'), { 
            year: currentYearFilter, 
            opt_id: currentOptFilter,
            musim: currentMusimFilter,
            [key]: value 
        }, {
            preserveState: true,
            preserveScroll: true,
            only: ['kpi', 'tren_serangan', 'filters', 'endemic_distribution', 'opt_distribution']
        });
    };

    return (
        <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-slate-800">
                <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                    <Filter className="w-5 h-5" />
                </div>
                <div>
                    <h2 className="text-sm font-bold">Filter Data</h2>
                    <p className="text-xs text-slate-500 font-medium">Sesuaikan laporan di bawah</p>
                </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
                <select 
                    value={currentMusimFilter}
                    onChange={(e) => handleFilterChange('musim', e.target.value)}
                    className="text-sm font-semibold text-slate-700 bg-slate-50 border border-slate-100 rounded-xl cursor-pointer focus:ring-2 focus:ring-indigo-100 focus:border-indigo-200 py-2.5 pl-4 pr-10 transition-all hover:bg-slate-100 min-w-[150px]"
                >
                    <option value="">Semua Musim</option>
                    <option value="MK">Kemarau (MK)</option>
                    <option value="MP">Penghujan (MP)</option>
                </select>

                <select 
                    value={currentOptFilter}
                    onChange={(e) => handleFilterChange('opt_id', e.target.value)}
                    className="text-sm font-semibold text-slate-700 bg-slate-50 border border-slate-100 rounded-xl cursor-pointer focus:ring-2 focus:ring-indigo-100 focus:border-indigo-200 py-2.5 pl-4 pr-10 transition-all hover:bg-slate-100 min-w-[160px]"
                >
                    <option value="">Semua Jenis OPT</option>
                    {optList.map(opt => (
                        <option key={opt.id} value={opt.id}>{opt.nama_opt}</option>
                    ))}
                </select>

                <select 
                    value={currentYearFilter}
                    onChange={(e) => handleFilterChange('year', e.target.value)}
                    className="text-sm font-semibold text-slate-700 bg-slate-50 border border-slate-100 rounded-xl cursor-pointer focus:ring-2 focus:ring-indigo-100 focus:border-indigo-200 py-2.5 pl-4 pr-10 transition-all hover:bg-slate-100 min-w-[130px]"
                >
                    {availableYears.map(y => (
                        <option key={y} value={y}>Tahun {y}</option>
                    ))}
                </select>
            </div>
        </div>
    );
}
