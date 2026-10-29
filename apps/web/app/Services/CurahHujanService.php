<?php

namespace App\Services;

use App\Exports\CurahHujanExport;
use App\Exports\CurahHujanTemplateExport;
use App\Imports\CurahHujanImport;
use App\Models\CurahHujan;
use Illuminate\Http\UploadedFile;
use Illuminate\Pagination\LengthAwarePaginator;
use Maatwebsite\Excel\Facades\Excel;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class CurahHujanService
{
    public function getPaginatedCurahHujan(
        ?int $tahun = null,
        ?int $bulan = null,
        ?int $kecamatanId = null,
        ?string $search = '',
        ?string $musim = null,
        int $perPage = 10
    ): LengthAwarePaginator {
        $query = CurahHujan::with('kecamatan');

        if ($tahun) {
            $query->where('tahun', $tahun);
        }

        if ($bulan) {
            $query->where('bulan', $bulan);
        }

        if ($kecamatanId) {
            $query->where('kecamatan_id', $kecamatanId);
        }

        if ($musim === 'MK') {
            $query->whereBetween('bulan', [4, 9]);
        } elseif ($musim === 'MP') {
            $query->where(function ($q) {
                $q->whereBetween('bulan', [1, 3])->orWhereBetween('bulan', [10, 12]);
            });
        }

        if ($search) {
            $search = strtolower($search);
            $query->whereHas('kecamatan', function ($q) use ($search) {
                $q->whereRaw('LOWER(nama_kecamatan) LIKE ?', ["%{$search}%"]);
            });
        }

        return $query->orderBy('tahun', 'desc')
            ->orderBy('bulan', 'desc')
            ->orderBy('kecamatan_id', 'asc')
            ->paginate($perPage)
            ->withQueryString();
    }

    public function createCurahHujan(array $data): CurahHujan
    {
        return CurahHujan::create($data);
    }

    public function updateCurahHujan(CurahHujan $curahHujan, array $data): CurahHujan
    {
        $curahHujan->update($data);
        return $curahHujan->fresh(['kecamatan']);
    }

    public function deleteCurahHujan(CurahHujan $curahHujan): bool
    {
        return $curahHujan->delete();
    }

    public function importCurahHujan(UploadedFile $file): array
    {
        $targetSheet = 0;

        try {
            $realPath = $file->getRealPath();
            if ($realPath && file_exists($realPath)) {
                $reader = \PhpOffice\PhpSpreadsheet\IOFactory::createReaderForFile($realPath);
                $sheets = $reader->listWorksheetNames($realPath);
                foreach ($sheets as $s) {
                    if (stripos($s, 'curah') !== false || stripos($s, 'hujan') !== false) {
                        $targetSheet = $s;
                        break;
                    }
                }
            }
        } catch (\Throwable $e) {
            $targetSheet = 0;
        }

        $import = new CurahHujanImport($targetSheet);
        Excel::import($import, $file);

        return [
            'imported' => $import->getSuccess(),
            'failed'   => count($import->getErrors()),
            'errors'   => $import->getErrors(),
        ];
    }

    public function exportCurahHujan(?int $tahun = null, ?int $bulan = null, ?int $kecamatanId = null, ?string $search = null, ?string $musim = null): BinaryFileResponse
    {
        $filename = 'data_curah_hujan_' . date('Ymd_His') . '.xlsx';
        return Excel::download(new CurahHujanExport($tahun, $bulan, $kecamatanId, $search, $musim), $filename);
    }

    public function downloadTemplate(): BinaryFileResponse
    {
        return Excel::download(new CurahHujanTemplateExport, 'template_curah_hujan.xlsx');
    }

    public function getAvailableYears(): array
    {
        $years = CurahHujan::select('tahun')
            ->distinct()
            ->orderByDesc('tahun')
            ->pluck('tahun')
            ->toArray();

        $currentYear = (int) date('Y');
        if (!in_array($currentYear, $years)) {
            array_unshift($years, $currentYear);
        }

        return $years;
    }

    public function getSummaryStats(?int $tahun = null, ?string $musim = null, ?int $kecamatanId = null): array
    {
        $baseQuery = CurahHujan::query()
            ->when($tahun, fn($q) => $q->where('tahun', $tahun))
            ->when($kecamatanId, fn($q) => $q->where('kecamatan_id', $kecamatanId));

        $filteredQuery = (clone $baseQuery)
            ->when($musim === 'MK', fn($q) => $q->whereBetween('bulan', [4, 9]))
            ->when($musim === 'MP', fn($q) => $q->where(fn($sq) => $sq->whereBetween('bulan', [1, 3])->orWhereBetween('bulan', [10, 12])));

        $totalRecords = $filteredQuery->count();
        $avgCurahHujan = $filteredQuery->avg('curah_hujan') ?? 0;
        $avgHariHujan = $filteredQuery->avg('hari_hujan') ?? 0;

        // Rata-rata Musim Kemarau (MK: Bulan 4-9)
        $avgMK = (clone $baseQuery)->whereBetween('bulan', [4, 9])->avg('curah_hujan') ?? 0;

        // Rata-rata Musim Penghujan (MP: Bulan 1-3 & 10-12)
        $avgMP = (clone $baseQuery)->where(function ($q) {
            $q->whereBetween('bulan', [1, 3])->orWhereBetween('bulan', [10, 12]);
        })->avg('curah_hujan') ?? 0;

        // Rata-rata Tahunan (Akumulasi total curah hujan per tahun)
        $distinctYears = (clone $baseQuery)->distinct('tahun')->count('tahun');
        $sumAll = (clone $baseQuery)->sum('curah_hujan');
        $avgTahunan = $distinctYears > 0 ? ($sumAll / $distinctYears) : 0;

        return [
            'total_records'   => $totalRecords,
            'avg_curah_hujan' => round($avgCurahHujan, 1),
            'avg_hari_hujan'  => round($avgHariHujan, 1),
            'avg_mk'          => round($avgMK, 1),
            'avg_mp'          => round($avgMP, 1),
            'avg_tahunan'     => round($avgTahunan, 1),
            'active_year'     => $tahun,
            'active_musim'    => $musim,
        ];
    }
}
