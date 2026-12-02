<?php

namespace Tests\Feature;

use App\Models\Internship;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PublicInternshipListTest extends TestCase
{
  use RefreshDatabase;

  public function test_guest_can_view_the_public_internship_list(): void
  {
    Internship::factory()->count(3)->create([
      'is_open' => true,
      'deadline' => today()->addWeek(),
    ]);

    $this->getJson('/api/internships')
      ->assertOk()
      ->assertJsonCount(3, 'data');
  }

  public function test_closed_internships_are_hidden(): void
  {
    Internship::factory()->count(2)->create([
      'is_open' => true,
      'deadline' => today()->addWeek(),
    ]);

    Internship::factory()->create([
      'is_open' => false,
      'deadline' => today()->addWeek(),
    ]);

    $this->getJson('/api/internships')
      ->assertOk()
      ->assertJsonCount(2, 'data');
  }

  public function test_expired_internships_are_hidden(): void
  {
    $visible = Internship::factory()->create([
      'is_open' => true,
      'deadline' => today()->addWeek(),
    ]);

    Internship::factory()->create([
      'is_open' => true,
      'deadline' => today()->subDay(),
    ]);

    $this->getJson('/api/internships')
      ->assertOk()
      ->assertJsonCount(1, 'data')
      ->assertJsonPath('data.0.id', $visible->id);
  }

  public function test_internships_with_a_deadline_today_are_visible(): void
  {
    Internship::factory()->create([
      'is_open' => true,
      'deadline' => today(),
    ]);

    $this->getJson('/api/internships')
      ->assertOk()
      ->assertJsonCount(1, 'data');
  }

  public function test_public_listing_supports_search_and_location_filtering(): void
  {
    $match = Internship::factory()->create([
      'title' => 'Laravel Developer',
      'location' => 'Beirut',
      'is_open' => true,
      'deadline' => today()->addWeek(),
    ]);

    Internship::factory()->create([
      'title' => 'Marketing Intern',
      'location' => 'Beirut',
      'is_open' => true,
      'deadline' => today()->addWeek(),
    ]);

    $this->getJson('/api/internships?search=Laravel&location=Beirut')
      ->assertOk()
      ->assertJsonCount(1, 'data')
      ->assertJsonPath('data.0.id', $match->id)
      ->assertJsonPath('total', 1);
  }
}
