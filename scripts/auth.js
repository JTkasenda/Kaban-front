import { signIn, signUp } from "../data/auth.js";

document.querySelector("#signin-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const result = await signIn(email, password);
  if (result.success) {
    console.log("User data:", result.data);
    localStorage.setItem("userData", JSON.stringify(result.data));
    window.location.href = "dashboard.html";
  } else {
    alert("Sign-up failed: " + (result.data?.message || result.error));
  }
});

document.querySelector("#signup-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("signup-name").value;
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;
  const password_confirmation =
    document.getElementById("confirm-password").value;

  const result = await signUp(name, email, password, password_confirmation);
  if (result.success) {
    console.log("User data:", result.data);
    localStorage.setItem("userData", JSON.stringify(result.data));
    window.location.href = "dashboard.html";
  } else {
    alert("Sign-up failed: " + (result.data?.message || result.error));
  }
});
