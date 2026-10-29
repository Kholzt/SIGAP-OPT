import React from "react";
import { AlertTriangle } from "lucide-react";

const BULAN_NAMES = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];

export default function CurahHujanDeleteModal({
    isOpen,
    selected,
    onConfirm,
    onClose,
    processing = false,
}) {
    if (!isOpen || !selected) return null;

    const bulanLabel = BULAN_NAMES[selected.bulan - 1] || `Bulan ${selected.bulan}`;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                onClick={onClose}
            />

            <div className="relative bg-white rounded-lg shadow-xl w-full max-w-sm p-6 text-center">
                <div className="mx-auto w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center mb-3.5">
                    <AlertTriangle className="w-6 h-6 text-rose-500" />
                </div>
                <h2 className="text-base font-bold text-slate-800 mb-1.5">
                    Hapus Data Curah Hujan?
                </h2>
                <p className="text-xs text-slate-500 mb-6 leading-relaxed">
                    Data curah hujan periode{" "}
                    <span className="font-semibold text-slate-800">
                        {bulanLabel} {selected.tahun}
                    </span>{" "}
                    wilayah{" "}
                    <span className="font-semibold text-slate-800">
                        {selected.kecamatan?.nama_kecamatan}
                    </span>{" "}
                    akan dihapus permanen.
                </p>
                <div className="flex justify-center gap-2.5">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md transition"
                    >
                        Batal
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={processing}
                        className="px-4 py-2 text-sm font-semibold text-white bg-rose-500 hover:bg-rose-600 disabled:opacity-50 rounded-md transition"
                    >
                        {processing ? "Menghapus..." : "Ya, Hapus"}
                    </button>
                </div>
            </div>
        </div>
    );
}
