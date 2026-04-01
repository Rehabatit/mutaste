function getHeader({ user = null, onProfilePage = false }) {
  if (user) {
    // Logged in header
    const navLink = onProfilePage 
      ? `<a href="/logout" class="site-nav-link">Logout</a>`
      : `<a href="/profile" class="site-nav-link">${user}</a>`;
    
    return `
      <header class="site-header">
        <nav class="site-nav">
          <a href="/" class="site-logo">Mutaste</a>
          <form method="GET" action="/search">
            <input type="text" name="q" class="site-search" placeholder="Search playlists..." />
          </form>
          ${navLink}
        </nav>
      </header>
    `;
  } else {
    // Logged out header
    return `
      <header class="site-header">
        <nav class="site-nav">
          <a href="/" class="site-logo">Mutaste</a>
          <form method="GET" action="/search">
            <input type="text" name="q" class="site-search" placeholder="Search playlists..." />
          </form>
          <a href="/login" class="site-nav-link">Login / Sign Up</a>
        </nav>
      </header>
    `;
  }
}
function getFooter() {
  return `
    <footer class="site-footer">
      <p>
        © 2026 Mutaste. All rights reserved. |
        <a href="/support">Support</a>
      </p>
    </footer>
  `;
}
export function render(viewFn, data = {}, ctx = {}, status = 200) {
  const { request, session } = ctx;
  const user = session?.username || null; // Get user from session via ? func but only if its available if not null it
  const content = viewFn(data);
  
  // Wrap content with header and footer
  const wrappedContent = `
    ${getHeader({ user, onProfilePage: ctx.onProfilePage || false })}
    ${content}
    ${getFooter()}
  `;
  const html = `
    <!doctype html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <title>Mutaste</title>
        <link rel="stylesheet" href="/mainDesign.css" />
      </head>
      <body>
        ${wrappedContent}
      </body>
    </html>
  `;
  return new Response(html, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
    },
  });
}
export function redirect(location, message = "", passedHeaders = new Headers()) {
  const status = 303;
  const headers = new Headers(passedHeaders);
  headers.set("location", location);
  if (message) {
    headers.set("X-Flash-Message", message);
  }
  return new Response(null, { headers, status });
}