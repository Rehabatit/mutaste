import { render, redirect } from "../tools/render.js";
import { playlistView } from "../views/playlistView.js";
import { getPlaylistById, createComment, createRating } from "../models/playlist.js";
import { currentSession } from "../tools/auth.js";


export function playlistController({ request, id }) {
  const playlist = getPlaylistById(id);
  const session = currentSession(request)
  return render(playlistView, { playlist }, {request, session});
}

export async function commentController({ request, id }) {
  const session = currentSession(request);
  
  if (!session) {
    return redirect("/login", "Please login to comment");
  }
  const formData = await request.formData();
  const comment = formData.get("comment");
  const errors = {};
  if (!comment || comment.trim() === "") {
    errors.comment = "Comment cannot be empty";
  }
  if (Object.keys(errors).length > 0) {
    return redirect(`/playlist/${id}`, Object.values(errors).join(", "));
  }
  const result = createComment({
    playlistId: id,
    userId: session.user_id,
    content: comment.trim(),
  });
  if (!result.success) {
    return redirect(`/playlist/${id}`, "Failed to post comment");
  }
  return redirect(`/playlist/${id}`, "Comment posted successfully");
}

export async function rateController({ request, id }) {
  const session = currentSession(request);
  
  if (!session) {
    return redirect("/login", "Please login to rate");
  }
  const formData = await request.formData();
  const rating = formData.get("rating");
  const errors = {};
  if (!rating || isNaN(rating)) {
    errors.rating = "Please select a rating";
  } else if (rating < 1 || rating > 5) {
    errors.rating = "Rating must be between 1 and 5";
  }
  if (Object.keys(errors).length > 0) {
    return redirect(`/playlist/${id}`, Object.values(errors).join(", "));
  }
  const result = createRating({
    playlistId: id,
    userId: session.user_id,
    rating: parseInt(rating),
  });
  if (!result.success) {
    return redirect(`/playlist/${id}`, "Failed to submit rating");
  }
  return redirect(`/playlist/${id}`, "Rating submitted successfully");
}