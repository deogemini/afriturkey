<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AppointmentRequest;
use App\Models\ClinicalCase;
use App\Models\Service;
use App\Models\TeamMember;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function __invoke(): JsonResponse
    {
        $byStatus = AppointmentRequest::query()
            ->selectRaw('status, count(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        return response()->json([
            'data' => [
                'appointments' => collect(AppointmentRequest::STATUSES)->mapWithKeys(fn (string $s): array => [$s => (int) ($byStatus[$s] ?? 0)]),
                'appointments_this_week' => AppointmentRequest::query()->where('created_at', '>=', now()->startOfWeek())->count(),
                'services' => Service::query()->where('is_active', true)->count(),
                'team_members' => TeamMember::query()->where('is_active', true)->count(),
                'cases' => ClinicalCase::query()->where('is_published', true)->count(),
                'recent' => AppointmentRequest::query()->latest()->limit(6)->get(['id', 'name', 'phone', 'email', 'status', 'created_at']),
            ],
        ]);
    }
}
