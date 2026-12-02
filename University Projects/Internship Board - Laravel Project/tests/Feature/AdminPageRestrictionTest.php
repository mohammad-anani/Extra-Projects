<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminPageRestrictionTest extends TestCase
{
  use RefreshDatabase;

  public function test_admin_can_access_the_create_internship_page(): void
  {
    $admin = User::factory()->admin()->create();

    $this->actingAs($admin)
      ->get('/internships/create')
      ->assertOk()
      ->assertSee('Create Internship');
  }

  public function test_student_cannot_access_the_create_internship_page(): void
  {
    $student = User::factory()->student()->create();

    $this->actingAs($student)
      ->get('/internships/create')
      ->assertForbidden();
  }

  public function test_guest_cannot_access_the_create_internship_page(): void
  {
    $this->get('/internships/create')
      ->assertRedirect(route('login'));
  }
}
