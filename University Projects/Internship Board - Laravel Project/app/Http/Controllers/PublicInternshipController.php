<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Traits\ApiResponses;
use App\Models\Internship;
use Illuminate\Http\Request;

class PublicInternshipController extends Controller
{
    use ApiResponses;

    public function index(Request $request)
    {
        $validated = $request->validate([
            'search' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:255',
        ]);

        $internships = Internship::query()
            ->openOnly()
            ->filter($validated)
            ->orderBy('deadline')
            ->paginate(6)
            ->withQueryString();

        return $this->paginatedResponse($internships);
    }

    public function show(Internship $internship)
    {
        if (!$internship->isOpen()) {
            return $this->errorResponse("Internship is not open or has expired.", 410);
        }

        $internship->loadCount('applications');

        return $this->dataResponse($internship);
    }
}
