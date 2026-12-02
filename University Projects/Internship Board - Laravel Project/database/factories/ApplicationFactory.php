<?php

namespace Database\Factories;

use App\Models\Application;
use App\Models\Internship;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;


class ApplicationFactory extends Factory
{

    public function definition(): array
    {
        return [
            'user_id' => User::factory()->student(),
            'internship_id' => Internship::factory(),
            'motivation_letter' => fake()->paragraphs(2, true),
            'status' => 'pending',
            'reviewed_by' => null,
            'reviewed_at' => null,
        ];
    }

    public function accepted(?User $admin = null): static
    {
        return $this->reviewed('accepted', $admin);
    }


    public function rejected(?User $admin = null): static
    {
        return $this->reviewed('rejected', $admin);
    }


    protected function reviewed(string $status, ?User $admin): static
    {
        return $this->state(fn(array $attributes) => [
            'status' => $status,
            'reviewed_by' => $admin?->id ?? User::factory()->admin(),
            'reviewed_at' => fake()->dateTimeBetween('-1 month', 'now'),
        ]);
    }
}
