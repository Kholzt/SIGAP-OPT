import React from 'react';
import { usePage } from '@inertiajs/react';
import { Bar } from 'react-chartjs-2';
import { cleanOptions } from './chartConfig';

export default function OptDistributionChart() {
    const { opt_distribution, filters } = usePage().props;
    
    const dist = opt_distribution || { labels: [], values: [] };
    const yearLabel = filters?.year ? ` (${filters.year})` : '';

    const horizontalBarData = {
        labels: dist.labels.length ? dist.labels : ['Belum ada data'],
        datasets: [
            {
                label: 'Luas (Ha)',
                data: dist.values.length ? dist.values : [0],
                backgroundColor: '#6366f1',
                borderRadius: 8,
            },
        ],
    };

    return (
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
            <h2 className="text-base font-bold text-slate-800 mb-6">Serangan Berdasarkan Jenis OPT{yearLabel}</h2>
            <div className="flex-1 min-h-[220px]">
                <Bar 
                    data={horizontalBarData} 
                    options={{
                        ...cleanOptions, 
                        indexAxis: 'y',
                        scales: {
                            x: { grid: { color: '#f1f5f9' }, border: { display: false } },
                            y: { grid: { display: false }, border: { display: false } }
                        }
                    }} 
                />
            </div>
        </div>
    );
}
