<?php

use App\Http\Controllers\ApplicationController;
use App\Http\Controllers\PublicInternshipController;
use Illuminate\Support\Facades\Route;

// Public Web Service
Route::apiResource('internships', PublicInternshipController::class)
    ->only(['index', 'show'])
    ->names([
        'index' => 'public.internships.index',
        'show' => 'public.internships.show',
    ]);
