<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CurahHujan extends Model
{
    protected $table = 'curah_hujan';

    protected $fillable = [
        'tahun',
        'bulan',
        'kecamatan_id',
        'curah_hujan',
        'hari_hujan',
    ];

    protected $casts = [
        'tahun' => 'integer',
        'bulan' => 'integer',
        'curah_hujan' => 'float',
        'hari_hujan' => 'integer',
    ];

    public function kecamatan(): BelongsTo
    {
        return $this->belongsTo(Kecamatan::class);
    }
}
