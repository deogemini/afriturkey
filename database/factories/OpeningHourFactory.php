<?php

namespace Database\Factories;

use App\Models\OpeningHour;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<OpeningHour>
 */
class OpeningHourFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'label' => fake()->dayOfWeek(),
            'hours' => '9:00 AM – 5:30 PM',
            'is_closed' => false,
            'sort_order' => fake()->numberBetween(0, 10),
        ];
    }
}
