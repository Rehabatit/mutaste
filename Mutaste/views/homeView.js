export function homeView({ playlists = [] }) {
  const playlistCards = playlists
    .map(
      (playlist) => `
        <a href="/playlist/${playlist.id}" class="index-playlist-card-link">
          <article class="index-playlist-card">
            <img src="${playlist.coverImage}" alt="Playlist Cover" />
            <h3>${playlist.title}</h3>
            <p>${playlist.uploader}</p>
            <p>${playlist.description}</p>
          </article>
        </a>
        `,
    )
    .join("");
  return `
    <main>
      <section class="index-home-hero">
        <div class="index-hero-mark"><h1>MUTASTE</h1></div>
        <p>The place to share, rate and enjoy music.</p>
      </section>

      <section class="index-playlist-grid">
      ${playlistCards}
      </section>
    </main>
    `;
}
