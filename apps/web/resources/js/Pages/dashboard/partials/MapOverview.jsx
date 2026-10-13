import React, { useState } from 'react';
import { Map } from 'lucide-react';

export default function MapOverview() {
    const [mapMode, setMapMode] = useState("luas"); // "luas" | "endemis"

    return (
        <div className="bg-white p-2 rounded-[2rem] border border-slate-100 shadow-sm">
            <div className="bg-slate-50 rounded-3xl p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                            <Map className="w-5 h-5 text-indigo-500" />
                            Peta Kondisi OPT Bondowoso
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">Pemetaan sebaran hama penyakit secara spasial</p>
                    </div>
                    
                    <div className="flex items-center bg-slate-200/50 p-1 rounded-xl w-fit">
                        <button 
                            onClick={() => setMapMode("luas")}
                            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${mapMode === "luas" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                        >
                            Luas Serangan
                        </button>
                        <button 
                            onClick={() => setMapMode("endemis")}
                            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${mapMode === "endemis" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                        >
                            Status Endemis
                        </button>
                    </div>
                </div>
                
                <div className="w-full h-[300px] sm:h-[450px] bg-slate-200 rounded-2xl overflow-hidden relative border border-slate-200/50">
                    <img 
                        src="/images/map.png" 
                        alt="Peta Bondowoso" 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                        }}
                    />
                    <div className="hidden absolute inset-0 flex-col items-center justify-center text-slate-400 bg-slate-100">
                        <Map className="w-12 h-12 mb-2 opacity-50" />
                        <span className="font-medium text-sm">Gambar public/images/map.png tidak ditemukan</span>
                    </div>
                    
                    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur p-3 rounded-xl shadow-sm border border-white text-xs font-medium text-slate-700 flex flex-col gap-2">
                        {mapMode === "luas" ? (
                            <>
                                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-rose-500"></div> &gt; 100 Ha</div>
                                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-400"></div> 50 - 100 Ha</div>
                                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-400"></div> &lt; 50 Ha</div>
                            </>
                        ) : (
                            <>
                                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-rose-500"></div> Tinggi</div>
                                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-500"></div> Menengah</div>
                                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500"></div> Rendah</div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
