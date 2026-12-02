@extends('layouts.app')

@section('title', 'External Jobs')

@section('content')

<div class="page">

  <h1>Remote Job Listings</h1>

  <form
    action="{{ route('external-jobs.index') }}"
    method="GET"
    class="card filter-bar"
  >
    <div class="form-group">
      <label class="form-label" for="keyword">Keyword</label>
      <input
        class="form-control"
        type="text"
        id="keyword"
        name="keyword"
        placeholder="Search by keyword (e.g. Laravel, React)"
        value="{{ $keyword }}"
      >
    </div>

    <div class="form-group">
      <label class="form-label" for="region">Region</label>
      <input
        class="form-control"
        type="text"
        id="region"
        name="region"
        placeholder="Search by region (e.g. Europe, Lebanon)"
        value="{{ $region }}"
      >
    </div>

    <button type="submit" class="btn btn-primary">Search Jobs</button>
  </form>

  @if (count($jobs) > 0)

    <p class="text-muted">{{ count($jobs) }} remote jobs found</p>

    @foreach ($jobs as $job)
      <div class="card">

        <h2 class="card-title">{{ $job['jobTitle'] ?? 'Untitled Position' }}</h2>

        <p class="text-muted">
          <strong>{{ $job['companyName'] ?? 'Unknown Company' }}</strong>
          |
          {{ $job['jobGeo'] ?? 'Remote' }}
          |
          {{ $job['jobType'][0] ?? 'Not specified' }}
        </p>

        <p>
          {{ \Illuminate\Support\Str::limit(strip_tags($job['jobDescription'] ?? ''), 300) }}
        </p>

        <div class="card-footer">

          <small class="text-muted">
            @if (!empty($job['pubDate']))
              Published: {{ \Carbon\Carbon::parse($job['pubDate'])->format('M d, Y') }}
            @endif
          </small>

          <div class="actions-row">
            @if (!empty($job['url']))
              <a
                href="{{ $job['url'] }}"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Original
              </a>
            @endif

            @if (auth()->user()?->role === 'admin')
              <form
                action="{{ route('external-jobs.import') }}"
                      class="inline-form"
                method="POST"
            
              >
                @csrf

                <input
                  type="hidden"
                  name="id"
                  value="{{ $job['id'] }}"
                >

                <button type="submit" 
                  class="btn btn-primary btn-md"
                >
                  Import Internship
                </button>
              </form>
            @endif
          </div>

        </div>

      </div>
    @endforeach

  @else

    <div class="card empty">
      <h3>No remote jobs found</h3>
      <p>Try changing your keyword or region.</p>
    </div>

  @endif

</div>

@endsection
