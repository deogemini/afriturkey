<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateAppointmentRequestRequest;
use App\Models\AppointmentRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class AppointmentRequestController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $filters = $request->validate([
            'status' => ['nullable', Rule::in(AppointmentRequest::STATUSES)],
            'search' => ['nullable', 'string', 'max:100'],
        ]);

        $page = AppointmentRequest::query()
            ->when($filters['status'] ?? null, fn ($q, string $status) => $q->where('status', $status))
            ->when($filters['search'] ?? null, fn ($q, string $term) => $q->where(fn ($w) => $w
                ->where('name', 'like', "%{$term}%")
                ->orWhere('email', 'like', "%{$term}%")
                ->orWhere('phone', 'like', "%{$term}%")))
            ->latest()
            ->paginate(20);

        return response()->json($page);
    }

    public function update(UpdateAppointmentRequestRequest $request, AppointmentRequest $appointmentRequest): JsonResponse
    {
        $data = $request->validated();

        if ($data['status'] !== 'new' && ! $appointmentRequest->contacted_at) {
            $data['contacted_at'] = now();
        }

        $appointmentRequest->update($data);

        return response()->json(['data' => $appointmentRequest->fresh()]);
    }

    public function destroy(AppointmentRequest $appointmentRequest): JsonResponse
    {
        $appointmentRequest->delete();

        return response()->json(['data' => null]);
    }
}
