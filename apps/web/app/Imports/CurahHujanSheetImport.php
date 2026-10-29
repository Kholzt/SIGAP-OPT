<?php

namespace App\Imports;

use App\Models\CurahHujan;
use App\Models\Kecamatan;
use Maatwebsite\Excel\Concerns\Importable;
use Maatwebsite\Excel\Concerns\SkipsOnError;
use Maatwebsite\Excel\Concerns\SkipsOnFailure;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;
use Maatwebsite\Excel\Validators\Failure;
use Throwable;

class CurahHujanSheetImport implements SkipsOnError, SkipsOnFailure, ToModel, WithHeadingRow, WithValidation
{
    use Importable;

    public int $success = 0;
    public array $errors = [];

    public function prepareForValidation(array $data, int $index): array
    {
        // 1. Curah Hujan: ganti '-' atau < 0.5 menjadi 0
        $ch = trim((string) ($data['curah_hujan'] ?? ''));
        if ($ch === '-' || $ch === '' || (is_numeric($ch) && (float) $ch < 0.5)) {
            $data['curah_hujan'] = 0;
        }

        // 2. Hari Hujan: ganti '-' menjadi 0, dan auto-clamp jika > hari maksimum bulan (Opsi A)
        $hh = trim((string) ($data['hari_hujan'] ?? ''));
        if ($hh === '-' || $hh === '') {
            $data['hari_hujan'] = 0;
        } elseif (is_numeric($hh)) {
            $hhVal = (int) $hh;
            $tahun = (int) ($data['tahun'] ?? 0);
            $bulan = (int) ($data['bulan'] ?? 0);

            $maxDays = ($bulan >= 1 && $bulan <= 12 && $tahun >= 1990)
                ? (int) date('t', strtotime(sprintf('%04d-%02d-01', $tahun, $bulan)))
                : 31;

            if ($hhVal > $maxDays) {
                $data['hari_hujan'] = $maxDays;
            } elseif ($hhVal < 0) {
                $data['hari_hujan'] = 0;
            } else {
                $data['hari_hujan'] = $hhVal;
            }
        }

        return $data;
    }

    public function model(array $row)
    {
        $rawKec = trim($row['kecamatan'] ?? '');
        $cleanKec = preg_replace('/^kecamatan\s+/i', '', $rawKec);

        $kecamatan = Kecamatan::whereRaw('LOWER(nama_kecamatan) = ?', [strtolower($rawKec)])
            ->orWhereRaw('LOWER(nama_kecamatan) = ?', [strtolower($cleanKec)])
            ->first();

        if (! $kecamatan) {
            $this->errors[] = [
                'row'    => $row,
                'errors' => ["Kecamatan '{$rawKec}' tidak ditemukan di database."],
            ];
            return null;
        }

        $tahun = (int) $row['tahun'];
        $bulan = (int) $row['bulan'];

        $rawCh = trim((string) ($row['curah_hujan'] ?? ''));
        $curahHujanVal = ($rawCh === '-' || $rawCh === '') ? 0.0 : (float) $rawCh;
        if ($curahHujanVal < 0.5) {
            $curahHujanVal = 0.0;
        }

        $hariHujanVal = (int) ($row['hari_hujan'] ?? 0);

        // Update jika sudah ada, atau create baru
        $curahHujan = CurahHujan::updateOrCreate(
            [
                'tahun'        => $tahun,
                'bulan'        => $bulan,
                'kecamatan_id' => $kecamatan->id,
            ],
            [
                'curah_hujan' => $curahHujanVal,
                'hari_hujan'  => $hariHujanVal,
            ]
        );

        $this->success++;

        return $curahHujan;
    }

    public function rules(): array
    {
        return [
            '*.tahun'       => 'required|integer|min:1990|max:2100',
            '*.bulan'       => 'required|integer|between:1,12',
            '*.kecamatan'   => 'required|string',
            '*.curah_hujan' => 'required|numeric|min:0',
            '*.hari_hujan'  => 'required|integer|between:0,31',
        ];
    }

    public function onFailure(Failure ...$failures)
    {
        foreach ($failures as $failure) {
            $this->errors[] = [
                'row'    => $failure->row(),
                'column' => $failure->attribute(),
                'errors' => $failure->errors(),
            ];
        }
    }

    public function onError(Throwable $e)
    {
        $this->errors[] = [
            'row'    => '-',
            'column' => '-',
            'errors' => [$e->getMessage()],
        ];
    }
}
