<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{

    public function run(): void
    {
        User::factory()->admin()->create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
        ]);

        User::factory()->admin()->create();

        User::factory()->student()->create([
            'name' => 'Test Student',
            'email' => 'student@example.com',
        ]);

        User::factory()->student()->count(11)->create();
    }
}
