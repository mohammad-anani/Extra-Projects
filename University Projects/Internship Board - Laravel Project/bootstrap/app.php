<?php

use App\Http\Middleware\EnsureUserIsAdmin;
use App\Http\Middleware\EnsureUserIsStudent;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response as SymfonyResponse;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__ . '/../routes/web.php',
        api: __DIR__ . '/../routes/api.php',
        commands: __DIR__ . '/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->redirectGuestsTo(
            fn() => route('login')
        );

        $middleware->redirectUsersTo(
            fn() => route('home')
        );

        $middleware->alias([
            'student' => EnsureUserIsStudent::class,
            'admin' => EnsureUserIsAdmin::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->render(function (HttpExceptionInterface $exception, Request $request) {
            if ($request->expectsJson()) {
                return null;
            }

            $code = $exception->getStatusCode();
            $message = trim($exception->getMessage());

            if ($message === '' || str_starts_with($message, 'No query results for model')) {
                $message = SymfonyResponse::$statusTexts[$code] ?? 'Something went wrong.';
            }

            return response()->view('errors.error', [
                'code' => $code,
                'message' => $message,
            ], $code, $exception->getHeaders());
        });
    })->create();
