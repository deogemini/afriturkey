<?php

namespace Database\Factories;

use App\Models\ClinicalCase;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ClinicalCase>
 */
class ClinicalCaseFactory extends Factory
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
            'title' => fake()->sentence(4),
            'category' => 'IMPLANT DENTISTRY',
            'summary' => fake()->sentence(),
            'layout' => 'brief',
            'section' => 'more',
            'has_full_journey' => false,
            'sort_order' => fake()->numberBetween(0, 10),
            'is_published' => true,
        ];
    }
}
