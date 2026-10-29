<?php

namespace App\Imports;

use App\Models\CurahHujan;
use App\Models\Kecamatan;
use Maatwebsite\Excel\Concerns\Importable;
use Maatwebsite\Excel\Concerns\WithMultipleSheets;

class CurahHujanImport implements WithMultipleSheets
{
    use Importable;

    public CurahHujanSheetImport $sheetImport;
    protected string|int $targetSheet;

    public function __construct(string|int $targetSheet = 0)
    {
        $this->targetSheet = $targetSheet;
        $this->sheetImport = new CurahHujanSheetImport();
    }

    public function sheets(): array
    {
        return [
            $this->targetSheet => $this->sheetImport,
        ];
    }

    public function getSuccess(): int
    {
        return $this->sheetImport->success;
    }

    public function getErrors(): array
    {
        return $this->sheetImport->errors;
    }

    public function __get(string $name)
    {
        if ($name === 'success') {
            return $this->sheetImport->success;
        }
        if ($name === 'errors') {
            return $this->sheetImport->errors;
        }
        return null;
    }
}
