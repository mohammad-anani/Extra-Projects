@extends('layouts.app')

@section('title', 'My Applications - ' . $user->name)

@section('content')

<div class="page">

  <h1>{{ $user->name }}'s Applications</h1>

  <p class="sub">
    {{ $user->email }} · {{ $applications->count() }} application(s)
  </p>

  @if ($applications->isEmpty())
    <p class="card empty">
      You haven't applied to any internship yet.
    </p>
  @else
    <div class="table-container">
      <table class="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Internship</th>
            <th>Company</th>
            <th>Location</th>
            <th>Deadline</th>
            <th>Status</th>
            <th>Applied on</th>
          </tr>
        </thead>

        <tbody>
          @foreach ($applications as $application)
     <tr
  onclick="window.location='{{ route('applications.show', $application) }}'"
  style="cursor: pointer;"
>
              <td data-label="#">{{ $application->id }}</td>

              <td data-label="Internship">
                {{ $application->internship->title ?? '-' }}

                @if ($application->internship && ! $application->internship->is_open)
                  <div><span class="badge badge-closed">Closed</span></div>
                @endif
              </td>

              <td data-label="Company">{{ $application->internship->company ?? '-' }}</td>

              <td data-label="Location">{{ $application->internship->location ?? '-' }}</td>

              <td data-label="Deadline">
                {{ $application->internship?->deadline?->format('Y-m-d') ?? '-' }}
              </td>

              <td data-label="Status">
                <span class="badge {{ $application->status }}">
                  {{ $application->status }}
                </span>
              </td>

              <td data-label="Applied on">
                {{ $application->created_at?->format('Y-m-d') ?? '-' }}
              </td>
            </tr>
          @endforeach
        </tbody>
      </table>
    </div>
  @endif

</div>

@endsection
