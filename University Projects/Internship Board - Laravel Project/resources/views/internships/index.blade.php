
@extends('layouts.app')

@section('title', 'Internships')

@section('content')

<div class="page">

  <header class="page-header">
    <div>
      <h1>Internships</h1>

      <p class="sub">Explore open internship opportunities.</p>
    </div>
@auth
  
@if (auth()->user()->role === 'admin')
<a
class="btn btn-primary"
href="{{ route('internships.create') }}"
>
Create Internship
</a>
@endif
@endauth
  </header>

  @if ($errors->any())
    <div class="alert alert-error" role="alert">
      <ul>
        @foreach ($errors->all() as $error)
          <li>{{ $error }}</li>
        @endforeach
      </ul>
    </div>
  @endif

  <form
    method="GET"
    action="{{ route('internships.index') }}"
    class="card filter-bar"
  >
    <div class="form-group">
      <label class="form-label" for="search">Title or Company</label>
      <input
        class="form-control"
        id="search"
        name="search"
        value="{{ $search }}"
        placeholder="Search internships"
        maxlength="255"
      >
    </div>

    <div class="form-group">
      <label class="form-label" for="location">Location</label>
      <input
        class="form-control"
        id="location"
        name="location"
        value="{{ $location }}"
        placeholder="Example: Beirut"
        maxlength="255"
      >
    </div>

    <button type="submit" class="btn btn-primary">Search</button>

    <a href="{{ route('internships.index') }}" class="btn  btn-secondary">Clear filters</a>
  </form>

  <p class="text-muted">
    {{ $internships->total() }}
    {{ $internships->total() === 1 ? 'internship' : 'internships' }} found
  </p>

  @if ($internships->isEmpty())

    <div class="card empty">
      <h2>No internships found</h2>
      <p>Try another search or clear your filters.</p>
    </div>

  @else

    <section class="card-grid" aria-label="Internship listings">

      @foreach ($internships as $internship)
        <article class="card">

          <div style="align-self: end">
            <span class="badge badge-open">Open</span>
          </div>

          <h2 class="card-title">{{ $internship->title }}</h2>

          <p class="text-muted">{{ $internship->company }}</p>

          <div>
            <p>
              <strong>Location:</strong>
              {{ $internship->location ?: 'Not specified' }}
            </p>

            <p>
              <strong>Deadline:</strong>
              @if ($internship->deadline)
                <time datetime="{{ $internship->deadline->format('Y-m-d') }}">
                  {{ $internship->deadline->format('d M Y') }}
                </time>
              @else
                Not specified
              @endif
            </p>
            @auth
@if(auth()->user()?->role === 'admin')
                        <p>
              <strong>Applications:</strong>
              {{ $internship->applications_count }}
            </p>
            @endif
            @endauth
          </div>

          <div class="card-actions">
            <a
              class="btn btn-primary"
              href="{{ route('internships.show', $internship) }}"
              aria-label="View details for {{ $internship->title }}"
            >
              View Details
            </a>
          </div>

        </article>
      @endforeach

    </section>

  @endif

  @if ($internships->hasPages())
    <nav class="pagination" aria-label="Pagination">

      <div>
        @if ($internships->previousPageUrl())
          <a href="{{ $internships->previousPageUrl() }}" rel="prev"  class="btn btn-secondary">
            Back
          </a>
        @endif
      </div>

      <span>
        Page {{ $internships->currentPage() }}
        of {{ $internships->lastPage() }}
      </span>

      <div>
        @if ($internships->nextPageUrl())
          <a href="{{ $internships->nextPageUrl() }}" rel="next" class="btn btn-secondary">
            Next
          </a>
        @endif
      </div>

    </nav>
  @endif

</div>

@endsection
