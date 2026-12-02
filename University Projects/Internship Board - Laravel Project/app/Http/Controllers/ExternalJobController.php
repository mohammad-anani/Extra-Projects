<?php

namespace App\Http\Controllers;

use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class ExternalJobController extends Controller
{
    public function index(Request $request)
    {
        $validated = $request->validate([
            'keyword' => ['nullable', 'string', 'max:100'],
            'region' => ['nullable', 'string', 'max:100'],
        ]);

        try {
            $response = Http::timeout(10)->get(
                'https://jobicy.com/api/v2/remote-jobs?' .
                    http_build_query([
                        'tag' => $validated['keyword'] ?? null,
                        'geo' => $validated['region'] ?? null,
                    ])
            );

            if (!$response->successful()) {
                return back()
                    ->withInput()
                    ->with('error', 'Unable to retrieve remote jobs.');
            }

            $jobs = $response->json();

            return view('external-jobs.index', [
                'jobs' => $jobs['jobs'] ?? [],
                'keyword' => $request->keyword,
                'region' => $request->region,
            ]);
        } catch (ConnectionException $e) {
            return back()
                ->withInput()
                ->with('error', 'The request timed out. Jobicy is taking too long to respond. Please try again.');
        }
    }

    public function import(Request $request)
    {
        $validated = $request->validate([
            'id' => 'required|string',
        ]);

        try {
            $response = Http::timeout(10)->get(
                'https://jobicy.com/api/v2/remote-jobs',
                ['count' => 50]
            );

            if (!$response->successful()) {
                return back()->with('error', 'Unable to retrieve remote jobs.');
            }

            $jobs = $response->json()['jobs'] ?? [];

            $job = collect($jobs)->firstWhere('id', $validated['id']);

            if (!$job) {
                return back()->with('error', 'Remote job not found.');
            }

            return redirect()
                ->route('internships.create', [
                    'title' => $job['jobTitle'],
                    'company' => $job['companyName'],
                    'description' => strip_tags($job['jobDescription']),
                    'location' => $job['jobGeo'],
                    'deadline' => now()->addMonth()->toDateString(),
                ]);
        } catch (ConnectionException $e) {
            return back()->with(
                'error',
                'The external job service is currently unavailable.'
            );
        }
    }
}
