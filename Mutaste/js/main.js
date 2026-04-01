import { homeController } from "../controllers/homeController.js";
import { supportTicketController, supportFormController } from "../controllers/supportController.js";
import { loginController, loginFormController, signupController, signupFormController, logoutController } from "../controllers/auth.js";
import { uploadController, uploadFormController } from "../controllers/uploadController.js";
import { searchController } from "../controllers/searchController.js";
import { playlistController, commentController, rateController } from "../controllers/playlistController.js";
import { profileController } from "../controllers/profileController.js";

async function serveStatic(request) {
  const url = new URL(request.url);
  const path = `.${url.pathname}`;

  try {
    const file = await Deno.readFile(path);

    let contentType = "text/plain";

    if (path.endsWith(".html")) contentType = "text/html";
    if (path.endsWith(".css")) contentType = "text/css";
    if (path.endsWith(".js")) contentType = "text/javascript";

    //for img uploads access
    if (path.endsWith(".png")) contentType = "image/png";
    if (path.endsWith(".jpg") || path.endsWith(".jpeg")) contentType = "image/jpeg";
    if (path.endsWith(".gif")) contentType = "image/gif";
    if (path.endsWith(".webp")) contentType = "image/webp";
    if (path.endsWith(".svg")) contentType = "image/svg+xml";

    return new Response(file, {
      headers: {
        "content-type": contentType,
      },
    });
  } catch {
    return null;
  }
}

async function server(request) {
  const staticFile = await serveStatic(request);

  if (staticFile) return staticFile;

  const { method, url } = request;
  const homePattern = new URLPattern({ pathname: "/" });
  const supportPattern = new URLPattern({ pathname: "/support" });
  const loginPattern = new URLPattern({ pathname: "/login" });
  const signupPattern = new URLPattern({ pathname: "/signup" });
  const uploadPattern = new URLPattern({ pathname: "/upload" });
  const searchPattern = new URLPattern({ pathname: "/search" });
  const playlistPattern = new URLPattern({ pathname: "/playlist/:id" });
  const commentPattern = new URLPattern({ pathname: "/playlist/:id/comment" });
  const ratingPattern = new URLPattern({ pathname: "/playlist/:id/rate" });
  const logoutPattern = new URLPattern({ pathname: "/logout" });
  const profilePattern = new URLPattern({ pathname: "/profile"});

 //get sec
  if (homePattern.test(url) && method === "GET") {
    return homeController({ request });
  }
  
  if (supportPattern.test(url) && method === "GET") {
    return supportFormController({ request });
  }
  
  if (loginPattern.test(url) && method === "GET") {
    return loginFormController({ request });
  }
  
  if (signupPattern.test(url) && method === "GET") {
    return signupFormController({ request });
  }
  
  if (uploadPattern.test(url) && method === "GET") {
    return uploadController({ request });
  }
  
  if (searchPattern.test(url) && method === "GET") {
    return searchController({ request });
  }
  
  if (playlistPattern.test(url) && method === "GET") {
    const { id } = playlistPattern.exec(url).pathname.groups;
    return playlistController({ request, id });
  }

  if (profilePattern.test(url) && method === "GET") {
    return profileController({ request });
  }

  if (logoutPattern.test(url) && method === "GET") {
    return logoutController({request});
  }

  //post sec
  if (supportPattern.test(url) && method === "POST"){
    return supportTicketController({ request });
  }
  if (loginPattern.test(url) && method === "POST"){
    return loginController({ request });
  }
  if (signupPattern.test(url) && method === "POST"){
    return signupController({ request });
  }
  if (logoutPattern.test(url) && method === "POST"){
    return logoutController({ request });
  }
  if (uploadPattern.test(url) && method === "POST"){
    return uploadFormController({ request });
  }
  if (commentPattern.test(url) && method === "POST") {
    const { id } = commentPattern.exec(url).pathname.groups;
    return commentController({ request, id });
  }
  if (ratingPattern.test(url) && method === "POST") {
    const { id } = ratingPattern.exec(url).pathname.groups;
    return rateController({ request, id });
  }

  return new Response("Not Found", { status: 404 });
}

Deno.serve(server);
