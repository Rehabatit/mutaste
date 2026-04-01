export function playlistView({ playlist }) {
  if (!playlist) {
    return `
      <header class="site-header">
        <nav class="site-nav">
          <a href="/" class="site-logo">Mutaste</a>
          <input type="text" class="site-search" placeholder="Search playlists..." />
          <a href="/logout" class="site-nav-link">Logout</a>
        </nav>
      </header>
      <main>
        <h1>Playlist not found</h1>
      </main>
    `;
  }

  const tracksHtml = playlist.tracks.map((track, index) => 
    `<li><span class="track-number">${index + 1}.</span> ${track}</li>`
  ).join("");

  const tagsHtml = playlist.tags.map(tag => 
    `<span class="playlist-tag">${tag}</span>`
  ).join("");

  const commentsHtml = playlist.comments.map(comment => 
    `
    <article class="playlist-comment">
      <div class="comment-header">
        <span class="comment-user">${comment.username}</span>
        <span class="comment-date">${new Date(comment.createdAt).toLocaleDateString()}</span>
      </div>
      <p class="comment-content">${comment.content}</p>
    </article>
    `
  ).join("");

  return `
    <main>
      <div class="full-layout">
        <div class="playlist-layout">
          <!-- Left Column: Cover, Rating, Actions -->
          <div class="playlist-media">
            <img src="${playlist.coverImage}" alt="Playlist Cover" class="playlist-cover" />
            
            <!-- Rating Display -->
            <div class="playlist-rating-display">
              <p><strong>Average Rating:</strong> 
                ${'★'.repeat(Math.round(playlist.ratings.average))}${'☆'.repeat(5 - Math.round(playlist.ratings.average))}
                <span>(${playlist.ratings.average}/5)</span>
                <span>(${playlist.ratings.count} ${playlist.ratings.count === 1 ? 'rating' : 'ratings'})</span>
              </p>
            </div>
            
            <form method="POST" action="/playlist/${playlist.id}/rate" class="playlist-rating-form">
              <div class="playlist-rating-bar">
                <input type="radio" id="star5" name="rating" value="5" />
                <label for="star5">★</label>
                
                <input type="radio" id="star4" name="rating" value="4" />
                <label for="star4">★</label>
                
                <input type="radio" id="star3" name="rating" value="3" />
                <label for="star3">★</label>
                
                <input type="radio" id="star2" name="rating" value="2" />
                <label for="star2">★</label>
                
                <input type="radio" id="star1" name="rating" value="1" />
                <label for="star1">★</label>
              </div>
              <button type="submit" class="playlist-button-inline">Rate</button>
            </form>
            <section class="playlist-panel playlist-meta-panel">
              <p><strong>Uploaded by:</strong> ${playlist.uploader}</p>
              <div class="playlist-divider"></div>
              <p><strong>Description:</strong></p>
              <p>${playlist.description}</p>
            </section>
          </div>
          <div class="playlist-details">
            <h1 class="playlist-title">${playlist.title}</h1>
            
            <!-- Tags Panel -->
            <section class="playlist-panel playlist-tags-panel">
              <p><strong>Tags:</strong></p>
              <div class="playlist-tags">
                ${tagsHtml}
              </div>
            </section>
            
            <!-- Tracks Panel -->
            <section class="playlist-panel playlist-tracklist">
              <h3 class="panel-title">Tracks (${playlist.tracks.length})</h3>
              <ol>
                ${tracksHtml}
              </ol>
            </section>
          </div>
        </div>
        <section class="playlist-comments-section">
          <h2 class="playlist-title">Comments</h2>
          
          <div class="comment-form">
            <form method="POST" action="/playlist/${playlist.id}/comment" class="comment-form-content">
              <div class="form-input-group-comment">
                <label for="comment-text">Add a Comment</label>
                <textarea 
                  id="comment-text" 
                  name="comment" 
                  rows="4" 
                  placeholder="Share your thoughts about this playlist..."
                  required></textarea>
              </div>
              <button type="submit">Post Comment</button>
            </form>
          </div>
          
          <!-- Comments Display -->
          <div class="comments-display">
            ${commentsHtml}
          </div>
        </section>
      </div>
    </main>
  `;
}


