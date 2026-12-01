<?php

namespace Database\Factories;

use App\Models\GallerySlide;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<GallerySlide>
 */
class GallerySlideFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->words(3, true),
            'aria_label' => fake()->sentence(4),
            'dot_label' => fake()->sentence(3),
            'image' => '/images/site/'.fake()->lexify('????????????').'.jpg',
            'image_alt' => fake()->sentence(),
            'sort_order' => fake()->numberBetween(0, 10),
            'is_active' => true,
        ];
    }
}
