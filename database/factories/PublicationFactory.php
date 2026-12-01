<?php

namespace Database\Factories;

use App\Models\Publication;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Publication>
 */
class PublicationFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'slug' => fake()->unique()->slug(3),
            'title' => 'AfriTurkiye Clinical Magazine',
            'volume' => 1,
            'issue' => fake()->numberBetween(1, 4),
            'published_on' => fake()->date(),
            'page_count' => 3,
            'cover_image' => '/images/magazine/page-001.webp',
            'pages_directory' => 'images/magazine',
            'is_published' => true,
        ];
    }
}
