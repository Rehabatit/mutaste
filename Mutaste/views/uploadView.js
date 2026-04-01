export function uploadView({ errors = {}}) {
  return `
    <main>
      <section class="form-page-shell">
        <h1 class="form-page-title">Upload Playlist</h1>
        <form method="POST" action="/upload" id="uploadForm" class="form-stack" enctype="multipart/form-data">
          <div class="form-input-group">
            <label for="title">Title</label>
            <input type="text" id="title" name="title" required />
            ${errors?.title ? `<span class="error">${errors.title}</span>` : ''}
          </div>

          <div class="form-input-group">
            <label for="description">Description</label>
            <input type="text" id="description" name="description" required />
          </div>

          <fieldgroup class="form-input-group">
            <label>Genre</label>
            <div class="upload-checkbox-grid">
              <label class="upload-checkbox-chip">
                <input type="checkbox" name="tag[]" value="ambient" />
                <span>Ambient</span>
              </label>
              <label class="upload-checkbox-chip">
                <input type="checkbox" name="tag[]" value="cinematic" />
                <span>Cinematic</span>
              </label>
              <label class="upload-checkbox-chip">
                <input type="checkbox" name="tag[]" value="classical" />
                <span>Classical</span>
              </label>
              <label class="upload-checkbox-chip">
                <input type="checkbox" name="tag[]" value="drum-and-bass" />
                <span>Drum &amp; Bass</span>
              </label>
              <label class="upload-checkbox-chip">
                <input type="checkbox" name="tag[]" value="electronic" />
                <span>Electronic</span>
              </label>
              <label class="upload-checkbox-chip">
                <input type="checkbox" name="tag[]" value="hip-hop" />
                <span>Hip-Hop</span>
              </label>
              <label class="upload-checkbox-chip">
                <input type="checkbox" name="tag[]" value="house" />
                <span>House</span>
              </label>
              <label class="upload-checkbox-chip">
                <input type="checkbox" name="tag[]" value="jazz" />
                <span>Jazz</span>
              </label>
              <label class="upload-checkbox-chip">
                <input type="checkbox" name="tag[]" value="lofi" />
                <span>Lo-Fi</span>
              </label>
              <label class="upload-checkbox-chip">
                <input type="checkbox" name="tag[]" value="pop" />
                <span>Pop</span>
              </label>
              <label class="upload-checkbox-chip">
                <input type="checkbox" name="tag[]" value="rap" />
                <span>Rap</span>
              </label>
              <label class="upload-checkbox-chip">
                <input type="checkbox" name="tag[]" value="rock" />
                <span>Rock</span>
              </label>
              <label class="upload-checkbox-chip">
                <input type="checkbox" name="tag[]" value="techno" />
                <span>Techno</span>
              </label>
            </div>
          </fieldgroup>
          <div class="form-input-group">
            <label for="image">Upload Image</label>
            <input type="file" id="image" name="image" accept=".png,.jpg,.jpeg,.gif" />
            ${errors?.image ? `<span class="error">${errors.image}</span>` : ''}
            <img
              id="preview"
              class="upload-image-preview"
              alt="Playlist cover preview" />
          </div>
          <div class="form-input-group">
            <label for="songInput">Songs</label>
            <input
              type="text"
              id="songInput"
              placeholder="Type a song name and press Enter" />
              <ol id="songList" class="song-list"></ol>
            <input type="hidden" name="songs" id="songsData" />
          </div>
          <button type="submit">Submit</button>
        </form>
      </section>
    </main>
    <script>
      const input = document.getElementById("songInput");
      const list = document.getElementById("songList");
      const hidden = document.getElementById("songsData");
      const form = document.getElementById("uploadForm");
      const imageInput = document.getElementById("image");
      let songs = [];
      
      imageInput.addEventListener("change", function(e) {
        const file = e.target.files[0];
        if (file) {
          const maxSize = 5 * 1024 * 1024; // to prevent huge file sizes inside the /models
          const allowedExtensions = ['png', 'jpg', 'jpeg', 'gif']; //img/* wasnt secure since other formats brok routing
          const ext = file.name.split('.').pop().toLowerCase();
          
          if (!allowedExtensions.includes(ext)) {
            alert("Only PNG, JPG, JPEG, and GIF images are allowed.");
            imageInput.value = "";
            return;
          }
          
          if (file.size > maxSize) {
            alert("File size must be less than 5MB.");
            imageInput.value = "";
            return;
          }
          
          const preview = document.getElementById("preview");
          preview.src = URL.createObjectURL(file);
        }
      });
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          const value = input.value.trim();
          
          if (!value) return;
          
          songs.push(value);
          
          const li = document.createElement("li");
          li.textContent = value;
          list.appendChild(li);
          
          hidden.value = JSON.stringify(songs);
          input.value = "";
        }
      });
      form.addEventListener("submit", function (e) {
        hidden.value = JSON.stringify(songs);
      });
    </script>
    `;
}


