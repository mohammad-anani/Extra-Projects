@extends('layouts.app')

@section('title', 'Login')

@section('content')

<div class="form-card">

  <h1>Login</h1>

  <form method="POST" action="{{ route('login.store') }}">
    @csrf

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

    <div class="form-actions login">
      <button type="submit" class="btn btn-primary ">Login</button>

      <a href="{{ route('register') }}">Create a student account</a>
    </div>
  </form>

</div>

@endsection
