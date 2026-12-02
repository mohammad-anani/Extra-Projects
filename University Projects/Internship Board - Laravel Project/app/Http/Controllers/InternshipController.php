<?php

namespace App\Http\Controllers;

use App\Models\Internship;
use Illuminate\Http\Request;
use Illuminate\View\View;

class InternshipController extends Controller
{
    public function index(Request $request): View
    {
        $validated = $request->validate([
            'search' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:255',
        ]);

        $query = Internship::query();

        if (!$request->user() || $request->user()->role !== 'admin') {
            $query->openOnly();
        }

        $internships = $query
            ->withCount('applications')
            ->filter($validated)
            ->orderByDesc('id')
            ->paginate(6)
            ->withQueryString();

        return view('internships.index', [
            'internships' => $internships,
            'search' => trim($validated['search'] ?? ''),
            'location' => trim($validated['location'] ?? ''),
        ]);
    }

    public function show(Request $request, Internship $internship): View
    {
        abort_unless(
            $request->user()?->role === 'admin' || $internship->isOpen(),
            410,
            'This internship is no longer available.'
        );
        $internship->loadCount('applications');

        $application = $request->user()
            ? $internship->applications()
            ->where('user_id', $request->user()->id)
            ->first()
            : null;

        return view('internships.show', [
            'internship' => $internship,
            'application' => $application,
        ]);
    }

    public function create(): View
    {
        return view('internships.create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'company' => 'required|string|max:255',
            'description' => 'required|string',
            'location' => 'required|string|max:255',
            'deadline' => 'required|date_format:Y-m-d|after_or_equal:today',
        ]);

        $validated['is_open'] = true;

        $internship = Internship::create($validated);

        return redirect()
            ->route('internships.show', $internship->id)
            ->with('success', 'Internship created successfully.');
    }

    public function edit(Internship $internship): View
    {
        return view('internships.edit', compact('internship'));
    }

    public function update(Request $request, Internship $internship)
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'company' => 'sometimes|required|string|max:255',
            'description' => 'sometimes|required|string',
            'location' => 'sometimes|required|string|max:255',
            'deadline' => 'sometimes|required|date_format:Y-m-d|after_or_equal:today',
        ]);

        $internship->update($validated);

        return redirect()
            ->route('internships.show', $internship)
            ->with('success', 'Internship updated successfully.');
    }

    public function destroy(Internship $internship)
    {
        $internship->delete();

        return redirect()
            ->route('internships.index')
            ->with('success', 'Internship deleted successfully.');
    }

    public function updateStatus(Request $request, Internship $internship)
    {
        $validated = $request->validate([
            'is_open' => 'required|boolean',
        ]);

        $internship->update($validated);

        return redirect()
            ->route('internships.show', $internship)
            ->with(
                'success',
                $validated['is_open']
                    ? 'Internship opened successfully.'
                    : 'Internship closed successfully.'
            );
    }
}
