<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveOpeningHourRequest;
use App\Models\OpeningHour;
use Illuminate\Http\JsonResponse;

class OpeningHourController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(['data' => OpeningHour::query()->orderBy('sort_order')->get()]);
    }

    public function store(SaveOpeningHourRequest $request): JsonResponse
    {
        return response()->json(['data' => OpeningHour::query()->create($request->validated())], 201);
    }

    public function update(SaveOpeningHourRequest $request, OpeningHour $openingHour): JsonResponse
    {
        $openingHour->update($request->validated());

        return response()->json(['data' => $openingHour->fresh()]);
    }

    public function destroy(OpeningHour $openingHour): JsonResponse
    {
        $openingHour->delete();

        return response()->json(['data' => null]);
    }
}
