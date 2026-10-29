import React from "react";
import { CloudRain, CalendarDays, Database, Sun, CloudLightning } from "lucide-react";

export default function SummaryCard({ summaryStats }) {
    const yearLabel = summaryStats?.active_year ? `Tahun ${summaryStats.active_year}` : "Semua Tahun";
    const musimLabel = summaryStats?.active_musim === "MK"
        ? "Musim Kemarau"
        : summaryStats?.active_musim === "MP"
        ? "Musim Penghujan"
        : "";

    const activeFilterContext = [yearLabel, musimLabel].filter(Boolean).join(" • ");

    const stats = [
        {
            label: "Total Catatan Data",
            value: Number(summaryStats?.total_records || 0).toLocaleString("id-ID"),
            icon: Database,
            color: "text-indigo-600 bg-indigo-50 border-indigo-100",
            subtext: activeFilterContext,
        },
        {
            label: "Rata-rata Curah Hujan",
            value: `${summaryStats?.avg_curah_hujan || 0} mm`,
            icon: CloudRain,
            color: "text-blue-600 bg-blue-50 border-blue-100",
            subtext: `Intensitas per bulan (${activeFilterContext})`,
        },
        {
            label: "Rata-rata Musim Kemarau (MK)",
            value: `${summaryStats?.avg_mk || 0} mm`,
            icon: Sun,
            color: "text-amber-600 bg-amber-50 border-amber-100",
            subtext: "Musim Tanam Apr - Sep",
        },
        {
            label: "Rata-rata Musim Hujan (MP)",
            value: `${summaryStats?.avg_mp || 0} mm`,
            icon: CloudLightning,
            color: "text-emerald-600 bg-emerald-50 border-emerald-100",
            subtext: "Musim Tanam Okt - Mar",
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                    <div
                        key={i}
                        className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs flex items-center justify-between"
                    >
                        <div>
                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                {stat.label}
                            </p>
                            <h3 className="text-2xl font-bold text-slate-800 mt-1">
                                {stat.value}
                            </h3>
                            <p className="text-xs text-slate-400 mt-1 font-medium">
                                {stat.subtext}
                            </p>
                        </div>
                        <div
                            className={`w-11 h-11 rounded-lg border flex items-center justify-center shrink-0 ${stat.color}`}
                        >
                            <Icon className="w-5 h-5" />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
