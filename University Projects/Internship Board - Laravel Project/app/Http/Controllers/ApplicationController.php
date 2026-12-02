<?php

namespace App\Http\Controllers;

use App\Models\Application;
use App\Models\Internship;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use Symfony\Component\HttpFoundation\StreamedResponse;
use Throwable;

class ApplicationController extends Controller
{

    public function studentApplications(Request $request): View
    {
        $user = $request->user();

        $applications = $user->applications()
            ->with('internship:id,title,company,location,deadline,is_open')
            ->orderByDesc('created_at')
            ->get();

        return view('users.applications', [
            'user' => $user,
            'applications' => $applications,
        ]);
    }

    public function internshipApplications(Internship $internship): View
    {
        $applications = $internship->applications()
            ->with('user')
            ->orderBy('created_at')
            ->get();

        return view('internships.applications', [
            'internship' => $internship,
            'applications' => $applications,
        ]);
    }

    public function create(Request $request, Internship $internship): View
    {
        $user = $request->user();

        if (!$internship->isOpen()) {
            abort(410, 'This internship is no longer accepting applications.');
        }

        Gate::authorize('canApply', $internship);

        return view('applications.create', [
            'internship' => $internship,
            'user' => $user,
        ]);
    }

    public function store(
        Request $request,
        Internship $internship
    ): RedirectResponse {
        $user = $request->user();

        if (!$internship->isOpen()) {
            abort(410, 'This internship is no longer accepting applications.');
        }

        Gate::authorize('canApply', $internship);

        $validated = $request->validate([
            'motivation_letter' => ['required', 'string', 'max:5000'],
            'cv' => ['nullable', 'file', 'mimes:pdf,doc,docx', 'max:2048'],
        ], [
            'cv.mimes' => 'The CV must be a PDF or Word document.',
            'cv.max' => 'The CV may not be larger than 2 MB.',
        ]);

        $cvPath = $this->storeCv($request);

        try {
            Application::create([
                'user_id' => $user->id,
                'internship_id' => $internship->id,
                'motivation_letter' => $validated['motivation_letter'],
                'cv_path' => $cvPath,
                'status' => 'pending',
            ]);
        } catch (Throwable $e) {
            // Delete the uploaded CV if creating the application fails.
            if ($cvPath !== null) {
                Storage::disk('local')->delete($cvPath);
            }

            throw $e;
        }

        return redirect()
            ->route('students.applications')
            ->with('success', 'Application submitted successfully.');
    }

    public function show(Application $application): View
    {
        $application->load(['user', 'internship', 'reviewer']);

        Gate::authorize('canViewApplication', $application);

        return view('applications.show', compact('application'));
    }

    public function review(
        Request $request,
        Application $application
    ): RedirectResponse {

        $validated = $request->validate([
            'status' => ['required', Rule::in(['accepted', 'rejected'])],
        ], [
            'status.required' => 'Please choose accept or reject.',
            'status.in' => 'Please choose accept or reject.',
        ]);

        if ($application->status !== 'pending') {
            return redirect()
                ->route('applications.show', $application)
                ->withErrors([
                    'status' => 'This application has already been reviewed.',
                ]);
        }

        $application->update([
            'status' => $validated['status'],
            'reviewed_by' => $request->user()->id,
            'reviewed_at' => now(),
        ]);

        return redirect()
            ->route('applications.show', $application)
            ->with('success', $validated['status'] === 'accepted'
                ? 'Application accepted successfully.'
                : 'Application rejected successfully.');
    }

    public function downloadCv(Application $application): BinaryFileResponse|JsonResponse
    {
        $disk = Storage::disk('local');

        if ($application->cv_path === null || ! $disk->exists($application->cv_path)) {
            return response()->json([
                'message' => 'No CV was uploaded for this application.',
            ], 404);
        }

        $application->loadMissing('user');

        $extension = pathinfo($application->cv_path, PATHINFO_EXTENSION);
        $name = Str::slug($application->user->name ?: 'applicant') . '-cv.' . $extension;

        return response()->download(
            Storage::disk('local')->path($application->cv_path),
            $name
        );
    }


    private function storeCv(Request $request): ?string
    {
        $file = $request->file('cv');

        if ($file === null) {
            return null;
        }

        $extension = strtolower($file->getClientOriginalExtension());
        $filename = Str::uuid() . '.' . $extension;

        return Storage::disk('local')->putFileAs('cvs', $file, $filename);
    }
}
