import { db } from "../tools/db.js";

//creating a new user
export async function createUser(username, email, password) {
  try {
    const hashedPassword = await hashPassword(password); //we hash the input pass then store
    //will try assigning user input to temp ? vars
    db.prepare(
      "INSERT INTO users (username, email, password_hash) VALUES (:username,:email, :passwordHash)",
    ).run({username, email, passwordHash: hashedPassword});
    return { success: true };
  } catch (error) {
    if (error.message.includes("UNIQUE constraint failed")) {
      return { success: false, error: "Username or email already exists" };
    }
    return { success: false, error: "Failed to create user" };
  }
}

//pass hashing via bcrypt
const secretSalt = "mutasteIsEpic";//uncrackable salting
const options = { //store in option to use in hashing func
  name: "PBKDF2",
  hash: "SHA-256",
  iterations: 5000,
  salt: new Uint8Array(Array.from(new TextEncoder().encode(secretSalt)))
};
export async function hashPassword(password) {
  const inputBytes = new TextEncoder().encode(password);
  const key = await crypto.subtle.importKey("raw", inputBytes, "PBKDF2", false, ["deriveBits"]);
  const buffer = await crypto.subtle.deriveBits(options, key, 256);
  const padded = Array.from(new Uint8Array(buffer)).map(byte => byte.toString(16).padStart(2, 0));
  return padded.join("");
}

//getting user by username
export function getUserByUsername(username) {
  const result = db
    .prepare(
      "SELECT id, username, email, password_hash FROM users WHERE username = ?",
    )
    .get(username);

  if (!result) {
    return null;
  }

  return {
    id: String(result.id),
    username: result.username,
    email: result.email,
    passwordHash: result.password_hash,
  };
}

//getting user by email
export function getUserByEmail(email) {
  const result = db
    .prepare("SELECT id, username, email, password_hash FROM users WHERE email = ?")
    .get(email);

  if (!result) {
    return null;
  }

  return {
    id: String(result.id),
    username: result.username,
    email: result.email,
    passwordHash: result.password_hash
  };
}

export function getUserById(id) {
  const result = db.prepare(
    "SELECT id, username, email, password_hash, created_at FROM users WHERE id = ?"
  ).get(id);
  
  if (!result) {
    return null;
  }
  
  return {
    id: String(result.id),
    username: result.username,
    email: result.email,
    passwordHash: result.password_hash,
    createdAt: result.created_at
  };
}
export function getUserPlaylists(userId) {
  const playlists = db.prepare(`
    SELECT 
      p.id,
      p.title,
      p.description,
      p.cover_image,
      p.created_at
    FROM playlists p
    WHERE p.uploader_id = ?
    ORDER BY p.created_at DESC
  `).all(userId);
  
  return playlists.map(row => ({
    id: String(row.id),
    title: row.title,
    description: row.description,
    coverImage: row.cover_image || '/playlist-example-img.png',
    createdAt: row.created_at,
    trackCount: db.prepare("SELECT COUNT(*) as count FROM tracks WHERE playlist_id = ?").get(row.id).count
  }));
}
export function getUserStats(userId) {
  const totalPlaylists = db.prepare("SELECT COUNT(*) as count FROM playlists WHERE uploader_id = ?").get(userId).count;
  const totalTracks = db.prepare("SELECT COUNT(*) as count FROM tracks WHERE playlist_id IN (SELECT id FROM playlists WHERE uploader_id = ?)").get(userId).count;
  
  return {
    totalPlaylists,
    totalTracks
  };
}
