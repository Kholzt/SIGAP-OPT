import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Link } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';
import { cleanOptions } from './chartConfig';

const predictionBarData = {
    labels: ['Kec. A', 'Kec. B', 'Kec. C', 'Kec. D', 'Kec. E'],
    datasets: [
        {
            label: 'Prediksi (Ha)',
            data: [52, 43, 35, 28, 15],
            backgroundColor: '#818cf8',
            borderRadius: 6,
        },
    ],
};

export default function PredictionChart() {
    return (
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-base font-bold text-slate-800">Prediksi Serangan Terdekat</h2>
                <Link href="/model-prediksi" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center">
                    Detail <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
            </div>
            <div className="flex-1 min-h-[220px]">
                <Bar data={predictionBarData} options={{...cleanOptions, plugins: { legend: { display: false } }}} />
            </div>
        </div>
    );
}
