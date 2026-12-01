<?php

namespace Database\Factories;

use App\Models\Publication;
use App\Models\PublicationArticle;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<PublicationArticle>
 */
class PublicationArticleFactory extends Factory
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
            'section' => fake()->randomElement(['research', 'case']),
            'title' => fake()->sentence(5),
            'category' => 'Endodontics',
            'page' => fake()->numberBetween(1, 3),
            'sort_order' => fake()->numberBetween(0, 10),
        ];
    }
}
