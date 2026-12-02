@extends('layouts.app')

@section('title', $code . ' Error')

@push('styles')
<style>
  .error-page {
    max-width: 650px;
    margin: 80px auto;
    padding: 30px;
    text-align: center;
  }

  .error-page h1 {
    margin: 0 0 15px;
    font-size: 54px;
    color: #125eaa;
  }

  .error-page p {
    margin-bottom: 25px;
    font-size: 18px;
  }

  .error-page a {
    display: inline-block;
    padding: 10px 18px;
    border-radius: 5px;
    background: #125eaa;
    color: white;
    text-decoration: none;
  }
</style>
@endpush

@section('content')
  <section class="error-page" role="alert">
    <h1>{{ $code }}</h1>
    <p>{{ $message }}</p>
    <a href="javascript:history.back()">Go Back</a>
  </section>
@endsection
