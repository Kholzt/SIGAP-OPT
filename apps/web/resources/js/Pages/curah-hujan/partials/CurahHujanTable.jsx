import React from "react";
import Pagination from "@/Components/Pagination";
import { Pencil, Trash2, CloudRain } from "lucide-react";

const BULAN_NAMES = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];

export default function CurahHujanTable({ rows = [], paginator, onEdit, onDelete }) {
    return (
        <div className="bg-white rounded-lg border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-600">
                    <thead className="bg-slate-50/75 border-b border-slate-200 text-xs uppercase font-bold text-slate-500">
                        <tr>
                            <th className="px-5 py-3.5 w-12 text-center">#</th>
                            <th className="px-5 py-3.5">Tahun</th>
                            <th className="px-5 py-3.5">Bulan</th>
                            <th className="px-5 py-3.5">Kecamatan</th>
                            <th className="px-5 py-3.5 text-right">Curah Hujan (mm)</th>
                            <th className="px-5 py-3.5 text-right">Hari Hujan</th>
                            <th className="px-5 py-3.5 text-right w-44">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                        {rows.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="px-5 py-12 text-center text-slate-400">
                                    <CloudRain className="w-8 h-8 mx-auto mb-2 opacity-40 text-slate-400" />
                                    <span>Belum ada data curah hujan.</span>
                                </td>
                            </tr>
                        ) : (
                            rows.map((row, idx) => {
                                const rowNumber = paginator?.from ? paginator.from + idx : idx + 1;
                                const bulanLabel = BULAN_NAMES[row.bulan - 1] || `Bulan ${row.bulan}`;

                                return (
                                    <tr key={row.id} className="hover:bg-slate-50/70 transition">
                                        <td className="px-5 py-3.5 text-center text-xs text-slate-400">
                                            {rowNumber}
                                        </td>
                                        <td className="px-5 py-3.5 font-bold text-slate-800">
                                            {row.tahun}
                                        </td>
                                        <td className="px-5 py-3.5">
                                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-slate-100 text-slate-700">
                                                {bulanLabel}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3.5 font-semibold text-slate-800">
                                            {row.kecamatan?.nama_kecamatan || "-"}
                                        </td>
                                        <td className="px-5 py-3.5 text-right font-bold text-blue-600">
                                            {Number(row.curah_hujan).toLocaleString("id-ID", {
                                                minimumFractionDigits: 1,
                                                maximumFractionDigits: 2,
                                            })}{" "}
                                            <span className="text-xs font-normal text-slate-400">mm</span>
                                        </td>
                                        <td className="px-5 py-3.5 text-right font-semibold text-slate-700">
                                            {row.hari_hujan}{" "}
                                            <span className="text-xs font-normal text-slate-400">hari</span>
                                        </td>
                                        <td className="px-5 py-3.5 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => onEdit(row)}
                                                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-primary-600 bg-primary-50 hover:bg-primary-100 rounded-md transition cursor-pointer"
                                                >
                                                    <Pencil className="w-3.5 h-3.5" /> Edit
                                                </button>
                                                <button
                                                    onClick={() => onDelete(row)}
                                                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-md transition cursor-pointer"
                                                >
                                                    <Trash2 className="w-3.5 h-3.5" /> Hapus
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            <Pagination paginator={paginator} />
        </div>
    );
}
