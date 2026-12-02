
@extends('layouts.app')

@section('title', 'Edit Internship')

@section('content')

<div class="page-narrow">
<a class="back-link" href="{{ route('internships.show', $internship) }}">
  ← Back to internship
</a>

  <form
    class="form-card"
    method="POST"
    action="{{ route('internships.update', $internship) }}"
  >
    @csrf
    @method('PATCH')

    <h1>Edit Internship</h1>
    <p class="sub">All fields are required.</p>

    @if ($errors->any())
      <p class="alert alert-error" role="alert">
        Please correct the highlighted fields.
      </p>
    @endif

    <div class="form-group">
      <label class="form-label" for="title">Title</label>
      <input
        class="form-control"
        id="title"
        name="title"
        value="{{ old('title', $internship->title) }}"
        maxlength="255"
        required
        @error('title')
          aria-invalid="true"
          aria-describedby="title-error"
        @enderror
      >
      @error('title')
        <p class="field-error" id="title-error">{{ $message }}</p>
      @enderror
    </div>

    <div class="form-group">
      <label class="form-label" for="company">Company</label>
      <input
        class="form-control"
        id="company"
        name="company"
        value="{{ old('company', $internship->company) }}"
        maxlength="255"
        required
        @error('company')
          aria-invalid="true"
          aria-describedby="company-error"
        @enderror
      >
      @error('company')
        <p class="field-error" id="company-error">{{ $message }}</p>
      @enderror
    </div>

    <div class="form-group">
      <label class="form-label" for="location">Location</label>
      <input
        class="form-control"
        id="location"
        name="location"
        value="{{ old('location', $internship->location) }}"
        maxlength="255"
        required
        @error('location')
          aria-invalid="true"
          aria-describedby="location-error"
        @enderror
      >
      @error('location')
        <p class="field-error" id="location-error">{{ $message }}</p>
      @enderror
    </div>

    <div class="form-group">
      <label class="form-label" for="deadline">Application Deadline</label>
      <input
        class="form-control"
        type="date"
        id="deadline"
        name="deadline"
        value="{{ old('deadline', $internship->deadline?->format('Y-m-d')) }}"
        min="{{ today()->format('Y-m-d') }}"
        required
        @error('deadline')
          aria-invalid="true"
          aria-describedby="deadline-error"
        @enderror
      >
      @error('deadline')
        <p class="field-error" id="deadline-error">{{ $message }}</p>
      @enderror
    </div>

    <div class="form-group">
      <label class="form-label" for="description">Description</label>
      <textarea
        class="form-control"
        id="description"
        name="description"
        required
        @error('description')
          aria-invalid="true"
          aria-describedby="description-error"
        @enderror
      >{{ old('description', $internship->description) }}</textarea>
      @error('description')
        <p class="field-error" id="description-error">{{ $message }}</p>
      @enderror
    </div>

    <div class="form-actions edit-profile">
      <button type="submit" class="btn btn-primary">Save Changes</button>

      <a class="btn btn-secondary" href="{{ route('internships.show', $internship) }}">
        Cancel
      </a>
    </div>

  </form>

</div>

@endsection
