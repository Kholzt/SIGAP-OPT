<?php

namespace App\Services;

use App\Imports\HistoriSeranganImport;
use App\Models\HistoriSerangan;
use Illuminate\Http\UploadedFile;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Facades\Excel;

class DataSeranganService
{
    public function __construct(protected ?StatusEndemisService $statusEndemisService = null) {}

    public function countAttacksThisMonth(): int
    {
        $bulan = date('m');
        $tahun = date('Y');

        return HistoriSerangan::where([
            'bulan' => $bulan,
            'tahun' => $tahun,
        ])
            ->count();
    }

    public function getMusimList(?string $typeMusim = null): Collection
    {
        $operatorMusim = $typeMusim == 'MP' ? 'like' : 'not like';

        return HistoriSerangan::select('musim_tanaman')
            ->when($typeMusim, function ($qr) use ($operatorMusim) {
                $qr->where('musim_tanaman', $operatorMusim, '%/%');
            })
            ->distinct()
            ->pluck('musim_tanaman');
    }

    /**
     * @param  array  $select
     */
    public function getPaginatedDataSerangan(
        array|string $select = [],
        string $search = '',
        int $perPage = 10,
        ?string $kecamatanId = null,
        ?string $optId = null,
        ?array $order = null,
        ?array $where = null,
    ): LengthAwarePaginator {
        $d = HistoriSerangan::with(['kecamatan', 'opt'])
            ->select($select)
            ->when($kecamatanId, fn ($q) => $q->where('kecamatan_id', $kecamatanId))
            ->when($optId, fn ($q) => $q->where('opt_id', $optId))
            ->when($search, function ($q) use ($search) {
                $q->where(function ($query) use ($search) {
                    $query->whereHas('kecamatan', function ($q) use ($search) {
                        $q->where('nama_kecamatan', 'like', "%{$search}%");
                    })
                        ->orWhereHas('opt', function ($q) use ($search) {
                            $q->where('nama_opt', 'like', "%{$search}%");
                        });
                });
            })
            ->when($order, function ($q) use ($order) {
                foreach ($order as $column => $direction) {
                    $q->orderBy($column, $direction);
                }
            })
            ->when($where, function ($q) use ($where) {
                $q->where($where);
            })
            ->paginate($perPage)
            ->withQueryString();

        return $d;
    }

    /**
     * Simpan data serangan baru.
     */
    public function createDataSerangan(array $data): HistoriSerangan
    {
        $created = HistoriSerangan::create($data);
        $this->statusEndemisService?->calculateEndemicStatus();

        return $created;
    }

    /**
     * Perbarui data serangan yang sudah ada.
     */
    public function updateDataSerangan(HistoriSerangan $historiSerangan, array $data): HistoriSerangan
    {
        $historiSerangan->update($data);
        $this->statusEndemisService?->calculateEndemicStatus();

        return $historiSerangan->fresh(['kecamatan', 'opt']);
    }

    /**
     * Hapus data serangan.
     */
    public function deleteDataSerangan(HistoriSerangan $historiSerangan): bool
    {
        $deleted = $historiSerangan->delete();
        $this->statusEndemisService?->calculateEndemicStatus();

        return $deleted;
    }

    /**
     * Import data serangan dari file Excel/CSV.
     * Format kolom: bulan, tahun, kecamatan_id, opt_id, jumlah_serangan, musim_tanaman, luas_puso
     */
    public function importDataSerangan(UploadedFile $file): array
    {
        $import = new HistoriSeranganImport;

        Excel::import($import, $file);
        $this->statusEndemisService?->calculateEndemicStatus();

        return [
            'imported' => $import->success,
            'failed'   => count($import->errors),
            'errors'   => $import->errors,
        ];

    }

    // --- Dashboard Methods ---
    
    public function getTotalSeranganByYear(int $year, ?int $optId = null, ?string $musim = null): float
    {
        return (float) HistoriSerangan::where('tahun', $year)
            ->when($optId, fn($q) => $q->where('opt_id', $optId))
            ->when($musim === 'MK', fn($q) => $q->where('musim_tanaman', 'not like', '%/%'))
            ->when($musim === 'MP', fn($q) => $q->where('musim_tanaman', 'like', '%/%'))
            ->sum('jumlah_serangan');
    }

