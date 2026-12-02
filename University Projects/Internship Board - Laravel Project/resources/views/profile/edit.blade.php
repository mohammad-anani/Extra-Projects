@extends('layouts.app')

@section('title', 'Edit Profile')

@section('content')

<div class="form-card">

  <h1>Edit Profile</h1>

  <form method="POST" action="{{ route('profile.update') }}">
    @csrf
    @method('PUT')

    <div class="form-group">
      <label class="form-label" for="name">Name</label>
      <input
        class="form-control @error('name') is-invalid @enderror"
        id="name"
        name="name"
        type="text"
        value="{{ old('name', $user->name) }}"
        maxlength="255"
        required
      >
      @error('name')
        <p class="field-error">{{ $message }}</p>
      @enderror
    </div>

    <div class="form-group">
      <label class="form-label" for="email">Email</label>
      <input
        class="form-control @error('email') is-invalid @enderror"
        id="email"
        name="email"
        type="email"
        value="{{ old('email', $user->email) }}"
        maxlength="255"
        required
      >
      @error('email')
        <p class="field-error">{{ $message }}</p>
      @enderror
    </div>

    <div class="form-group">
      <label class="form-label" for="phone">Phone</label>
      <input
        class="form-control @error('phone') is-invalid @enderror"
        id="phone"
        name="phone"
        type="text"
        value="{{ old('phone', $user->phone) }}"
        maxlength="30"
      >
      @error('phone')
        <p class="field-error">{{ $message }}</p>
      @enderror
    </div>

    <div class="form-group">
      <label class="form-label" for="bio">Bio</label>
      <textarea
        class="form-control @error('bio') is-invalid @enderror"
        id="bio"
        name="bio"
        maxlength="1000"
      >{{ old('bio', $user->bio) }}</textarea>
      @error('bio')
        <p class="field-error">{{ $message }}</p>
      @enderror
    </div>

    <div class="form-actions edit-profile">
      <button type="submit" class="btn btn-primary">Save Profile</button>
    </div>

  </form>
</div>

@endsection