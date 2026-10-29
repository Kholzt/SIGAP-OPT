<?php

namespace App\Exports;

use App\Models\Kecamatan;
use Maatwebsite\Excel\Concerns\FromArray;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithStyles;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class CurahHujanTemplateExport implements FromArray, WithHeadings, ShouldAutoSize, WithStyles
{
    public function array(): array
    {
        $sampleKecamatan = Kecamatan::value('nama_kecamatan') ?? 'BINAKAL';

        return [
            [
                'Tahun'       => 2016,
                'Bulan'       => 1,
                'Kecamatan'   => $sampleKecamatan,
                'Curah Hujan' => 354.0,
                'Hari Hujan'  => 16,
            ],
            [
                'Tahun'       => 2016,
                'Bulan'       => 2,
                'Kecamatan'   => $sampleKecamatan,
                'Curah Hujan' => 280.5,
                'Hari Hujan'  => 14,
            ],
        ];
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

    public function styles(Worksheet $sheet)
    {
        return [
            1 => ['font' => ['bold' => true]],
        ];
    }
}
