<?php

namespace App\Http\Controllers;

use App\Services\DataSeranganService;
use App\Services\KecamatanService;
use App\Services\OPTService;
use App\Services\StatusEndemisService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __construct(
        protected OPTService $optService, 
        protected StatusEndemisService $statusEndemisService,
        protected DataSeranganService $dataSeranganService,
        protected KecamatanService $kecamatanService
    ) {}

    public function index(Request $request)
    {
        $currentYear = (int) $request->input('year', date('Y'));
        $optId = $request->input('opt_id') ? (int) $request->input('opt_id') : null;
        $musim = $request->input('musim') ?: null;
        
        $lastYear = $currentYear - 1;

        $availableYears = $this->dataSeranganService->getAvailableYears();
        $optList = $this->optService->getAllOPT(['id', 'nama_opt']);
        $kecamatanList = $this->kecamatanService->getAllKecamatan();
        
        $statusMatrix = $this->statusEndemisService->getStatusMatrix3D();
        $luasMatrix = $this->dataSeranganService->getLuasMatrix3D();

        return Inertia::render('dashboard/Dashboard', [
            'all_kecamatan' => $kecamatanList,
            'status_matrix' => $statusMatrix,
            'luas_matrix' => $luasMatrix,
            'filters' => [
                'year' => $currentYear,
                'opt_id' => $optId,
                'musim' => $musim,
                'available_years' => $availableYears,
                'opt_list' => $optList,
            ],
            'kpi' => [
                'total_serangan' => number_format($this->dataSeranganService->getTotalSeranganByYear($currentYear, $optId, $musim), 1, ',', '.'),
                'kec_terdampak' => $this->dataSeranganService->getKecamatanTerdampakCountByYear($currentYear, $optId, $musim),
                'opt_aktif' => $this->optService->getActiveOPTCount(),
                'endemis_tinggi' => $this->statusEndemisService->getEndemisTinggiCount($currentYear, $optId, $musim),
                'puncak_serangan' => $this->dataSeranganService->getPuncakSeranganBulanByYear($currentYear, $optId, $musim),
                'prediksi_serangan' => '-', // Belum ada model Prediksi
            ],
            'tren_serangan' => [
                'current_year' => $currentYear,
                'last_year' => $lastYear,
                'data_current' => $this->dataSeranganService->getTrendSeranganByYear($currentYear, $optId, $musim),
                'data_last' => $this->dataSeranganService->getTrendSeranganByYear($lastYear, $optId, $musim),
            ],
            "kecamatan"=>$kecamatanList,
            'endemic_distribution' => $this->statusEndemisService->getEndemicDistribution($currentYear, $optId, $musim),
            'opt_distribution' => $this->dataSeranganService->getOptDistribution($currentYear, $musim),
        ]);
    }

    public function create()
    {
        return response()->json(['message' => 'Create Dashboard placeholder']);
    }

    public function store(Request $request)
    {
        return response()->json(['message' => 'Store Dashboard placeholder', 'data' => $request->all()]);
    }

    public function show($id)
    {
        return response()->json(['message' => "Show Dashboard placeholder for id {$id}"]);
    }

    public function edit($id)
    {
        return response()->json(['message' => "Edit Dashboard placeholder for id {$id}"]);
    }

    public function update(Request $request, $id)
    {
        return response()->json(['message' => "Update Dashboard placeholder for id {$id}", 'data' => $request->all()]);
    }

    public function destroy($id)
    {
        return response()->json(['message' => "Destroy Dashboard placeholder for id {$id}"]);
    }
}
