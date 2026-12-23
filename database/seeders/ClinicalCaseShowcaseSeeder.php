<?php

namespace Database\Seeders;

use App\Models\ClinicalCase;
use Illuminate\Database\Seeder;

class ClinicalCaseShowcaseSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $cases = [
            [
                'slug' => 'traumatized-tooth-11',
                'title' => 'A Traumatized Front Tooth, Preserved and Restored',
                'category' => 'ENDODONTICS + AESTHETIC PROSTHODONTICS · CASE 08',
                'label' => 'REAL PATIENT JOURNEY',
                'summary' => 'Non-vital tooth 11 with an open apex and periapical finding — treated with root canal therapy and a customized layered-zirconia crown.',
                'image' => '/images/site/5e408aaaaa13.webp',
                'image_alt' => 'Traumatized, discolored tooth 11 before treatment',
                'secondary_image' => '/images/site/4396487650dc.webp',
                'secondary_image_alt' => 'Natural-looking layered-zirconia restoration at delivery',
                'secondary_image_label' => 'AT DELIVERY',
                'layout' => 'paired-photo',
                'section' => 'more',
                'url' => '/cases/endodontic',
                'cta_label' => 'Explore the documented journey',
                'has_full_journey' => true,
                'sort_order' => 7,
                'is_published' => true,
            ],
            [
                'slug' => 'clear-aligner-therapy',
                'title' => 'A Straighter Smile with Clear Aligner Therapy',
                'category' => 'ORTHODONTICS + CLEAR ALIGNERS · CASE 09',
                'label' => 'REAL PATIENT JOURNEY',
                'summary' => 'Dr. Alaa documents anterior dental crowding and the visible changes achieved during clear aligner treatment, with photographs from all three stages.',
                'image' => '/images/site/338e70cdf24e.webp',
                'image_alt' => 'Before clear aligner treatment: lower anterior crowding',
                'secondary_image' => '/images/site/2675b7e82940.webp',
                'secondary_image_alt' => 'After clear aligner treatment: improved anterior alignment',
                'secondary_image_label' => 'AFTER',
                'layout' => 'paired-photo',
                'section' => 'more',
                'url' => '/services/orthodontics',
                'cta_label' => 'Explore the complete clinical journey',
                'has_full_journey' => true,
                'sort_order' => 8,
                'is_published' => true,
            ],
        ];

        foreach ($cases as $case) {
            ClinicalCase::query()->updateOrCreate(['slug' => $case['slug']], $case);
        }
    }
}
