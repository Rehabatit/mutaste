import { db } from "../tools/db.js";
export function createSession(username) {
  const sessionId = crypto.randomUUID();
  
  // Get userid from username
  const user = db.prepare("SELECT id FROM users WHERE username = ?").get(username);
  
  if (user) {
    db.prepare(`
      INSERT INTO sessions (id, user_id, username)
      VALUES (:sessionId, :userId, :username)
    `).run({ sessionId, userId: user.id, username });
  }
  
  return sessionId;
}
export function getSession(sessionId) {
  const session = db.prepare(`
    SELECT * FROM sessions
    WHERE id = :sessionId
  `).get({ sessionId });
  
  return session || null;
}
export function deleteSession(sessionId) {
  db.prepare(`
    DELETE FROM sessions WHERE id = :sessionId
  `).run({ sessionId });
}