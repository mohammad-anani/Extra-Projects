@extends('layouts.app')

@section('title', 'Applications - ' . $internship->title)

@section('content')

<div class="page">

<a class="back-link" href="{{ route('internships.show', $internship) }}">
  ← Back to internship
</a>

  <h1>Applications for {{ $internship->title }}</h1>

  <p class="sub">
    {{ $internship->company }} · {{ $internship->location }}
    · Deadline: {{ $internship->deadline?->format('Y-m-d') ?? '-' }}
    · {{ $applications->count() }} application(s)
  </p>

  @if ($applications->isEmpty())

    <p class="card empty">No applications yet for this offer.</p>

  @else

    <div class="table-container">
      <table class="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Student</th>
            <th>Email</th>
            <th>Motivation Letter</th>
            <th>Status</th>
            <th>Applied On</th>
          </tr>
        </thead>

<tbody>
  @foreach ($applications as $application)
    <tr
      onclick="window.location='{{ route('applications.show', $application) }}'"
      style="cursor: pointer;"
    >
      <td data-label="#">
        <a href="{{ route('applications.show', $application) }}">
          {{ $application->id }}
        </a>
      </td>

      <td data-label="Student">{{ $application->user->name ?? '-' }}</td>
      <td data-label="Email">{{ $application->user->email ?? '-' }}</td>

      <td data-label="Motivation Letter">
        {{ \Illuminate\Support\Str::limit($application->motivation_letter, 120) }}
      </td>

      <td data-label="Status">
        <span class="badge {{ $application->status }}">
          {{ $application->status }}
        </span>
      </td>

      <td data-label="Applied On">
        {{ $application->created_at?->format('Y-m-d') }}
      </td>
    </tr>
  @endforeach
</tbody>
      </table>
    </div>

  @endif

</div>

@endsection