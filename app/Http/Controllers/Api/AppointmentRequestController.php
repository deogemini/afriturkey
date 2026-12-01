<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreAppointmentRequestRequest;
use App\Models\AppointmentRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Str;

class AppointmentRequestController extends Controller
{
    public function store(StoreAppointmentRequestRequest $request): JsonResponse
    {
        $appointment = AppointmentRequest::query()->create([
            ...$request->validated(),
            'status' => 'new',
            'ip_address' => $request->ip(),
            'user_agent' => Str::limit((string) $request->userAgent(), 250, ''),
        ]);

        return response()->json([
            'message' => 'Thank you — your request has been received. Our reception team will contact you shortly.',
            'data' => ['id' => $appointment->id],
        ], 201);
    }
}
