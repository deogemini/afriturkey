<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\StoresUploads;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateServiceRequest;
use App\Models\Service;
use Illuminate\Http\JsonResponse;

/**
 * The six services each have a detailed treatment guide page, so they can be edited and hidden but not created or removed.
 */
class ServiceController extends Controller
{
    use StoresUploads;

    public function index(): JsonResponse
    {
        return response()->json(['data' => Service::query()->orderBy('sort_order')->get()]);
    }

    public function update(UpdateServiceRequest $request, Service $service): JsonResponse
    {
        $data = $request->safe()->except('image_file');
        $data['image'] = $this->storeUpload($request->file('image_file'), 'services', $service->image);
        $service->update($data);

        return response()->json(['data' => $service->fresh()]);
    }
}
