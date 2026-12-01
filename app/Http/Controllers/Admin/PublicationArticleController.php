<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SavePublicationArticleRequest;
use App\Models\Publication;
use App\Models\PublicationArticle;
use Illuminate\Http\JsonResponse;

class PublicationArticleController extends Controller
{
    public function index(Publication $publication): JsonResponse
    {
        return response()->json(['data' => $publication->articles()->reorder('section', 'desc')->orderBy('page')->get()]);
    }

    public function store(SavePublicationArticleRequest $request, Publication $publication): JsonResponse
    {
        return response()->json(['data' => $publication->articles()->create($request->validated())], 201);
    }

    public function update(SavePublicationArticleRequest $request, Publication $publication, PublicationArticle $article): JsonResponse
    {
        $article->update($request->validated());

        return response()->json(['data' => $article->fresh()]);
    }

    public function destroy(Publication $publication, PublicationArticle $article): JsonResponse
    {
        $article->delete();

        return response()->json(['data' => null]);
    }
}
