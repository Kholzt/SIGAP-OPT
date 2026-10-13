import React from 'react';

export default function TopKecamatanList() {
    const data = [
        { name: "Kecamatan Maesan", area: 185 },
        { name: "Kecamatan Grujugan", area: 164 },
        { name: "Kecamatan Tamanan", area: 153 },
        { name: "Kecamatan Pujer", area: 141 },
        { name: "Kecamatan Wringin", area: 127 },
    ];

    return (
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
            <h2 className="text-base font-bold text-slate-800 mb-6">Top 5 Kecamatan (Luas Serangan)</h2>
            <div className="flex-1 flex flex-col gap-3">
                {data.map((kec, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-slate-400 shadow-sm text-xs">
                                #{i+1}
                            </div>
                            <span className="font-semibold text-slate-700">{kec.name}</span>
                        </div>
                        <span className="font-bold text-rose-600">{kec.area} Ha</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
