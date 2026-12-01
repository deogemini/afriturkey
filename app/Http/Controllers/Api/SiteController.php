<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\GallerySlide;
use App\Models\OpeningHour;
use App\Models\SiteSetting;
use Illuminate\Http\JsonResponse;

class SiteController extends Controller
{
    /**
     * Clinic-wide content: contact settings, opening hours and the hero gallery.
     */
    public function __invoke(): JsonResponse
    {
        return response()->json([
            'data' => [
                'settings' => SiteSetting::query()->pluck('value', 'key'),
                'opening_hours' => OpeningHour::query()->orderBy('sort_order')->get(['label', 'hours', 'is_closed']),
                'gallery' => GallerySlide::query()
                    ->where('is_active', true)
                    ->orderBy('sort_order')
                    ->get(['title', 'aria_label', 'dot_label', 'image', 'image_alt']),
            ],
        ]);
    }
}
