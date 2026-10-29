import React, { useRef, useState } from "react";
import { router } from "@inertiajs/react";
import { X, FileSpreadsheet, UploadCloud, Download, CheckCircle2 } from "lucide-react";

export default function CurahHujanImportModal({ isOpen, onClose }) {
    const inputRef = useRef(null);
    const [file, setFile] = useState(null);
    const [processing, setProcessing] = useState(false);
    const [dragOver, setDragOver] = useState(false);

    if (!isOpen) return null;

    const handleClose = () => {
        setFile(null);
        setProcessing(false);
        onClose();
    };

    const handleFileChange = (e) => {
        const selected = e.target.files?.[0];
        if (selected) setFile(selected);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        const dropped = e.dataTransfer.files?.[0];
        if (dropped) setFile(dropped);
    };

    const handleImport = () => {
        if (!file) return;
        setProcessing(true);

        const formData = new FormData();
        formData.append("file", file);

        router.post(route("curah-hujan.import"), formData, {
            forceFormData: true,
            onSuccess: handleClose,
            onFinish: () => setProcessing(false),
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                onClick={handleClose}
            />

            <div className="relative bg-white rounded-lg shadow-xl w-full max-w-md p-6">
                <button
                    onClick={handleClose}
                    className="absolute right-4 top-4 p-1.5 rounded-md hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="flex flex-col items-center text-center mb-5">
                    <div className="w-12 h-12 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center mb-2.5">
                        <FileSpreadsheet className="w-6 h-6" />
                    </div>
                    <h2 className="text-base font-bold text-slate-800">
                        Import Data Curah Hujan
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                        Unggah berkas <span className="font-semibold">.xlsx, .xls, atau .csv</span> (maks. 5MB)
                    </p>
                </div>

                {/* Format Table Preview / Hint */}
                <div className="mb-4 bg-slate-50 border border-slate-200 rounded-md p-3 text-xs">
                    <div className="flex items-center justify-between mb-1.5">
                        <span className="font-bold text-slate-700">Format Kolom Header:</span>
                        <a
                            href={route("curah-hujan.template")}
                            className="inline-flex items-center gap-1 text-primary-600 hover:text-primary-700 font-semibold"
                        >
                            <Download className="w-3.5 h-3.5" /> Unduh Template
                        </a>
                    </div>
                    <div className="font-mono text-[11px] text-slate-600 bg-white p-2 rounded border border-slate-200 overflow-x-auto">
                        Tahun | Bulan | Kecamatan | Curah Hujan | Hari Hujan
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
                        *Nama kecamatan dicocokkan otomatis. Nilai <span className="font-semibold text-slate-700">"-"</span> atau angka <span className="font-semibold text-slate-700">&lt; 0.5</span> otomatis dikonversi menjadi <span className="font-semibold text-emerald-600">0</span>.
                    </p>
                </div>

                {/* Drop Zone */}
                <div
                    onDragOver={(e) => {
                        e.preventDefault();
                        setDragOver(true);
                    }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                    onClick={() => inputRef.current?.click()}
                    className={`border-2 border-dashed rounded-md p-6 mb-4 flex flex-col items-center cursor-pointer transition text-center ${
                        dragOver
                            ? "border-primary-500 bg-primary-50/50"
                            : "border-slate-200 hover:bg-slate-50"
                    }`}
                >
                    <input
                        ref={inputRef}
                        type="file"
                        accept=".xlsx,.xls,.csv"
                        onChange={handleFileChange}
                        className="hidden"
                    />

                    {file ? (
                        <div className="flex flex-col items-center">
                            <CheckCircle2 className="w-8 h-8 text-emerald-500 mb-2" />
                            <p className="text-xs font-bold text-slate-800">{file.name}</p>
                            <p className="text-[11px] text-slate-400 mt-0.5">
                                {(file.size / 1024).toFixed(1)} KB — Klik untuk ganti
                            </p>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center">
                            <UploadCloud className="w-8 h-8 text-slate-400 mb-2" />
                            <p className="text-xs font-semibold text-slate-700">
                                Klik untuk pilih file atau tarik ke sini
                            </p>
                            <p className="text-[11px] text-slate-400 mt-0.5">
                                Format didukung: Excel / CSV
                            </p>
                        </div>
                    )}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-2.5">
                    <button
                        type="button"
                        onClick={handleClose}
                        className="px-4 py-2 text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md transition"
                    >
                        Batal
                    </button>
                    <button
                        type="button"
                        disabled={!file || processing}
                        onClick={handleImport}
                        className="px-4 py-2 text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-40 rounded-md transition shadow-xs"
                    >
                        {processing ? "Mengimpor..." : "Mulai Import"}
                    </button>
                </div>
            </div>
        </div>
    );
}
