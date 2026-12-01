<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ClinicalCaseResource;
use App\Models\ClinicalCase;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class ClinicalCaseController extends Controller
{
    public function index(): AnonymousResourceCollection
    {
        return ClinicalCaseResource::collection(
            ClinicalCase::query()->where('is_published', true)->orderBy('sort_order')->get()
        );
    }
}
