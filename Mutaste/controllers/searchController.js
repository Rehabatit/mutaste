import { render } from "../tools/render.js";
import { searchView } from "../views/searchView.js";
import { searchPlaylists } from "../models/playlist.js";
import { currentSession } from "../tools/auth.js";

export function searchController({ request }) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q")?.trim() || "";
  const session = currentSession(request);

  const playlists = query ? searchPlaylists(query) : [];

  return render(searchView, { playlists, query }, {request, session});
}