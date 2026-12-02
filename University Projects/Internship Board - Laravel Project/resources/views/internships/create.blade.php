
@extends('layouts.app')

@section('title', 'Create Internship')

@section('content')

<div class="form-card">

  <h1>Create Internship</h1>

  <form method="POST" action="{{ route('internships.store') }}">
    @csrf

    <div class="form-group">
      <label class="form-label" for="title">Title</label>
      <input
        class="form-control @error('title') is-invalid @enderror"
        type="text"
        id="title"
        name="title"
        value="{{ old('title', request('title')) }}"
      >
      @error('title')
        <div class="field-error">{{ $message }}</div>
      @enderror
    </div>

    <div class="form-group">
      <label class="form-label" for="company">Company</label>
      <input
        class="form-control @error('company') is-invalid @enderror"
        type="text"
        id="company"
        name="company"
        value="{{ old('company', request('company')) }}"
      >
      @error('company')
        <div class="field-error">{{ $message }}</div>
      @enderror
    </div>

    <div class="form-group">
      <label class="form-label" for="location">Location</label>
      <input
        class="form-control @error('location') is-invalid @enderror"
        type="text"
        id="location"
        name="location"
        value="{{ old('location', request('location')) }}"
      >
      @error('location')
        <div class="field-error">{{ $message }}</div>
      @enderror
    </div>

    <div class="form-group">
      <label class="form-label" for="deadline">Deadline</label>
      <input
        class="form-control @error('deadline') is-invalid @enderror"
        type="date"
        id="deadline"
        name="deadline"
        value="{{ old('deadline', request('deadline')) }}"
      >
      @error('deadline')
        <div class="field-error">{{ $message }}</div>
      @enderror
    </div>

    <div class="form-group">
      <label class="form-label" for="description">Description</label>
      <textarea
        class="form-control @error('description') is-invalid @enderror"
        id="description"
        name="description"
      >{{ old('description', request('description')) }}</textarea>
      @error('description')
        <div class="field-error">{{ $message }}</div>
      @enderror
    </div>

    <div class="form-actions create-internship">
      <button type="submit" class="btn btn-primary">Create Internship</button>
    </div>

  </form>

</div>

@endsection