    public function getKecamatanTerdampakCountByYear(int $year, ?int $optId = null, ?string $musim = null): int
    {
        return HistoriSerangan::where('tahun', $year)
            ->where('jumlah_serangan', '>', 0)
            ->when($optId, fn($q) => $q->where('opt_id', $optId))
            ->when($musim === 'MK', fn($q) => $q->where('musim_tanaman', 'not like', '%/%'))
            ->when($musim === 'MP', fn($q) => $q->where('musim_tanaman', 'like', '%/%'))
            ->distinct('kecamatan_id')
            ->count('kecamatan_id');
    }

    public function getPuncakSeranganBulanByYear(int $year, ?int $optId = null, ?string $musim = null): string
    {
        $data = HistoriSerangan::selectRaw('bulan, SUM(jumlah_serangan) as total')
            ->where('tahun', $year)
            ->when($optId, fn($q) => $q->where('opt_id', $optId))
            ->when($musim === 'MK', fn($q) => $q->where('musim_tanaman', 'not like', '%/%'))
            ->when($musim === 'MP', fn($q) => $q->where('musim_tanaman', 'like', '%/%'))
            ->groupBy('bulan')
            ->orderByDesc('total')
            ->first();
            
        $namaBulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
        return $data ? $namaBulan[$data->bulan - 1] : '-';
    }

    public function getTrendSeranganByYear(int $year, ?int $optId = null, ?string $musim = null): array
    {
        $raw = HistoriSerangan::selectRaw('bulan, SUM(jumlah_serangan) as total')
            ->where('tahun', $year)
            ->when($optId, fn($q) => $q->where('opt_id', $optId))
            ->when($musim === 'MK', fn($q) => $q->where('musim_tanaman', 'not like', '%/%'))
            ->when($musim === 'MP', fn($q) => $q->where('musim_tanaman', 'like', '%/%'))
            ->groupBy('bulan')
            ->pluck('total', 'bulan');
            
        $trend = [];
        for ($i = 1; $i <= 12; $i++) {
            $trend[] = $raw->get($i) ?? 0;
        }
        return $trend;
    }

    public function getAvailableYears(): array
    {
        $years = HistoriSerangan::select('tahun')
            ->distinct()
            ->orderByDesc('tahun')
            ->pluck('tahun')
            ->toArray();
            
        // Make sure current year is in the list even if no data
        $currentYear = (int) date('Y');
        if (!in_array($currentYear, $years)) {
            array_unshift($years, $currentYear);
        }
        
        return $years;
    }

    public function getOptDistribution(int $year, ?string $musim = null): array
    {
        $data = HistoriSerangan::with('opt:id,nama_opt')
            ->selectRaw('opt_id, SUM(jumlah_serangan) as total')
            ->where('tahun', $year)
            ->when($musim === 'MK', fn($q) => $q->where('musim_tanaman', 'not like', '%/%'))
            ->when($musim === 'MP', fn($q) => $q->where('musim_tanaman', 'like', '%/%'))
            ->groupBy('opt_id')
            ->orderByDesc('total')
            ->take(6)
            ->get();
            
        $labels = [];
        $values = [];
        
        foreach ($data as $item) {
            $labels[] = $item->opt ? $item->opt->nama_opt : 'Unknown';
            $values[] = (float) $item->total;
        }
        
        return [
            'labels' => $labels,
            'values' => $values,
        ];
    }

    /**
     * getLuasMatrix3D
     * Format: [musim_tanaman][kecamatan_id][opt_id] => luas
     */
    public function getLuasMatrix3D(): array
    {
        $histori = HistoriSerangan::select('kecamatan_id', 'opt_id', 'musim_tanaman', \Illuminate\Support\Facades\DB::raw('SUM(jumlah_serangan) as total_luas'))
            ->groupBy('kecamatan_id', 'opt_id', 'musim_tanaman')
            ->get();
            
        $luasMatrix = [];
        foreach ($histori as $h) {
            $musim = $h->musim_tanaman;
            // Jika MK (4 digit tahun, misal 2020), ubah jadi 2 digit ("20") agar konsisten
            if (is_numeric($musim) && strlen($musim) == 4) {
                $musim = substr($musim, 2);
            }
            $luasMatrix[$musim][$h->kecamatan_id][$h->opt_id] = (float) $h->total_luas;
        }
        
        return $luasMatrix;
    }
}
