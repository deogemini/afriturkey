<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\StoresUploads;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveClinicalCaseRequest;
use App\Models\ClinicalCase;
use Illuminate\Http\JsonResponse;

class ClinicalCaseController extends Controller
{
    use StoresUploads;

    public function index(): JsonResponse
    {
        return response()->json(['data' => ClinicalCase::query()->orderBy('sort_order')->get()]);
    }

    public function store(SaveClinicalCaseRequest $request): JsonResponse
    {
        $data = $request->safe()->except(['image_file', 'secondary_image_file']);
        $data['image'] = $this->storeUpload($request->file('image_file'), 'cases');
        $data['secondary_image'] = $this->storeUpload($request->file('secondary_image_file'), 'cases');

        return response()->json(['data' => ClinicalCase::query()->create($data)], 201);
    }

    public function update(SaveClinicalCaseRequest $request, ClinicalCase $clinicalCase): JsonResponse
    {
        $data = $request->safe()->except(['image_file', 'secondary_image_file']);
        $data['image'] = $this->storeUpload($request->file('image_file'), 'cases', $clinicalCase->image);
        $data['secondary_image'] = $this->storeUpload($request->file('secondary_image_file'), 'cases', $clinicalCase->secondary_image);
        $clinicalCase->update($data);

        return response()->json(['data' => $clinicalCase->fresh()]);
    }

    public function destroy(ClinicalCase $clinicalCase): JsonResponse
    {
        $this->deleteUpload($clinicalCase->image);
        $this->deleteUpload($clinicalCase->secondary_image);
        $clinicalCase->delete();

        return response()->json(['data' => null]);
    }
}
