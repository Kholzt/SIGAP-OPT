import React from "react";
import { X, CloudRain } from "lucide-react";

const BULAN_OPTIONS = [
    { val: 1, name: "1 - Januari" },
    { val: 2, name: "2 - Februari" },
    { val: 3, name: "3 - Maret" },
    { val: 4, name: "4 - April" },
    { val: 5, name: "5 - Mei" },
    { val: 6, name: "6 - Juni" },
    { val: 7, name: "7 - Juli" },
    { val: 8, name: "8 - Agustus" },
    { val: 9, name: "9 - September" },
    { val: 10, name: "10 - Oktober" },
    { val: 11, name: "11 - November" },
    { val: 12, name: "12 - Desember" },
];

export default function CurahHujanFormModal({
    isOpen,
    isEdit = false,
    formData,
    errors = {},
    processing = false,
    onChange,
    onSubmit,
    onClose,
    allKecamatan = [],
}) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                onClick={onClose}
            />

            <div className="relative bg-white rounded-lg shadow-xl w-full max-w-lg p-6 overflow-y-auto max-h-[90vh]">
                {/* Header */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-md bg-primary-50 text-primary-600 flex items-center justify-center">
                            <CloudRain className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-base font-bold text-slate-800">
                                {isEdit ? "Edit Data Curah Hujan" : "Tambah Data Curah Hujan"}
                            </h2>
                            <p className="text-xs text-slate-500">
                                {isEdit
                                    ? "Perbarui rincian curah hujan wilayah"
                                    : "Masukkan parameter iklim bulanan per kecamatan"}
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-1.5 rounded-md hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={onSubmit} className="space-y-4">
                    {/* General Uniqueness Error */}
                    {errors.tahun && errors.tahun.includes("sudah ada") && (
                        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-md">
                            {errors.tahun}
                        </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Tahun */}
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Tahun <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="number"
                                placeholder="Contoh: 2016"
                                value={formData.tahun}
                                onChange={(e) => onChange("tahun", e.target.value)}
                                className={`w-full px-3 py-2 text-sm bg-slate-50 border rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100 transition ${
                                    errors.tahun ? "border-rose-400 bg-rose-50/50" : "border-slate-200"
                                }`}
                            />
                            {errors.tahun && !errors.tahun.includes("sudah ada") && (
                                <p className="text-xs text-rose-500 mt-1">{errors.tahun}</p>
                            )}
                        </div>

                        {/* Bulan */}
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Bulan <span className="text-rose-500">*</span>
                            </label>
                            <select
                                value={formData.bulan}
                                onChange={(e) => onChange("bulan", e.target.value)}
                                className={`w-full px-3 py-2 text-sm bg-slate-50 border rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100 transition ${
                                    errors.bulan ? "border-rose-400 bg-rose-50/50" : "border-slate-200"
                                }`}
                            >
                                <option value="">Pilih Bulan</option>
                                {BULAN_OPTIONS.map((b) => (
                                    <option key={b.val} value={b.val}>
                                        {b.name}
                                    </option>
                                ))}
                            </select>
                            {errors.bulan && (
                                <p className="text-xs text-rose-500 mt-1">{errors.bulan}</p>
                            )}
                        </div>
                    </div>

                    {/* Kecamatan */}
                    <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                            Kecamatan <span className="text-rose-500">*</span>
                        </label>
                        <select
                            value={formData.kecamatan_id}
                            onChange={(e) => onChange("kecamatan_id", e.target.value)}
                            className={`w-full px-3 py-2 text-sm bg-slate-50 border rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100 transition ${
                                errors.kecamatan_id ? "border-rose-400 bg-rose-50/50" : "border-slate-200"
                            }`}
                        >
                            <option value="">Pilih Kecamatan</option>
                            {allKecamatan.map((k) => (
                                <option key={k.id} value={k.id}>
                                    {k.nama_kecamatan}
                                </option>
                            ))}
                        </select>
                        {errors.kecamatan_id && (
                            <p className="text-xs text-rose-500 mt-1">{errors.kecamatan_id}</p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Curah Hujan (mm) */}
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Curah Hujan (mm) <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Contoh: 354.0 atau -"
                                value={formData.curah_hujan}
                                onChange={(e) => onChange("curah_hujan", e.target.value)}
                                className={`w-full px-3 py-2 text-sm bg-slate-50 border rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100 transition ${
                                    errors.curah_hujan ? "border-rose-400 bg-rose-50/50" : "border-slate-200"
                                }`}
                            />
                            <p className="text-[11px] text-slate-400 mt-1">
                                Ketik <span className="font-semibold text-slate-600">-</span> jika tidak ada hujan (&lt; 0.5 mm jadi 0)
                            </p>
                            {errors.curah_hujan && (
                                <p className="text-xs text-rose-500 mt-1">{errors.curah_hujan}</p>
                            )}
                        </div>

                        {/* Hari Hujan */}
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Hari Hujan (hari) <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Contoh: 16 atau -"
                                value={formData.hari_hujan}
                                onChange={(e) => onChange("hari_hujan", e.target.value)}
                                className={`w-full px-3 py-2 text-sm bg-slate-50 border rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100 transition ${
                                    errors.hari_hujan ? "border-rose-400 bg-rose-50/50" : "border-slate-200"
                                }`}
                            />
                            <p className="text-[11px] text-slate-400 mt-1">
                                Ketik <span className="font-semibold text-slate-600">-</span> atau 0 jika nihil
                            </p>
                            {errors.hari_hujan && (
                                <p className="text-xs text-rose-500 mt-1">{errors.hari_hujan}</p>
                            )}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-100">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md transition"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={processing}
                            className="px-4 py-2 text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50 rounded-md transition shadow-xs"
                        >
                            {processing ? "Menyimpan..." : isEdit ? "Perbarui" : "Simpan Data"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
