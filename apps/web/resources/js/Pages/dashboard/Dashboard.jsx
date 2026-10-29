import React, { useState } from "react";
import AdminLayout from "../../Layouts/AdminLayout";
import { Head, router } from "@inertiajs/react";

import DashboardFilter from "./partials/DashboardFilter";
import KpiCards from "./partials/KpiCards";
import AttackTrendChart from "./partials/AttackTrendChart";
import EndemicStatusChart from "./partials/EndemicStatusChart";
import StatusEndemisMap from "@/Components/StatusEndemisMap";
import PredictionChart from "./partials/PredictionChart";
import OptDistributionChart from "./partials/OptDistributionChart";
import WeatherChart from "./partials/WeatherChart";
import { usePage } from '@inertiajs/react';

// Import ini akan otomatis mendaftarkan semua komponen Chart.js secara global
import "./partials/chartConfig";

export default function Dashboard() {
    const { all_kecamatan, filters, status_matrix, luas_matrix } = usePage().props;
    const [selectedKecamatanId, setSelectedKecamatanId] = useState("");

    const handleMapFilterChange = (key, val) => {
        if (key === 'kecamatan_id') {
            setSelectedKecamatanId(val);
        }
    };

    return (
        <AdminLayout currentTab="Dashboard">
            <Head title="Dashboard" />
            
            <div className="space-y-6">
                {/* 0. Filter Utama */}
                <DashboardFilter />

                {/* 1. KPIs */}
                <KpiCards />

                {/* 2 & 5. Tren Serangan & Status Endemis */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <AttackTrendChart />
                    <EndemicStatusChart />
                </div>

                {/* 6. PETA KONDISI OPT */}
                <div className="bg-white p-1.5 rounded-lg border border-slate-200 shadow-xs h-[600px] z-10 relative">
                    <div className="w-full h-full rounded-md overflow-hidden">
                        <StatusEndemisMap 
                            allKecamatan={all_kecamatan}
                            statusMatrix={status_matrix}
                            luasMatrix={luas_matrix}
                            selectedOPTId={filters?.opt_id}
                            filterPosition="floating"
                            defaultMode="luas"
                            showModeFilter={true}
                            hideModeSelector={false}
                            filters={filters} 
                            selectedKecamatanId={selectedKecamatanId}
                            onFilterChange={handleMapFilterChange}
                            showKecamatanOnly={true}
                        />
                    </div>
                </div>

                {/* 4 & 3. Prediksi & Distribusi OPT */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <WeatherChart />
                    <OptDistributionChart />
                </div>

                {/* 7 & 8. Cuaca & Top Kecamatan */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                </div>
            </div>
        </AdminLayout>
    );
}
