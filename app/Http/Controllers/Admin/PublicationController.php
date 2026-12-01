<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\StoresUploads;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdatePublicationRequest;
use App\Models\Publication;
use Illuminate\Http\JsonResponse;

class PublicationController extends Controller
{
    use StoresUploads;

    public function index(): JsonResponse
    {
        return response()->json(['data' => Publication::query()->latest('published_on')->get()]);
    }

    public function update(UpdatePublicationRequest $request, Publication $publication): JsonResponse
    {
        $data = $request->safe()->except(['cover_file', 'pdf_file', 'remove_pdf']);
        $data['cover_image'] = $this->storeUpload($request->file('cover_file'), 'publications', $publication->cover_image);

        if ($request->boolean('remove_pdf')) {
            $this->deleteUpload($publication->pdf_url);
            $data['pdf_url'] = null;
        } else {
            $data['pdf_url'] = $this->storeUpload($request->file('pdf_file'), 'publications', $publication->pdf_url);
        }

        $publication->update($data);

        return response()->json(['data' => $publication->fresh()]);
    }
}
