export function signupView( {errors = {}}) {
  return `
    <main>
      <section class="form-page-shell">
        <h1 class="form-page-title">Sign Up</h1>
        <form method="POST" action="/signup" id="signupForm" class="form-stack">
          <div class="form-input-group">
            <label for="username">Username</label>
            <input type="text" id="username" name="username" required />
            <span class="error">${errors.username?.message || ""}</span>
          </div>
          <div class="form-input-group">
            <label for="email">Email</label>
            <input type="email" id="email" name="email" required />
            <span class="error">${errors.email?.message || ""}</span>
          </div>
          <div class="form-input-group">
            <label for="password">Password</label>
            <input type="password" id="password" name="password" required />
            <span class="error">${errors.password?.message || ""}</span>
          </div>
          <div class="form-input-group">
            <label for="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              required />
            <span class="error">${errors.confirmPassword?.message || ""}</span>
          </div>
          <button type="submit">Sign Up</button>
        </form>
        <p class="login-signup-form-footer-text">
          Already signed up?
          <a href="/login" class="login-signup-text-link">Login</a>
        </p>
      </section>
    </main>
    `;
}
