<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\StoresUploads;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveGallerySlideRequest;
use App\Models\GallerySlide;
use Illuminate\Http\JsonResponse;

class GallerySlideController extends Controller
{
    use StoresUploads;

    public function index(): JsonResponse
    {
        return response()->json(['data' => GallerySlide::query()->orderBy('sort_order')->get()]);
    }

    public function store(SaveGallerySlideRequest $request): JsonResponse
    {
        $data = $request->safe()->except('image_file');
        $data['image'] = $this->storeUpload($request->file('image_file'), 'gallery');

        return response()->json(['data' => GallerySlide::query()->create($data)], 201);
    }

    public function update(SaveGallerySlideRequest $request, GallerySlide $gallerySlide): JsonResponse
    {
        $data = $request->safe()->except('image_file');
        $data['image'] = $this->storeUpload($request->file('image_file'), 'gallery', $gallerySlide->image);
        $gallerySlide->update($data);

        return response()->json(['data' => $gallerySlide->fresh()]);
    }

    public function destroy(GallerySlide $gallerySlide): JsonResponse
    {
        $this->deleteUpload($gallerySlide->image);
        $gallerySlide->delete();

        return response()->json(['data' => null]);
    }
}
