<?php

namespace Database\Factories;

use App\Models\Internship;
use Illuminate\Database\Eloquent\Factories\Factory;


class InternshipFactory extends Factory
{

    public function definition(): array
    {
        $titles = [
            'Backend Developer Intern',
            'Frontend Developer Intern',
            'Full Stack Developer Intern',
            'Mobile App Developer Intern',
            'Data Analyst Intern',
            'QA Testing Intern',
            'DevOps Intern',
            'UI/UX Design Intern',
            'Cybersecurity Intern',
            'IT Support Intern',
            'Machine Learning Intern',
            'Database Administrator Intern',
        ];

        $locations = ['Beirut', 'Jounieh', 'Byblos', 'Tripoli', 'Saida', 'Zahle', 'Remote', 'Hybrid (Beirut)'];

        return [
            'title' => fake()->randomElement($titles),
            'company' => fake()->company(),
            'description' => fake()->paragraphs(3, true),
            'location' => fake()->randomElement($locations),
            'deadline' => fake()->dateTimeBetween('+1 week', '+3 months'),
            'is_open' => true,
        ];
    }

    public function closed(): static
    {
        return $this->state(fn(array $attributes) => [
            'deadline' => fake()->dateTimeBetween('-2 months', '-1 day'),
            'is_open' => false,
        ]);
    }
}
