<?php

namespace App\Http\Controllers;

use App\Http\Requests\ImportCurahHujanRequest;
use App\Http\Requests\StoreCurahHujanRequest;
use App\Http\Requests\UpdateCurahHujanRequest;
use App\Models\CurahHujan;
use App\Services\CurahHujanService;
use App\Services\KecamatanService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CurahHujanController extends Controller
{
    public function __construct(
        protected CurahHujanService $curahHujanService,
        protected KecamatanService $kecamatanService
    ) {}

    public function index(Request $request)
    {
        $search = $request->input('search', '');
        $tahun = $request->filled('tahun') ? (int) $request->input('tahun') : null;
        $bulan = $request->filled('bulan') ? (int) $request->input('bulan') : null;
        $musim = $request->filled('musim') ? $request->input('musim') : null;
        $kecamatanId = $request->filled('kecamatan_id') ? (int) $request->input('kecamatan_id') : null;
        $perPage = (int) $request->input('per_page', 10);

        return Inertia::render('curah-hujan/CurahHujan', [
            'allKecamatan'   => $this->kecamatanService->getAllKecamatan(),
            'availableYears' => $this->curahHujanService->getAvailableYears(),
            'summaryStats'   => $this->curahHujanService->getSummaryStats(
                tahun: $tahun,
                musim: $musim,
                kecamatanId: $kecamatanId
            ),
            'curahHujanData' => $this->curahHujanService->getPaginatedCurahHujan(
                tahun: $tahun,
                bulan: $bulan,
                kecamatanId: $kecamatanId,
                search: $search,
                musim: $musim,
                perPage: $perPage
            ),
            'filters'        => [
                'search'       => $search,
                'tahun'        => $tahun,
                'bulan'        => $bulan,
                'musim'        => $musim,
                'kecamatan_id' => $kecamatanId,
                'per_page'     => $perPage,
            ],
            'flash'          => [
                'success' => session('success'),
                'error'   => session('error'),
            ],
        ]);
    }

    public function store(StoreCurahHujanRequest $request)
    {
        $this->curahHujanService->createCurahHujan($request->validated());

        return redirect()->route('curah-hujan.index')
            ->with('success', 'Data curah hujan berhasil ditambahkan.');
    }

    public function update(UpdateCurahHujanRequest $request, CurahHujan $curah_hujan)
    {
        $this->curahHujanService->updateCurahHujan($curah_hujan, $request->validated());

        return redirect()->route('curah-hujan.index')
            ->with('success', 'Data curah hujan berhasil diperbarui.');
    }

    public function destroy(CurahHujan $curah_hujan)
    {
        $this->curahHujanService->deleteCurahHujan($curah_hujan);

        return redirect()->route('curah-hujan.index')
            ->with('success', 'Data curah hujan berhasil dihapus.');
    }

    public function import(ImportCurahHujanRequest $request)
    {
        $result = $this->curahHujanService->importCurahHujan($request->file('file'));
        $message = "Berhasil mengimpor {$result['imported']} baris data curah hujan.";

        if (! empty($result['errors'])) {
            $errCount = count($result['errors']);
            $firstErr = $result['errors'][0]['errors'][0] ?? 'Beberapa baris dilewati karena format tidak sesuai.';
            return redirect()->route('curah-hujan.index')
                ->with('error', "{$message} Namun terdapat {$errCount} baris bermasalah: {$firstErr}");
        }

        return redirect()->route('curah-hujan.index')->with('success', $message);
    }

    public function export(Request $request)
    {
        $tahun = $request->filled('tahun') ? (int) $request->input('tahun') : null;
        $bulan = $request->filled('bulan') ? (int) $request->input('bulan') : null;
        $musim = $request->filled('musim') ? $request->input('musim') : null;
        $kecamatanId = $request->filled('kecamatan_id') ? (int) $request->input('kecamatan_id') : null;
        $search = $request->input('search');

        return $this->curahHujanService->exportCurahHujan($tahun, $bulan, $kecamatanId, $search, $musim);
    }

    public function template()
    {
        return $this->curahHujanService->downloadTemplate();
    }
}
