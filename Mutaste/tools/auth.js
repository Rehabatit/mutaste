import { setCookie, deleteCookie, getCookies } from "@std/http/cookie";
import { createSession, deleteSession, getSession} from "../models/sessions.js";
export function login(headers, username) {
  const sessionId = createSession(username);

  console.log("Creating session for:", username);
  console.log("Session ID:", sessionId);

  setCookie(headers, {
    name: "sessionId",
    value: sessionId,
    path: "/",
    maxAge: 432000, //5 days
    httpOnly: true,
    sameSite: "Lax"
  });
}
export function logout(headers, sessionId) {
  deleteSession(sessionId);
  deleteCookie(headers, "sessionId", { path: "/" });
}
export function currentSession(request) {
  const cookies = getCookies(request.headers);
  const sessionId = cookies?.sessionId;

  if (!sessionId){
    return null;
  }

  const session = getSession(sessionId);
  return session || null;
}
