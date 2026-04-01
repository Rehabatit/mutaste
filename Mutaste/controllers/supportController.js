import { render, redirect } from "../tools/render.js";
import { supportView } from "../views/supportView.js";
import { createSupportTicket } from "../models/support.js";
import { currentSession } from "../tools/auth.js";

//go support page
export function supportFormController({ request }) {
  const session = currentSession(request);
  return render(supportView, {}, {request, session});
}

//submittibng support ticket
export async function supportTicketController({ request }) {
  const formData = await request.formData();
  const name = formData.get("name");
  const email = formData.get("email");
  const tag = formData.get("tag");
  const message = formData.get("message");
  const errors = {}; //same logic as auth refer to that 
  
  if (!name) {
    errors.name = "Name is required.";
  }
  
  if (!email || !email.includes("@")) {
    errors.email = "Email must be valid.";
  }
  
  if (!tag) {
    errors.tag = "Please select a tag.";
  }
  
  if (!message) {
    errors.message = "Message is required.";
  }
  
  if (Object.keys(errors).length > 0) {
    return render(supportView, { errors }, {}, 400);
  }
  
  const result = createSupportTicket(name, email, tag, message);
  
  if (!result.success) {
    return render(supportView, { errors: { submit: result.error } }, {}, 400);
  }
  
  return redirect("/", "Support ticket submitted successfully!");
}