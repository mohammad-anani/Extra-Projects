@extends('layouts.app')

@section('title', 'Style Guide')

@push('styles')
<style>
  .swatches {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: var(--space-3);
  }

  .swatch {
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    overflow: hidden;
    background: var(--color-surface);
    font-size: var(--font-size-sm);
  }

  .swatch-color {
    height: 56px;
  }

  .swatch-name {
    padding: var(--space-2);
  }

  .swatch-name code {
    color: var(--color-text-muted);
  }

  .guide-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-3);
  }
</style>
@endpush

@section('content')
<div class="page">

  <div class="page-header">
    <div>
      <h1>Style Guide</h1>
      <p class="text-muted">The shared design theme. Use these classes on every page so the app looks the same everywhere.</p>
    </div>
  </div>

  {{-- Colors --}}
  <section class="card">
    <h2 class="card-title">Colors</h2>
    @php
      $colors = [
        'primary' => '--color-primary',
        'primary hover' => '--color-primary-hover',
        'primary light' => '--color-primary-light',
        'text' => '--color-text',
        'text muted' => '--color-text-muted',
        'background' => '--color-background',
        'surface' => '--color-surface',
        'border' => '--color-border',
        'dark' => '--color-dark',
        'success' => '--color-success',
        'warning' => '--color-warning',
        'danger' => '--color-danger',
      ];
    @endphp
    <div class="swatches">
      @foreach ($colors as $label => $variable)
        <div class="swatch">
          <div class="swatch-color" style="background: var({{ $variable }})"></div>
          <div class="swatch-name">
            <strong>{{ ucfirst($label) }}</strong><br>
            <code>{{ $variable }}</code>
          </div>
        </div>
      @endforeach
    </div>
  </section>

  {{-- Typography --}}
  <section class="card">
    <h2 class="card-title">Typography</h2>
    <h1>Heading 1</h1>
    <h2>Heading 2</h2>
    <h3>Heading 3</h3>
    <p>Body text. Internship Board connects students with opportunities to grow and gain experience.</p>
    <p class="text-muted">Muted text, used for secondary info like dates and hints.</p>
  </section>

  {{-- Buttons --}}
  <section class="card">
    <h2 class="card-title">Buttons</h2>
    <div class="guide-row">
      <button type="button" class="btn btn-primary">Primary</button>
      <button type="button" class="btn btn-secondary">Secondary</button>
      <button type="button" class="btn btn-danger">Delete</button>
      <button type="button" class="btn btn-primary btn-sm">Small</button>
      <button type="button" class="btn btn-primary" disabled>Disabled</button>
      <a href="#" class="btn btn-primary">Link as button</a>
    </div>
  </section>

  {{-- Badges --}}
  <section class="card">
    <h2 class="card-title">Status badges</h2>
    <div class="guide-row">
      <span class="badge badge-open">Open</span>
      <span class="badge badge-closed">Closed</span>
      <span class="badge badge-pending">Pending</span>
      <span class="badge badge-accepted">Accepted</span>
      <span class="badge badge-rejected">Rejected</span>
    </div>
  </section>

  {{-- Alerts --}}
  <section class="card">
    <h2 class="card-title">Alerts</h2>
    <div class="alert alert-success">Internship created successfully.</div>
    <div class="alert alert-warning">Please check the form for errors.</div>
    <div class="alert alert-error">Something went wrong.</div>
  </section>

  {{-- Forms --}}
  <section class="card">
    <h2 class="card-title">Forms</h2>
    <div class="form-group">
      <label class="form-label" for="guide-title">Title</label>
      <input class="form-control" id="guide-title" type="text" placeholder="Laravel Developer Intern">
      <p class="form-hint">Hint text goes under the field.</p>
    </div>
    <div class="form-group">
      <label class="form-label" for="guide-company">Company</label>
      <input class="form-control is-invalid" id="guide-company" type="text">
      <p class="field-error">The company field is required.</p>
    </div>
    <div class="form-group">
      <label class="form-label" for="guide-description">Description</label>
      <textarea class="form-control" id="guide-description"></textarea>
    </div>
    <button type="button" class="btn btn-primary">Submit</button>
  </section>

  {{-- Cards --}}
  <section class="card">
    <h2 class="card-title">Cards</h2>
    <div class="card-grid">
      <article class="card">
        <span class="badge badge-open">Open</span>
        <h3 class="card-title">Backend Developer Intern</h3>
        <p class="text-muted">Cedar Technologies · Beirut</p>
        <div class="card-actions">
          <a href="#" class="btn btn-primary btn-sm">View details</a>
        </div>
      </article>
      <article class="card">
        <span class="badge badge-closed">Closed</span>
        <h3 class="card-title">UI/UX Design Intern</h3>
        <p class="text-muted">Lesch LLC · Remote</p>
        <div class="card-actions">
          <a href="#" class="btn btn-secondary btn-sm">View details</a>
        </div>
      </article>
    </div>
  </section>

  {{-- Tables --}}
  <section class="card">
    <h2 class="card-title">Tables</h2>
    <div class="table-container">
      <table class="table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Internship</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Karianne Hilpert</td>
            <td>QA Testing Intern</td>
            <td><span class="badge badge-pending">Pending</span></td>
          </tr>
          <tr>
            <td>Test Student</td>
            <td>Frontend Developer Intern</td>
            <td><span class="badge badge-accepted">Accepted</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  {{-- Empty state --}}
  <section class="card">
    <h2 class="card-title">Empty state</h2>
    <div class="empty-state">No internships found.</div>
  </section>

</div>
@endsection