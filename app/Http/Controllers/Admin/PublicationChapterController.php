<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SavePublicationChapterRequest;
use App\Models\Publication;
use App\Models\PublicationChapter;
use Illuminate\Http\JsonResponse;

class PublicationChapterController extends Controller
{
    public function index(Publication $publication): JsonResponse
    {
        return response()->json(['data' => $publication->chapters()->reorder('page')->get()]);
    }

    public function store(SavePublicationChapterRequest $request, Publication $publication): JsonResponse
    {
        return response()->json(['data' => $publication->chapters()->create($request->validated())], 201);
    }

    public function update(SavePublicationChapterRequest $request, Publication $publication, PublicationChapter $chapter): JsonResponse
    {
        $chapter->update($request->validated());

        return response()->json(['data' => $chapter->fresh()]);
    }

    public function destroy(Publication $publication, PublicationChapter $chapter): JsonResponse
    {
        $chapter->delete();

        return response()->json(['data' => null]);
    }
}
