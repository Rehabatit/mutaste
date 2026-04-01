export function searchView({ playlists = [], query = "" } = {}) {
  const resultsHtml = playlists.length > 0
    ? playlists.map((p) => `
        <a href="/playlist/${p.id}" class="playlist-card-link">
          <article class="search-result-card">
            <img src="${p.coverImage}" alt="Playlist Cover" />
            <div class="search-results-card-text">
              <h3>${p.title}</h3>
              <p class="artist">${p.uploader}</p>
              <p class="description">${p.description}</p>
            </div>
          </article>
        </a>`).join("")
    : query
      ? `<p>No playlists found for "<strong>${query}</strong>".</p>`
      : `<p>Enter a search term to find playlists.</p>`;

  return `
    <main>
      <section class="search-results-list">
        ${resultsHtml}
      </section>
    </main>
  `;
}