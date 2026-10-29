import React, { useState } from "react";
import { Head, useForm, router } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import Alert from "@/Components/Alert";
import { CloudRain, Plus, FileSpreadsheet, Download } from "lucide-react";

import SummaryCard from "./partials/SummaryCard";
import CurahHujanFilter from "./partials/CurahHujanFilter";
import CurahHujanTable from "./partials/CurahHujanTable";
import CurahHujanFormModal from "./partials/CurahHujanFormModal";
import CurahHujanDeleteModal from "./partials/CurahHujanDeleteModal";
import CurahHujanImportModal from "./partials/CurahHujanImportModal";

export default function CurahHujan({
    allKecamatan = [],
    availableYears = [],
    summaryStats = {},
    curahHujanData = {},
    filters = {},
    flash = {},
}) {
    // Filter State
    const [filterValues, setFilterValues] = useState({
        search: filters.search || "",
        tahun: filters.tahun || "",
        bulan: filters.bulan || "",
        musim: filters.musim || "",
        kecamatan_id: filters.kecamatan_id || "",
    });

    const handleFilter = () => {
        router.get(route("curah-hujan.index"), filterValues, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleReset = () => {
        const cleared = { search: "", tahun: "", bulan: "", musim: "", kecamatan_id: "" };
        setFilterValues(cleared);
        router.get(route("curah-hujan.index"), cleared, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleExportExcel = () => {
        const params = new URLSearchParams();
        if (filterValues.search) params.append("search", filterValues.search);
        if (filterValues.tahun) params.append("tahun", filterValues.tahun);
        if (filterValues.bulan) params.append("bulan", filterValues.bulan);
        if (filterValues.musim) params.append("musim", filterValues.musim);
        if (filterValues.kecamatan_id) params.append("kecamatan_id", filterValues.kecamatan_id);

        window.location.href = `${route("curah-hujan.export")}?${params.toString()}`;
    };

    // Form Modal State & useForm
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editTarget, setEditTarget] = useState(null);

    const form = useForm({
        tahun: new Date().getFullYear(),
        bulan: "",
        kecamatan_id: "",
        curah_hujan: "",
        hari_hujan: "",
    });

    const openCreateModal = () => {
        setEditTarget(null);
        form.setData({
            tahun: new Date().getFullYear(),
            bulan: "",
            kecamatan_id: allKecamatan.length > 0 ? allKecamatan[0].id : "",
            curah_hujan: "",
            hari_hujan: "",
        });
        form.clearErrors();
        setIsFormOpen(true);
    };

    const openEditModal = (item) => {
        setEditTarget(item);
        form.setData({
            tahun: item.tahun,
            bulan: item.bulan,
            kecamatan_id: item.kecamatan_id,
            curah_hujan: item.curah_hujan,
            hari_hujan: item.hari_hujan,
        });
        form.clearErrors();
        setIsFormOpen(true);
    };

    const closeFormModal = () => {
        setIsFormOpen(false);
        setEditTarget(null);
        form.reset();
        form.clearErrors();
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        if (editTarget) {
            form.put(route("curah-hujan.update", editTarget.id), {
                preserveScroll: true,
                onSuccess: () => closeFormModal(),
            });
        } else {
            form.post(route("curah-hujan.store"), {
                preserveScroll: true,
                onSuccess: () => closeFormModal(),
            });
        }
    };

    // Delete Modal State
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const confirmDelete = () => {
        if (!deleteTarget) return;
        setIsDeleting(true);
        router.delete(route("curah-hujan.destroy", deleteTarget.id), {
            preserveScroll: true,
            onSuccess: () => setDeleteTarget(null),
            onFinish: () => setIsDeleting(false),
        });
    };

    // Import Modal State
    const [isImportOpen, setIsImportOpen] = useState(false);

    return (
        <AdminLayout currentTab="Data Curah Hujan">
            <Head title="Data Curah Hujan" />

            <div className="space-y-6">
                {/* Flash Notifications */}
                <Alert type="success" message={flash?.success} />
                <Alert type="error" message={flash?.error} />

                {/* Header & Action Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <nav className="text-xs font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
                            <span>Dashboard</span>
                            <span>/</span>
                            <span className="text-primary-600">Master Data</span>
                        </nav>
                        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5 mt-0.5">
                            <CloudRain className="w-6 h-6 text-primary-600" />
                            Data Curah Hujan
                        </h1>
                        <p className="text-sm text-slate-500 mt-1">
                            Kelola data parameter curah hujan dan hari hujan per kecamatan di Bondowoso.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                        <button
                            onClick={openCreateModal}
                            className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold px-4 py-2 rounded-md transition shadow-xs cursor-pointer"
                        >
                            <Plus className="w-4 h-4" /> Tambah Data
                        </button>
                        <button
                            onClick={() => setIsImportOpen(true)}
                            className="flex items-center gap-2 bg-white text-primary-700 border border-primary-600 px-4 py-2 rounded-md text-sm font-semibold hover:bg-primary-50 transition shadow-xs cursor-pointer"
                        >
                            <FileSpreadsheet className="w-4 h-4" /> Import Excel
                        </button>
                        <button
                            onClick={handleExportExcel}
                            className="flex items-center gap-2 bg-white text-slate-700 border border-slate-200 px-4 py-2 rounded-md text-sm font-semibold hover:bg-slate-50 transition shadow-xs cursor-pointer"
                        >
                            <Download className="w-4 h-4" /> Export Excel
                        </button>
                    </div>
                </div>

                {/* Summary Cards */}
                <SummaryCard summaryStats={summaryStats} />

                {/* Filter Bar */}
                <CurahHujanFilter
                    allKecamatan={allKecamatan}
                    availableYears={availableYears}
                    filters={filters}
                    filterValues={filterValues}
                    setFilterValues={setFilterValues}
                    onFilter={handleFilter}
                    onReset={handleReset}
                />

                {/* Data Table */}
                <CurahHujanTable
                    rows={curahHujanData?.data || []}
                    paginator={curahHujanData}
                    onEdit={openEditModal}
                    onDelete={(row) => setDeleteTarget(row)}
                />
            </div>

            {/* Modals */}
            <CurahHujanFormModal
                isOpen={isFormOpen}
                isEdit={Boolean(editTarget)}
                formData={form.data}
                errors={form.errors}
                processing={form.processing}
                onChange={(key, val) => form.setData(key, val)}
                onSubmit={handleFormSubmit}
                onClose={closeFormModal}
                allKecamatan={allKecamatan}
            />

            <CurahHujanDeleteModal
                isOpen={Boolean(deleteTarget)}
                selected={deleteTarget}
                onConfirm={confirmDelete}
                onClose={() => setDeleteTarget(null)}
                processing={isDeleting}
            />

            <CurahHujanImportModal
                isOpen={isImportOpen}
                onClose={() => setIsImportOpen(false)}
            />
        </AdminLayout>
    );
}
