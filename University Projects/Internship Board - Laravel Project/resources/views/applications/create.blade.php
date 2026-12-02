@extends('layouts.app')

@section('title', 'Apply - ' . $internship->title)

@section('content')

<div class="form-card">

  <h1>Apply to {{ $internship->title }}</h1>

  <p class="sub">
    {{ $internship->company }} · {{ $internship->location }}
    · Deadline: {{ $internship->deadline?->format('Y-m-d') ?? '-' }}
  </p>

  @error('internship')
    <div class="alert alert-error">{{ $message }}</div>
  @enderror

  <div class="student-info">
    Applying as <strong>{{ $user->name }}</strong>
    ({{ $user->email }})
  </div>

  <form
    method="POST"
    action="{{ route('applications.store', $internship) }}"
    enctype="multipart/form-data"
  >
    @csrf

    <div class="form-group">
      <label class="form-label" for="motivation_letter">
        Motivation Letter
      </label>

      <textarea
        class="form-control @error('motivation_letter') is-invalid @enderror"
        name="motivation_letter"
        id="motivation_letter"
        maxlength="5000"
        required
    
        @error('motivation_letter')
          aria-invalid="true"
          aria-describedby="motivation-error"
        @enderror
      >{{ old('motivation_letter') }}</textarea>

      <div class="hint">Maximum 5000 characters.</div>

      @error('motivation_letter')
        <div class="field-error" id="motivation-error">
          {{ $message }}
        </div>
      @enderror
    </div>

    <div class="form-group">
      <label class="form-label" for="cv">CV (PDF only)</label>

      <input
        class="form-control @error('cv') is-invalid @enderror"
        type="file"
        name="cv"
        id="cv"
        accept=".pdf,application/pdf"

        @error('cv')
          aria-invalid="true"
          aria-describedby="cv-error"
        @enderror
      >

      <div class="hint">
        Upload your CV as a PDF. Maximum size: 2 MB.
      </div>

      @error('cv')
        <div class="field-error" id="cv-error">
          {{ $message }}
        </div>
      @enderror
    </div>

    <div class="form-actions">
      <button type="submit" class="btn btn-primary" >
        Submit Application
      </button>
    </div>

  </form>

</div>

@endsection