<?php

use App\Http\Controllers\ApplicationController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ExternalJobController;
use App\Http\Controllers\InternshipController;
use Illuminate\Support\Facades\Route;

//Redirect root URL to home
Route::get('/', function () {
    return redirect()->route('internships.index');
})->name('home');


// Guests only
Route::middleware('guest')->group(function () {
    Route::get('/register', [AuthController::class, 'registerView'])
        ->name('register');

    Route::post('/register', [AuthController::class, 'register'])
        ->name('register.store');

    Route::get('/login', [AuthController::class, 'loginView'])
        ->name('login');

    Route::post('/login', [AuthController::class, 'login'])
        ->name('login.store');
});

// Authenticated users only
Route::middleware('auth')->group(function () {

    //Shared routes for both students and admins
    Route::post('/logout', [AuthController::class, 'logout'])
        ->name('logout');

    Route::get('/profile/edit', [
        AuthController::class,
        'updateProfileView',
    ])->name('profile.edit');

    Route::match(['put', 'patch'], '/profile', [
        AuthController::class,
        'updateProfile',
    ])->name('profile.update');


    Route::get('/applications/{application}', [
        ApplicationController::class,
        'show',
    ])->name('applications.show');

    // Student only.
    Route::middleware('student')->group(function () {

        Route::get('/my-applications', [
            ApplicationController::class,
            'studentApplications',
        ])->name('students.applications');

        Route::get('/internships/{internship}/apply', [
            ApplicationController::class,
            'create',
        ])->name('internships.apply');

        Route::post('/internships/{internship}/apply', [
            ApplicationController::class,
            'store',
        ])->name('applications.store');
    });

    // Admin only
    Route::middleware('admin')->group(function () {

        // Internship management.
        Route::resource('internships', InternshipController::class)
            ->except(['index', 'show'])
            ->names('internships');

        Route::patch('/internships/{internship}/status', [
            InternshipController::class,
            'updateStatus',
        ])->name('internships.updateStatus');

        // External job import.
        Route::post('/external-jobs/import', [
            ExternalJobController::class,
            'import',
        ])->name('external-jobs.import');

        // View applications received for an internship.
        Route::get('/internships/{internship}/applications', [
            ApplicationController::class,
            'internshipApplications',
        ])->name('internships.applications');

        // Accept or reject applications.
        Route::patch('/applications/{application}/review', [
            ApplicationController::class,
            'review',
        ])->name('applications.review');

        Route::get(
            '/applications/{application}/cv',
            [ApplicationController::class, 'downloadCv']
        )->name('applications.cv');
    });
});

// Guest+Auth: Internship and External Job routes
Route::resource('internships', InternshipController::class)
    ->only(['index', 'show'])
    ->names('internships');

Route::get('/external-jobs', [ExternalJobController::class, 'index'])
    ->name('external-jobs.index');

// Reference for the design theme
Route::view('/style-guide', 'theme.style-guide')
    ->name('style-guide');
