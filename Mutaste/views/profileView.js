export function profileView({ user, userPlaylists = [], userStats = {} }) {
  const { username, email, createdAt } = user;
  const { totalPlaylists, totalTracks } = userStats;
  // since we allow 20+ username char length we try to limit it so its dynamic on pones
  const initials = username.substring(0, 2).toUpperCase();
  // inbuilt at date finally works will need to reset database to make it visible
  const joinDate = new Date(createdAt).toLocaleDateString();
  // playlist cards
  const playlistCards = userPlaylists.map(playlist => `
    <a href="/playlist/${playlist.id}" class="index-playlist-card-link">
      <article class="index-playlist-card">
        <img src="${playlist.coverImage || '/pfp.png'}" alt="Playlist Cover" />
        <h3>${playlist.title}</h3>
        <p>${playlist.trackCount || 0} tracks</p>
        <p>${playlist.uploader || username}</p>
      </article>
    </a>
  `).join('');
  return `
    <main>
      <section class="user-profile-page">
        <div class="user-profile-layout">
          
          <!-- Left Column: Avatar -->
          <div class="profile-media">
            <div class="profile-avatar">
              <img src="/pfp.png" alt="Profile Avatar" />
            </div>
            
            <div class="playlist-actions">
              <a href="/upload" class="button">
                Create New Playlist
              </a>
            </div>
          </div>
          <!-- Right Column: User Info & Stats -->
          <div>
            <div class="playlist-title">${username}</div>
            
            <!-- Account Info Panel -->
            <section class="profile-info-panel">
              <h3>Account Info</h3>
              
              <div class="profile-info-row">
                <span class="profile-info-label">Username</span>
                <span class="profile-info-value">${username}</span>
              </div>
              
              <div class="profile-info-row">
                <span class="profile-info-label">Email</span>
                <span class="profile-info-value">${email}</span>
              </div>
              
              <div class="profile-info-row">
                <span class="profile-info-label">Member since</span>
                <span class="profile-info-value">${joinDate}</span>
              </div>
            </section>
            <!-- Statistics Panel -->
            <section class="profile-info-panel">
              <h3>Statistics</h3>
              
              <div class="profile-stats-grid">
                <div class="stat-item">
                  <span class="stat-label">Playlists</span>
                  <span class="stat-value">${totalPlaylists || 0}</span>
                </div>
                
                <div class="stat-item">
                  <span class="stat-label">Total Tracks</span>
                  <span class="stat-value">${totalTracks || 0}</span>
                </div>
              </div>
            </section>
          </div>
        </div>
        <!-- Bottom Section: User's Playlists -->
        <section class="profile-playlists-header">
          <h2>My Playlists</h2>
          
          <div class="index-playlist-grid">
            ${playlistCards.length > 0 ? playlistCards : `
              <div style="text-align: center; padding: 60px; color: var(--text);">
                <p>You haven't created any playlists yet.</p>
                <a href="/upload" class="login-signup-text-link" style="font-size: 1.2rem;">
                  Create your first playlist
                </a>
              </div>
            `}
          </div>
        </section>
      </section>
    </main>
  `;
}