export function supportView( {errors = {}}) {
  return `
    <main>
      <section class="form-page-shell">
        <h1 class="form-page-title">Support</h1>
        ${errors.submit ? `<p class="error">${errors.submit}</p>` : ''}
        <form method="POST" id="supportForm" class="form-stack">
          <div class="form-input-group">
            <label for="name">Name</label>
            <input type="text" id="name" name="name" required />
            <span class="error">${errors.name?.message || ""}</span>
          </div>
          <div class="form-input-group">
            <label for="email">Email</label>
            <input type="email" id="email" name="email" required />
            <span class="error">${errors.email?.message || ""}</span>
          </div>
          <div class="form-input-group">
            <label for="tag">Tag Selection</label>
            <select id="tag" name="tag" required>
              <option value="">-- Select an option --</option>
              <option value="issue">Issue</option>
              <option value="help">Help</option>
              <option value="suggestions">Suggestions</option>
            </select>
            <span class="error">${errors.tag?.message || ""}</span>
          </div>
          <div class="form-input-group">
            <label for="message">Message</label>
            <textarea id="message" name="message" rows="4" required></textarea>
            <span class="error">${errors.message?.message || ""}</span>
          </div>
          <button type="submit">Submit</button>
        </form>
      </section>
    </main>
    `;
}
