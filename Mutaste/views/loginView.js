export function loginView({ errors = {} }) {
  const credentialsError = errors.credentials || "";
  return `
    <main>
      <section class="form-page-shell">
        <h1 class="form-page-title">Login</h1>
        ${credentialsError ? `<p class="error">${credentialsError}</p>` : ''}
        <form method="POST" action="/login" id="loginForm" class="form-stack">
          <div class="form-input-group">
            <label for="username">Username</label>
            <input type="text" id="username" name="username" required />
            <span class="error">${errors.username?.message || ""}</span>
          </div>
          <div class="form-input-group">
            <label for="password">Password</label>
            <input type="password" id="password" name="password" required />
            <span class="error">${errors.password?.message || ""}</span>
            <p class="login-field-hint">
              <a href="#" class="login-signup-text-link">Forgot password?</a>
            </p>
          </div>
          <button type="submit">Login</button>
        </form>
        <p class="login-signup-form-footer-text">
          Don't have an account?
          <a href="/signup" class="login-signup-text-link">Sign up</a>
        </p>
      </section>
    </main>
    `;
}
