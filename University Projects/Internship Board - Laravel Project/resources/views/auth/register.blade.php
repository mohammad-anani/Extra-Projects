@extends('layouts.app')

@section('title', 'Student registration')

@section('content')

<div class="form-card">

  <h1>Student registration</h1>

  <form method="POST" action="{{ route('register.store') }}">
    @csrf

    <div class="form-group">
      <label class="form-label" for="name">Name</label>
      <input
        class="form-control @error('name') is-invalid @enderror"
        id="name"
        name="name"
        type="text"
        value="{{ old('name') }}"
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
        value="{{ old('email') }}"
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
        value="{{ old('phone') }}"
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
      >{{ old('bio') }}</textarea>
      @error('bio')
        <p class="field-error">{{ $message }}</p>
      @enderror
    </div>

    <div class="form-group">
      <label class="form-label" for="password">Password</label>
      <input
        class="form-control @error('password') is-invalid @enderror"
        id="password"
        name="password"
        type="password"
      >
      @error('password')
        <p class="field-error">{{ $message }}</p>
      @enderror
    </div>

    <div class="form-group">
      <label class="form-label" for="password_confirmation">Confirm password</label>
      <input
        class="form-control"
        id="password_confirmation"
        name="password_confirmation"
        type="password"
      >
    </div>

    <div class="form-actions login">
      <button type="submit" class="btn btn-primary">Register</button>

      <a href="{{ route('login') }}">Already have an account? Login</a>
    </div>
  </form>

</div>

@endsection
