import { supabase } from "./supabaseClient.js";

export function setupAuthForms() {
  document.getElementById("login-form").addEventListener("submit", login);
  document.getElementById("register-form").addEventListener("submit", register);
}

async function login(e) {
  e.preventDefault();
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return alert("Login failed: " + error.message);
  alert("Welcome back!");
}

async function register(e) {
  e.preventDefault();
  const email = document.getElementById("register-email").value;
  const password = document.getElementById("register-password").value;
  const confirm = document.getElementById("confirm-password").value;
  if (password !== confirm) return alert("Passwords do not match");

  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) return alert("Signup failed: " + error.message);
  alert("Account created! Check your email for verification.");
}
