import React from 'react';
import { Bar } from 'react-chartjs-2';
import { cleanOptions } from './chartConfig';

const comboChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
    datasets: [
        {
            type: 'line',
            label: 'Hari Hujan',
            data: [19, 15, 12, 8, 4, 2],
            borderColor: '#f59e0b',
            backgroundColor: '#f59e0b',
            borderWidth: 3,
            tension: 0.4,
            yAxisID: 'y1',
        },
        {
            type: 'bar',
            label: 'Curah Hujan (mm)',
            data: [425, 310, 250, 120, 50, 10],
            backgroundColor: '#93c5fd',
            borderRadius: 4,
            yAxisID: 'y',
        }
    ],
};

export default function WeatherChart() {
    return (
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
            <h2 className="text-base font-bold text-slate-800 mb-6">Curah Hujan & Hari Hujan Bulanan</h2>
            <div className="flex-1 min-h-[250px]">
                <Bar 
                    data={comboChartData} 
                    options={{
                        ...cleanOptions,
                        plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8 } } },
                        scales: {
                            x: { grid: { display: false } },
                            y: { type: 'linear', display: true, position: 'left', grid: { color: '#f1f5f9' }, title: { display: true, text: 'Curah Hujan (mm)'} },
                            y1: { type: 'linear', display: true, position: 'right', grid: { display: false }, title: { display: true, text: 'Hari Hujan'} },
                        }
                    }} 
                />
            </div>
        </div>
    );
}
