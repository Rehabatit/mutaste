import { render } from "../tools/render.js";
import { redirect } from "../tools/render.js";
import { profileView } from "../views/profileView.js";
import { currentSession } from "../tools/auth.js";
import { getUserById, getUserPlaylists, getUserStats } from "../models/user.js";
export async function profileController({ request }) {
  const session = currentSession(request);
  
  if (!session) {
    console.log("No session found, redirecting to login");
    return redirect("/login", "Please login to view your profile");
  }

  const user = getUserById(session.user_id);
  
  if (!user) {
    return redirect("/login", "User not found");
  }
  console.log("User found:", user.username);
  const userPlaylists = getUserPlaylists(session.user_id);
  const userStats = getUserStats(session.user_id);
  
  return render(profileView, { user, userPlaylists, userStats }, { request, session, onProfilePage: true });
}