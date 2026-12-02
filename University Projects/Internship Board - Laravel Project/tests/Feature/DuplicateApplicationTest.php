<?php

namespace Tests\Feature;

use App\Models\Application;
use App\Models\Internship;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DuplicateApplicationTest extends TestCase
{
  use RefreshDatabase;

  public function test_student_can_apply_to_an_internship(): void
  {
    $student = User::factory()->student()->create();
    $internship = Internship::factory()->create();

    $this->actingAs($student)
      ->post(route('applications.store', $internship), [
        'motivation_letter' => 'I would love to join your team.',
      ])
      ->assertRedirect(route('students.applications'));

    $this->assertDatabaseHas('applications', [
      'user_id' => $student->id,
      'internship_id' => $internship->id,
    ]);
  }

  public function test_student_cannot_apply_twice_to_the_same_internship(): void
  {
    $student = User::factory()->student()->create();
    $internship = Internship::factory()->create();

    $payload = [
      'motivation_letter' => 'I would love to join your team.',
    ];

    $this->actingAs($student)
      ->post(route('applications.store', $internship), $payload)
      ->assertRedirect(route('students.applications'));

    $this->actingAs($student)
      ->post(route('applications.store', $internship), $payload)
      ->assertForbidden();

    $this->assertSame(
      1,
      Application::where('user_id', $student->id)
        ->where('internship_id', $internship->id)
        ->count()
    );
  }
}
