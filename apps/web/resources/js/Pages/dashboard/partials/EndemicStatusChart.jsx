import React from 'react';
import { usePage } from '@inertiajs/react';
import { Doughnut } from 'react-chartjs-2';
import { STATUS_COLORS } from '@/Components/StatusBadge';
import { cleanOptions } from './chartConfig';

function LegendItem({ color, label }) {
    return (
        <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${color}`}></div>
            <span className="font-medium text-slate-600">{label}</span>
        </div>
    );
}

export default function EndemicStatusChart() {
    const { endemic_distribution, filters } = usePage().props;
    
    const dist = endemic_distribution || { Endemis: 0, Sporadis: 0, Potensial: 0, Aman: 0 };
    const yearLabel = filters?.year ? ` (${filters.year})` : '';

    const donutData = {
        labels: ['Endemis', 'Sporadis', 'Potensial', 'Aman'],
        datasets: [
            {
                data: [dist.Endemis, dist.Sporadis, dist.Potensial, dist.Aman],
                backgroundColor: [
                    STATUS_COLORS.Endemis.hex,
                    STATUS_COLORS.Sporadis.hex,
                    STATUS_COLORS.Potensial.hex,
                    STATUS_COLORS.Aman.hex,
                ],
                borderWidth: 0,
            },
        ],
    };

    return (
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs flex flex-col">
            <h2 className="text-base font-bold text-slate-800 mb-2">Status Endemis{yearLabel}</h2>
            <p className="text-sm text-slate-500 mb-6">Berdasarkan wilayah kecamatan</p>
            <div className="flex-1 flex items-center justify-center min-h-[200px]">
                <div className="w-full max-w-[200px]">
                    <Doughnut 
                        data={donutData} 
                        options={{
                            cutout: '75%',
                            plugins: { legend: { display: false } }
                        }} 
                    />
                </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-2 text-sm">
                <LegendItem color={STATUS_COLORS.Endemis.bgClass} label={`Endemis (${dist.Endemis})`} />
                <LegendItem color={STATUS_COLORS.Sporadis.bgClass} label={`Sporadis (${dist.Sporadis})`} />
                <LegendItem color={STATUS_COLORS.Potensial.bgClass} label={`Potensial (${dist.Potensial})`} />
                <LegendItem color={STATUS_COLORS.Aman.bgClass} label={`Aman (${dist.Aman})`} />
            </div>
        </div>
    );
}
