<?php

namespace Database\Factories;

use App\Models\Publication;
use App\Models\PublicationChapter;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<PublicationChapter>
 */
class PublicationChapterFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'publication_id' => Publication::factory(),
            'page' => fake()->numberBetween(1, 3),
            'title' => fake()->words(3, true),
            'is_featured' => false,
            'sort_order' => fake()->numberBetween(0, 10),
        ];
    }
}
