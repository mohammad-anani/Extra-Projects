<?php

namespace App\Policies;

use App\Models\Application;
use App\Models\Internship;
use Illuminate\Auth\Access\Response;
use App\Models\User;

class ApplicationPolicy
{


    public function canViewApplication(User $user, Application $application): Response
    {
        return $user->role === 'admin' || $user->id === $application->user_id
            ? Response::allow()
            : Response::deny('You are not authorized to view this application.');
    }

    public function canApply(User $user, Internship $internship): bool
    {
        return !Application::where('user_id', $user->id)
            ->where('internship_id', $internship->id)
            ->exists();
    }
}
