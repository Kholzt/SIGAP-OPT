<?php

namespace App\Exports;

use App\Models\CurahHujan;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithStyles;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class CurahHujanExport implements FromCollection, WithHeadings, WithMapping, ShouldAutoSize, WithStyles
{
    public function __construct(
        protected ?int $tahun = null,
        protected ?int $bulan = null,
        protected ?int $kecamatanId = null,
        protected ?string $search = null,
        protected ?string $musim = null
    ) {}

    public function collection()
    {
        $query = CurahHujan::with('kecamatan');

        if ($this->tahun) {
            $query->where('tahun', $this->tahun);
        }

        if ($this->bulan) {
            $query->where('bulan', $this->bulan);
        }

        if ($this->kecamatanId) {
            $query->where('kecamatan_id', $this->kecamatanId);
        }

        if ($this->musim === 'MK') {
            $query->whereBetween('bulan', [4, 9]);
        } elseif ($this->musim === 'MP') {
            $query->where(function ($q) {
                $q->whereBetween('bulan', [1, 3])->orWhereBetween('bulan', [10, 12]);
            });
        }

        if ($this->search) {
            $search = strtolower($this->search);
            $query->whereHas('kecamatan', function ($q) use ($search) {
                $q->whereRaw('LOWER(nama_kecamatan) LIKE ?', ["%{$search}%"]);
            });
        }

        return $query->orderBy('tahun', 'desc')
            ->orderBy('bulan', 'desc')
            ->orderBy('kecamatan_id', 'asc')
            ->get();
    }

    public function headings(): array
    {
        return [
            'Tahun',
            'Bulan',
            'Kecamatan',
            'Curah Hujan',
            'Hari Hujan',
        ];
    }

    /**
     * @param CurahHujan $row
     */
    public function map($row): array
    {
        return [
            $row->tahun,
            $row->bulan,
            $row->kecamatan ? $row->kecamatan->nama_kecamatan : '-',
            (float) $row->curah_hujan,
            (int) $row->hari_hujan,
        ];
    }

    public function styles(Worksheet $sheet)
    {
        return [
            1 => ['font' => ['bold' => true]],
        ];
    }
}
