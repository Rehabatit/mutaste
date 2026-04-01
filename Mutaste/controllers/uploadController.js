import { render, redirect } from "../tools/render.js";
import { uploadView } from "../views/uploadView.js";
import { createPlaylist } from "../models/playlist.js";
import { currentSession } from "../tools/auth.js";


export function uploadController({ request }) {
  const session = currentSession(request);
  if (!session) {
    return redirect("/login", "Please log in to upload a playlist");
  }
  return render(uploadView, {}, { request, session });
}
export async function uploadFormController({ request }) {
  const session = currentSession(request);
  if (!session) {
    return redirect("/login", "Please log in to upload a playlist");
  }
  const formData = await request.formData();
  const title = formData.get("title");
  const description = formData.get("description");
  const tags = formData.getAll("tag[]");
  const songsData = formData.get("songs");
  const imageFile = formData.get("image");
  let tracks = [];
  if (songsData) {
    try {
      tracks = JSON.parse(songsData);
    } catch (e) {
      return render(uploadView, { errors: { songs: "Invalid tracks data" } }, { request, session }, 400);
    }
  }
  // Handle image upload
  let imagePath = null;
  
  // Check if imageFile is a Deno File object
  if (imageFile && typeof imageFile.name === 'string' && typeof imageFile.type === 'string') {
    // File type validation
    const allowedExtensions = ['png', 'jpg', 'jpeg', 'gif'];
    const ext = imageFile.name.split('.').pop().toLowerCase();
    
    if (!allowedExtensions.includes(ext)) {
      return render(uploadView, { errors: { image: "Only PNG, JPG, JPEG, and GIF images are allowed" } }, { request, session }, 400);
    }
    
    // File size validation (5MB limit)
    const maxSize = 5 * 1024 * 1024;
    if (imageFile.size > maxSize) {
      return render(uploadView, { errors: { image: "File size must be less than 5MB" } }, { request, session }, 400);
    }
    
    // Generate unique filename
    const uniqueFilename = `${Date.now()}-${Math.random().toString(36).substring(7)}.${ext}`;
    const uploadPath = `./uploads/${uniqueFilename}`;
    
    try {
      const bytes = await imageFile.arrayBuffer();
      await Deno.writeFile(uploadPath, new Uint8Array(bytes));
      imagePath = `/uploads/${uniqueFilename}`;
    } catch (error) {
      return render(uploadView, { errors: { image: "Failed to upload image. Please try again." } }, { request, session }, 400);
    }
  }
  
  const errors = {};
  if (!title) errors.title = "Title is required";
  if (!description) errors.description = "Description is required";
  if (tracks.length === 0) errors.songs = "At least one song is required";
  if (Object.keys(errors).length > 0) {
    return render(uploadView, { errors }, { request, session });
  }
  // Create playlist
  const result = createPlaylist({
    title,
    description,
    uploaderId: session.user_id,
    tags,
    tracks,
    coverImage: imagePath,
  });
  if (!result.success) {
    return render(uploadView, { errors: { general: result.error } }, { request, session }, 400);
  }
  return redirect(`/playlist/${result.playlistId}`, "Playlist created successfully");
}