import { db } from "../tools/db.js";
export function createSupportTicket(name, email, tag, message) {
  try {
    db.prepare(
      "INSERT INTO support (name, email, tag, message) VALUES (?, ?, ?, ?)"
    ).run(name, email, tag, message);
    
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to submit support ticket" };
  }
}
export function getSupportTickets() {
  return db.prepare("SELECT * FROM support ORDER BY created_at DESC").all();
}