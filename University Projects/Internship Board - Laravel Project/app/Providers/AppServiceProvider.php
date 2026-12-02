<?php

namespace App\Providers;

use App\Models\Application;
use App\Models\Internship;
use App\Policies\ApplicationPolicy;
use App\Policies\ApplyPolicy;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Gate::policy(Internship::class, ApplicationPolicy::class);
        Gate::policy(Application::class, ApplicationPolicy::class);
    }
}
