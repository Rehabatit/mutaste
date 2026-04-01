import { render, redirect} from "../tools/render.js";
import { login, logout, currentSession } from "../tools/auth.js";
import { createUser, getUserByUsername, hashPassword} from "../models/user.js";
import { loginView } from "../views/loginView.js";
import { signupView } from "../views/signupView.js";

export const userSchema = {
  username: {
    validators: [value => { //html + js handle if missing
      if (!value) return "Username is required.";
      if (value.length < 4) return "Username must have at least 4 characters.";
      if (value.length > 24) return "Username must have at most 20 characters.";
    }],
    displayName: "Username"
  },

  email: {
    validators: [value => {
      if (!value) return "Email is required.";
      if (!value.includes("@")) return "Email must be valid.";
    }],
    displayName: "Email"
  },

  password: {
    validators: [value => {
      if (!value) return "Password is required.";
      if (value.length < 7) return "Password must have at least 7 characters.";
      if (value.length > 24) return "Password must have at most 24 characters.";
    }],
    displayName: "Password"
  },

  confirmPassword: {
    validators: [(value, formData) => {
      if (!value) return "Password confirmation is required.";
      if (value !== formData.get("password")) return "Passwords do not match."; //formData.get to get the html val class
    }],
    displayName: "Confirm Password"
  }
};

//show signuppage
export function signupFormController({ request }) {
  const session = currentSession(request)
  return render(signupView, {}, {request, session});
}

export async function signupController({ request }) {
  const formData = await request.formData();
  
  const username = formData.get("username");
  const email = formData.get("email");
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword"); //also same formData.get html val
  
  // Manual validation for now
  const errors = {};
  
  if (!username || username.length < 4) {
    errors.username = "Username must have at least 4 characters.";
  }
  
  if (!email || !email.includes("@")) {
    errors.email = "Email must be valid.";
  }
  
  if (!password || password.length < 7) {
    errors.password = "Password must have at least 7 characters.";
  }
  
  if (!confirmPassword || password !== confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }
  
  if (Object.keys(errors).length > 0) {
    return render(signupView, { errors }, {}, 400);
  }
  
  const existingUser = getUserByUsername(username); //mvc format we run the getter method from model and return if used
  if (existingUser) {
    return render(signupView, { errors: { username: "Username already taken" } }, {}, 400);
  }
  
  const result = await createUser(username, email, password); //mvc creating once values are proper
  
  if (!result.success) {
    return render(signupView, { errors: { email: result.error } }, {}, 400);
  }
  
  // Autologin after signing upp[]
  const headers = new Headers();
  login(headers, username);
  
  return redirect("/", `Welcome ${username}!`, headers);
}


export function loginFormController({ request }) {
  const session = currentSession(request)
  return render(loginView, {}, {request, session});
}

export async function loginController ({ request }) {
    const formData = await request.formData(); //wait until val returned thgen parse
    const username = formData.get("username");
    const password = formData.get("password");
    const errors = {}; //used in case login not succsesful to store in
    //discussed later if length checks are needed or not for pass/names

    if (!username) {
        errors.username = "username is required.";
    }

    if (!password) {
        errors.password = "Password is required.";
    }
    if (Object.keys(errors).length > 0 ){
        return render(loginView, {errors}, {}, 400);
    }

    //checking part also either allowing where the user gets it wrong if failed or be generic
    const user = getUserByUsername(username);

    if (!user) {
    return render(loginView, { errors: { credentials: "This username does not exist" } }, {}, 400);
    }
  
    const hashedPassword = await hashPassword(password); //run hashing func as soon as pass filled
    if (hashedPassword !== user.passwordHash) {
    return render(loginView, { errors: { credentials: "Password Invalid" } }, {}, 400);
    }

    //user + pass valid
    const headers = new Headers();
    login(headers, username);

    return redirect("/", `Welcome back, ${username}!`, headers); //sending them to index
}

export function logoutController({ request }) {
  const session = currentSession(request);
  const headers = new Headers();
  
  if (session) { //if user is logged then logthem out
    logout(headers, session.id);
  }
  
  return redirect("/", "Logged out successfully", headers); //sending them to index
}


