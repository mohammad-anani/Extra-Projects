@extends('layouts.app')

@section('title', 'Application #' . $application->id)

@section('content')

<div class="page-narrow">
<a class="back-link" href="javascript:history.back()">
  ← Back
</a>
  <div class="card">

    <h1>Application #{{ $application->id }}</h1>

    <p>
      Status:
      <span class="badge badge-{{ $application->status }}">
        {{ ucfirst($application->status) }}
      </span>
    </p>

    <p class="text-muted">
      Submitted:
      {{ $application->created_at?->format('Y-m-d H:i') }}
    </p>

    <h2 class="section-title">Student</h2>

    <dl class="detail-list">
      <dt>Name</dt>
      <dd>{{ $application->user->name }}</dd>

      <dt>Email</dt>
      <dd>{{ $application->user->email }}</dd>

      <dt>Phone</dt>
      <dd>{{ $application->user->phone ?? 'Not provided' }}</dd>

      <dt>Bio</dt>
      <dd>{{ $application->user->bio ?? 'Not provided' }}</dd>
    </dl>

    <h2 class="section-title">Internship</h2>

    <dl class="detail-list">
      <dt>Title</dt>
      <dd>{{ $application->internship->title }}</dd>

      <dt>Company</dt>
      <dd>{{ $application->internship->company }}</dd>

      <dt>Location</dt>
      <dd>{{ $application->internship->location }}</dd>

      <dt>Deadline</dt>
      <dd>{{ $application->internship->deadline?->format('Y-m-d') ?? '-' }}</dd>
    </dl>

    <h2 class="section-title">Motivation Letter</h2>

    <div class="text-block">{{ $application->motivation_letter }}</div>

    <h2 class="section-title">CV</h2>

    @if ($application->cv_path)
      <a
        class="cv-download"
        href="{{ route('applications.cv', $application) }}"
      >
        Download Student CV (PDF)
      </a>
    @else
      <p>No CV was uploaded.</p>
    @endif

    <h2 class="section-title">Review</h2>

    @if ($application->status === 'pending')

      @auth
        @if (auth()->user()->role === 'admin')

          <form
            method="POST"
            action="{{ route('applications.review', $application) }}"
            class="review-form"
          >
            @csrf
            @method('PATCH')

            <div class="radio-group">
              <label>
                <input
                  type="radio"
                  name="status"
                  value="accepted"
                  @checked(old('status') === 'accepted')
                >
                Accept
              </label>

              <label>
                <input
                  type="radio"
                  name="status"
                  value="rejected"
                  @checked(old('status') === 'rejected')
                >
                Reject
              </label>
            </div>

            @error('status')
              <div class="field-error">{{ $message }}</div>
            @enderror

            <div class="form-actions">
              <button type="submit" class="btn btn-primary">
                Submit Review
              </button>
            </div>
          </form>

        @else
          <p>Your application is awaiting review.</p>
        @endif
      @endauth

    @else

      <div class="info-box">
        <p>
          Reviewed by:
          {{ $application->reviewer?->name ?? 'Unknown' }}
        </p>

        <p>
          Reviewed on:
          {{ $application->reviewed_at?->format('Y-m-d H:i') ?? '-' }}
        </p>
      </div>

    @endif

  </div>

</div>

@endsection