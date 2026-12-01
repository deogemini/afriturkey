<?php

namespace Database\Factories;

use App\Models\Service;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Service>
 */
class ServiceFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'slug' => fake()->unique()->slug(2),
            'name' => fake()->words(2, true),
            'summary' => fake()->sentence(),
            'photo_description' => fake()->sentence(4),
            'image' => '/images/site/'.fake()->lexify('????????????').'.jpg',
            'image_alt' => fake()->sentence(),
            'preview_class' => null,
            'badge' => 'ACTUAL CLINIC PHOTO',
            'is_enlargeable' => false,
            'sort_order' => fake()->numberBetween(0, 10),
            'is_active' => true,
        ];
    }
}
