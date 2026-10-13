import React from 'react';
import { usePage, router } from '@inertiajs/react';
import { Line } from 'react-chartjs-2';
import { cleanOptions } from './chartConfig';

const localOptions = {
    ...cleanOptions,
    interaction: {
        mode: 'index',
        intersect: false,
    },
    plugins: {
        ...cleanOptions.plugins,
        tooltip: {
            backgroundColor: '#1e293b',
            titleColor: '#f8fafc',
            bodyColor: '#f8fafc',
            padding: 12,
            cornerRadius: 12,
            displayColors: true,
        }
    }
};

export default function AttackTrendChart() {
    const { tren_serangan } = usePage().props;
    
    // Default fallback in case tren_serangan is missing
    const tren = tren_serangan || {
        current_year: new Date().getFullYear(),
        last_year: new Date().getFullYear() - 1,
        data_current: [0,0,0,0,0,0,0,0,0,0,0,0],
        data_last: [0,0,0,0,0,0,0,0,0,0,0,0],
    };

    const lineChartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'],
        datasets: [
            {
                label: `Tahun ${tren.current_year}`,
                data: tren.data_current,
                borderColor: '#6366f1',
                backgroundColor: '#6366f1',
                tension: 0.4,
                borderWidth: 3,
                pointRadius: 0,
                pointHoverRadius: 6,
                pointHitRadius: 20, // Memperluas area hover
            },
            {
                label: `Tahun ${tren.last_year}`,
                data: tren.data_last,
                borderColor: '#cbd5e1',
                backgroundColor: '#cbd5e1',
                tension: 0.4,
                borderWidth: 2,
                borderDash: [5, 5],
                pointRadius: 0,
                pointHoverRadius: 4,
                pointHitRadius: 20,
            }
        ],
    };

    return (
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
                <h2 className="text-base font-bold text-slate-800">Tren Luas Serangan</h2>
                
                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500">
                    <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-indigo-500"></div>
                        {tren.current_year}
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                        {tren.last_year}
                    </div>
                </div>
            </div>
            <div className="flex-1 min-h-[250px]">
                <Line data={lineChartData} options={localOptions} />
            </div>
        </div>
    );
}
