import { render } from "../tools/render.js";
import { homeView } from "../views/homeView.js";
import { getAllPlaylists } from "../models/playlist.js";
import { currentSession } from "../tools/auth.js";

export function homeController({ request }) {
  const playlists = getAllPlaylists();
  const session = currentSession(request);
  return render(homeView, { playlists }, {request, session});
}
