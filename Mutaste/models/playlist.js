import { db } from "../tools/db.js";

export function getAllPlaylists() {
  const results = db
    .prepare(
      `
        SELECT
            p.id,
            p.title,
            p.description,
            p.cover_image,
            p.created_at,
            u.username as uploader
    FROM playlists p
    JOIN users u ON p.uploader_id = u.id
    ORDER BY p.created_at DESC
    `,
    )
    .all();

  return results.map((row) => ({
    id: String(row.id),
    title: row.title,
    description: row.description,
    coverImage: row.cover_image || "/playlist-example-img.png",
    createdAT: row.created_at,
    uploader: row.uploader,
  }));
}

export function getPlaylistById(id) {
  const playlist = db
    .prepare(
      `
        SELECT
            p.id,
            p.title,
            p.description,
            p.cover_image,
            p.created_at,
            u.username as uploader
        FROM playlists p
        JOIN users u ON p.uploader_id = u.id
        WHERE p.id = ?
        `,
    )
    .get(id); //loading who the playlist belongs to via user id

  if (!playlist) {
    return null;
  }

  const tags = db
    .prepare(
      "SELECT tag FROM playlist_tags WHERE playlist_id = ?",
    )
    .all(id)
    .map((row) => row.tag);
  const tracks = db
    .prepare(
      "SELECT title FROM tracks WHERE playlist_id = ? ORDER BY position",
    )
    .all(id)
    .map((row) => row.title);
  const comments = db
    .prepare(
      `SELECT
                c.content,
                c.created_at,
                u.username
            FROM comments c 
            JOIN users u on c.user_id = u.id
            WHERE c.playlist_id = ?
            ORDER BY c.created_at DESC`,
    )
    .all(id)
    .map((row) => ({
      content: row.content,
      createdAt: row.created_at,
      username: row.username,
    }));
  const ratings = getAverageRating(id);
  return {
    id: String(playlist.id),
    title: playlist.title,
    description: playlist.description,
    coverImage: playlist.cover_image || "/playlist-example-img.png",
    createdAt: playlist.created_at,
    uploader: playlist.uploader,
    tags,
    tracks,
    comments,
    ratings,
  };
}

export function createComment({ playlistId, userId, content }) {
  try {
    db.prepare(
      `INSERT INTO comments (playlist_id, user_id, content)
       VALUES (?, ?, ?)`
    ).run(playlistId, userId, content);
    
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export function createPlaylist({
  title,
  description,
  uploaderId,
  tags,
  tracks,
  coverImage = null,
}) {
  db.prepare("BEGIN TRANSACTION").run();
  try {
    db.prepare(
      "INSERT INTO playlists (title, description, uploader_id, cover_image) VALUES (?, ?, ?, ?)",
    ).run(title, description, uploaderId, coverImage);
    const playlistId = db.prepare("SELECT last_insert_rowid() as id").get().id;

    for (const tag of tags) {
      db.prepare(
        "INSERT INTO playlist_tags (playlist_id, tag) VALUES (?,?)", //insert tags to the tag table
      ).run(playlistId, tag);
    }

    for (let i = 0; i < tracks.length; i++) {
      db.prepare(
        "INSERT INTO tracks (playlist_id, title, position) VALUES (?, ?, ?)",
      ).run(playlistId, tracks[i], i + 1);
    }

    db.prepare("COMMIT").run();
    return { success: true, playlistId: String(playlistId) };
  } 
  catch (error) {
    db.prepare("ROLLBACK").run();
    return { success: false, error: error.message };
  }
}

export function searchPlaylists(query) {
  // Normalize query: trim and lowercase
  const normalizedQuery = query.trim().toLowerCase();
  
  if (!normalizedQuery) {
    return [];
  }
  
  const results = db
    .prepare(
      `SELECT DISTINCT
          p.id,
          p.title,
          p.description,
          p.cover_image,
          p.created_at,
          u.username as uploader
      FROM playlists p
      JOIN users u ON p.uploader_id = u.id
      LEFT JOIN playlist_tags pt ON p.id = pt.playlist_id
      WHERE 
        LOWER(p.title) LIKE ? 
        OR LOWER(p.description) LIKE ?
        OR LOWER(u.username) LIKE ?
        OR LOWER(pt.tag) LIKE ?
      ORDER BY p.created_at DESC`
    )
    .all(
      `%${normalizedQuery}%`,  // Search in title
      `%${normalizedQuery}%`,  // Search in description
      `%${normalizedQuery}%`,  // Search in uploader username
      `%${normalizedQuery}%`   // Search in tags
    );
  return results.map((row) => ({
    id: String(row.id),
    title: row.title,
    description: row.description,
    coverImage: row.cover_image || "/playlist-example-img.png",
    createdAt: row.created_at,
    uploader: row.uploader,
  }));
}

  export function getAverageRating(playlistId) {
  const result = db.prepare(
    `SELECT 
      AVG(rating) as average,
      COUNT(*) as count
    FROM ratings 
    WHERE playlist_id = ?`
  ).get(playlistId);
  
  return {
    average: result.average ? Math.round(result.average * 10) / 10 : 0,  // git rounding it down to decimal
    count: result.count || 0
  };
}
export function createRating({ playlistId, userId, rating }) {
  try {
    db.prepare(
      `INSERT OR REPLACE INTO ratings (playlist_id, user_id, rating)
       VALUES (?, ?, ?)`
    ).run(playlistId, userId, rating);
    
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}
export function getUserRating(playlistId, userId) {
  if (!userId) return null;
  
  const result = db.prepare(
    `SELECT rating FROM ratings 
    WHERE playlist_id = ? AND user_id = ?`
  ).get(playlistId, userId);
  
  return result ? result.rating : null;
}