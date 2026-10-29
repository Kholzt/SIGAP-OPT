<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateCurahHujanRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $curahHujan = $this->curah_hujan;
        if ($curahHujan === '-' || trim((string) $curahHujan) === '' || (is_numeric($curahHujan) && (float) $curahHujan < 0.5)) {
            $curahHujan = 0;
        }

        $hariHujan = $this->hari_hujan;
        if ($hariHujan === '-' || trim((string) $hariHujan) === '') {
            $hariHujan = 0;
        }

        $this->merge([
            'curah_hujan' => $curahHujan,
            'hari_hujan'  => $hariHujan,
        ]);
    }

    public function rules(): array
    {
        $curahHujanId = $this->route('curah_hujan')?->id ?? $this->route('curah_hujan');

        return [
            'tahun'        => [
                'required',
                'integer',
                'min:1990',
                'max:2100',
                Rule::unique('curah_hujan')
                    ->ignore($curahHujanId)
                    ->where(fn ($query) => 
                        $query->where('tahun', $this->tahun)
                              ->where('bulan', $this->bulan)
                              ->where('kecamatan_id', $this->kecamatan_id)
                    ),
            ],
            'bulan'        => 'required|integer|min:1|max:12',
            'kecamatan_id' => 'required|exists:kecamatan,id',
            'curah_hujan'  => 'required|numeric|min:0',
            'hari_hujan'   => 'required|integer|min:0|max:31',
        ];
    }

    public function messages(): array
    {
        return [
            'tahun.unique' => 'Data curah hujan untuk kecamatan, bulan, dan tahun ini sudah ada.',
        ];
    }

    public function attributes(): array
    {
        return [
            'tahun'        => 'Tahun',
            'bulan'        => 'Bulan',
            'kecamatan_id' => 'Kecamatan',
            'curah_hujan'  => 'Curah Hujan',
            'hari_hujan'   => 'Hari Hujan',
        ];
    }
}
