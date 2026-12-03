import { getCurrentUser } from "./modules/storage.js";
import { registerAccount, loginAccount, passwordRuleResults } from "./modules/auth-core.js";

const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const errorBox = document.getElementById("auth-message");

if (getCurrentUser()) window.location.replace("index.html");

function setMode(mode) {
  const isLogin = mode === "login";
  document.getElementById("login-panel").hidden = !isLogin;
  document.getElementById("register-panel").hidden = isLogin;
  document.querySelectorAll("[data-auth-tab]").forEach((button) => {
    button.classList.toggle("active", button.dataset.authTab === mode);
    button.setAttribute("aria-selected", String(button.dataset.authTab === mode));
  });
  errorBox.textContent = "";
  errorBox.classList.remove("success-message");
}

document.addEventListener("click", (event) => {
  const tab = event.target.closest("[data-auth-tab]");
  if (tab) setMode(tab.dataset.authTab);
  const toggle = event.target.closest("[data-toggle-password]");
  if (toggle) {
    const field = document.getElementById(toggle.dataset.togglePassword);
    const visible = field.type === "text";
    field.type = visible ? "password" : "text";
    toggle.textContent = visible ? "Show" : "Hide";
  }
});

function updatePasswordChecklist(value) {
  passwordRuleResults(value).forEach(({ key, valid }) => {
    const item = document.querySelector(`[data-password-rule="${key}"]`);
    if (!item) return;
    item.classList.toggle("rule-valid", valid);
    item.querySelector("span").textContent = valid ? "✓" : "○";
  });
}

document.getElementById("register-password")?.addEventListener("input", (event) => updatePasswordChecklist(event.target.value));

registerForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  errorBox.textContent = "";
  const data = new FormData(registerForm);
  const password = String(data.get("password") || "");
  const confirm = String(data.get("confirmPassword") || "");
  if (password !== confirm) {
    errorBox.textContent = "Your passwords do not match.";
    return;
  }
  const submit = registerForm.querySelector("button[type=submit]");
  submit.disabled = true;
  submit.textContent = "Creating account…";
  try {
    await registerAccount({
      fullName: data.get("fullName"),
      username: data.get("username"),
      email: data.get("email"),
      password,
    });
    errorBox.classList.add("success-message");
    errorBox.textContent = "Account created. Opening Mode Match…";
    window.location.href = "index.html";
  } catch (error) {
    errorBox.textContent = error.message || "Unable to create your account.";
  } finally {
    submit.disabled = false;
    submit.textContent = "Create Account";
  }
});

loginForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  errorBox.textContent = "";
  const data = new FormData(loginForm);
  const submit = loginForm.querySelector("button[type=submit]");
  submit.disabled = true;
  submit.textContent = "Signing in…";
  try {
    await loginAccount(String(data.get("identity") || ""), String(data.get("password") || ""), data.get("remember") === "on");
    window.location.href = "index.html";
  } catch (error) {
    errorBox.textContent = error.message || "Unable to sign in.";
  } finally {
    submit.disabled = false;
    submit.textContent = "Login";
  }
});

setMode("login");
