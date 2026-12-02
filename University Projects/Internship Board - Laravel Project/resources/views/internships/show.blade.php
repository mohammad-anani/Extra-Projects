
@extends('layouts.app')

@section('title', $internship->title)

@section('content')

<div class="page">

  <a class="back-link" href="{{ route('internships.index') }}">
    ← Back to internships
  </a>

  <article class="card" aria-labelledby="internship-title">

    <div class="actions-row">

      @if (auth()->user()?->role === 'admin')

        <a class="btn btn-secondary" href="{{ route('internships.edit', $internship) }}">
          Edit Internship
        </a>

        <a class="btn btn-secondary" href="{{ route('internships.applications', $internship) }}">
          View Applications ({{ $internship->applications_count }})
        </a>

        <form
          class="inline-form edit-profile"
          action="{{ route('internships.updateStatus', $internship) }}"
          method="POST"
        >
          @csrf
          @method('PATCH')

          <input
            type="hidden"
            name="is_open"
            value="{{ $internship->is_open ? 0 : 1 }}"
          >

          <button type="submit" class="btn btn-secondary">
            {{ $internship->is_open ? 'Close Internship' : 'Reopen Internship' }}
          </button>
        </form>

        <form
          class="inline-form"
          action="{{ route('internships.destroy', $internship) }}"
          method="POST"
          onsubmit="return confirm('Are you sure you want to delete this internship?');"
        >
          @csrf
          @method('DELETE')

          <button type="submit" class="btn btn-danger">
            Delete Internship
          </button>
        </form>

      @elseif (auth()->user()?->role === 'student' && $internship->is_open)

        @if ($application)
          <span>Already Applied</span>

          <a class="btn btn-secondary" href="{{ route('applications.show', $application) }}">
            View My Application
          </a>
        @else
          @can('canApply', $internship)
            <a class="btn btn-primary" href="{{ route('internships.apply', $internship) }}">
              Apply
            </a>
          @else
            <span>You cannot apply to this internship.</span>
          @endcan
        @endif

      @elseif (auth()->guest() && $internship->is_open)

        <a class="btn btn-primary" href="{{ route('login') }}">
          Login to Apply
        </a>

      @endif

    </div>

    <span class="badge {{ $internship->is_open ? 'badge-open' : 'badge-closed' }}">
      {{ $internship->is_open ? 'Open' : 'Closed' }}
    </span>

    <h1 id="internship-title">{{ $internship->title }}</h1>

    <p class="sub">{{ $internship->company }}</p>

    <dl class="detail-grid">
      <div>
        <dt>Location</dt>
        <dd>{{ $internship->location ?: 'Not specified' }}</dd>
      </div>

      <div>
        <dt>Application Deadline</dt>
        <dd>
          @if ($internship->deadline)
            <time datetime="{{ $internship->deadline->format('Y-m-d') }}">
              {{ $internship->deadline->format('d M Y') }}
            </time>
          @else
            Not specified
          @endif
        </dd>
      </div>
    </dl>

    <section aria-labelledby="description-heading">
      <h2 class="section-title" id="description-heading">About This Internship</h2>

      <p class="text-block">{{ $internship->description ?: 'No description provided.' }}</p>
    </section>

  </article>

</div>

@endsection
