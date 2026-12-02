<?php

namespace Database\Seeders;

use App\Models\Application;
use App\Models\Internship;
use App\Models\User;
use Illuminate\Database\Seeder;

class ApplicationSeeder extends Seeder
{
    private const TOTAL = 25;

    public function run(): void
    {
        $students = User::where('role', 'student')->get();
        $internships = Internship::all();
        $admins = User::where('role', 'admin')->get();

        $pairs = $students->crossJoin($internships)->shuffle()->take(self::TOTAL);

        foreach ($pairs as [$student, $internship]) {
            $factory = Application::factory()->state([
                'user_id' => $student->id,
                'internship_id' => $internship->id,
            ]);

            //Randomly decide whether to create a pending, accepted, or rejected application
            $roll = fake()->numberBetween(1, 100);

            if ($roll <= 50) {
                $factory->create();
            } elseif ($roll <= 75) {
                $factory->accepted($admins->random())->create();
            } else {
                $factory->rejected($admins->random())->create();
            }
        }
    }
}
