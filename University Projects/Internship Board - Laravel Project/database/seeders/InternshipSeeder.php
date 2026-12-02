<?php

namespace Database\Seeders;

use App\Models\Internship;
use Illuminate\Database\Seeder;

class InternshipSeeder extends Seeder
{

    public function run(): void
    {
        Internship::factory()->count(10)->create();
        Internship::factory()->closed()->count(3)->create();
    }
}
