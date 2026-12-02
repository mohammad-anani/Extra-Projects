
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>@yield('title', 'Internship Board')</title>

  <link rel="stylesheet" href="{{ asset('css/theme/tokens.css') }}">
  <link rel="stylesheet" href="{{ asset('css/theme/base.css') }}">
  <link rel="stylesheet" href="{{ asset('css/shared/utilities.css') }}">
  <link rel="stylesheet" href="{{ asset('css/shared/buttons.css') }}">
  <link rel="stylesheet" href="{{ asset('css/shared/forms.css') }}">
  <link rel="stylesheet" href="{{ asset('css/shared/cards.css') }}">
  <link rel="stylesheet" href="{{ asset('css/shared/badges.css') }}">
  <link rel="stylesheet" href="{{ asset('css/shared/tables.css') }}">
  <link rel="stylesheet" href="{{ asset('css/shared/responsive.css') }}">
<link rel="icon" type="image/jpeg" href="{{ asset('logo.jpg') }}">

  <script>document.documentElement.classList.add('js');</script>

  @stack('styles')
</head>

<body>

  <nav class="navbar">
    <div class="navbar-content">

      <a href="{{ route('home') }}" class="logo">
        Internship Board
      </a>

      <!-- Hamburger menu on small screens-->
      <button
        type="button"
        class="nav-toggle"
        aria-controls="nav-menu"
        aria-expanded="false"
        aria-label="Open menu"
      >
        <span class="nav-toggle-bar"></span>
        <span class="nav-toggle-bar"></span>
        <span class="nav-toggle-bar"></span>
      </button>

      <div class="nav-menu" id="nav-menu">

        <div class="nav-links">
<a
    href="{{ route('internships.index') }}"
    class="{{ request()->routeIs('internships.*') ||  request()->routeIs('applications.show')  ? 'active' : '' }}"
>
    Internships
</a>

          <a
            href="{{ route('external-jobs.index') }}"
            class="{{ request()->routeIs('external-jobs.*') ? 'active' : '' }}"
          >
            External Jobs
          </a>

          @auth
          @if(auth()->user()->role === 'student')
          <a
            href="{{ route('students.applications') }}"
            class="{{ request()->routeIs('students.applications') ? 'active' : '' }}"
          >
            My Applications
          </a>
          @endif
@endauth
        </div>

        <div class="auth-links">
        @guest
          <a href="{{ route('login') }}" class="btn btn-secondary">Login</a>

          <a href="{{ route('register') }}" class="btn btn-primary">
            Register
          </a>
        @endguest

        @auth
                  <a
            href="{{ route('profile.edit', 1) }}"
            class=" {{ request()->routeIs('profile.*') ? 'active' : '' }} username"
          >{{ auth()->user()->name }}</a>

          <form method="POST" action="{{ route('logout') }}">
            @csrf
            <button type="submit" class="  btn btn-danger logout-button">
              Logout
            </button>
          </form>
        @endauth
        </div>

      </div>

    </div>
  </nav>

  <main class="container">

    @if (session('success'))
      <div class="alert alert-success">
        {{ session('success') }}
      </div>
    @endif

    @if (session('error'))
      <div class="alert alert-error">
        {{ session('error') }}
      </div>
    @endif

    @if ($errors->any())
      <div class="alert alert-validation">
        Please check the form for errors.
      </div>
    @endif

    @yield('content')

  </main>
<footer class="footer">
  <div class="footer-content">
    <div>
      <h3>Internship Board</h3>
      <p>Connecting students with opportunities to grow and gain experience.</p>
    </div>

    <div class="footer-links">
      <a href="{{ route('internships.index') }}">Internships</a>
      <a href="{{ route('external-jobs.index') }}">External Jobs</a>
    </div>
  </div>

  <div class="footer-bottom">
    <p>&copy; {{ date('Y') }} Internship Board. All rights reserved.</p>
  </div>
</footer>
  <script src="{{ asset('js/nav.js') }}" defer></script>
  @stack('scripts')

</body>
</html>
