<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserIsStudent
{
    public function handle(Request $request, Closure $next): Response
    {
        abort_unless(
            $request->user()?->role === 'student',
            403,
            'Only students can access this page.'
        );

        return $next($request);
    }
}