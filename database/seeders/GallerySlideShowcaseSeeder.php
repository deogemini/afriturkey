<?php

namespace Database\Seeders;

use App\Models\GallerySlide;
use Illuminate\Database\Seeder;

class GallerySlideShowcaseSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $teamTitle = 'Meet the AfriTurkiye Team';

        if (! GallerySlide::query()->where('title', $teamTitle)->exists()) {
            GallerySlide::query()->increment('sort_order');
        }

        GallerySlide::query()->updateOrCreate(['title' => $teamTitle], [
            'aria_label' => 'Meet the AfriTurkiye team',
            'dot_label' => 'Show AfriTurkiye team photograph',
            'image' => '/images/site/a59235d537a1.webp',
            'image_alt' => 'The AfriTurkiye dental team seated together inside the clinic.',
            'sort_order' => 0,
            'is_active' => true,
        ]);
    }
}
