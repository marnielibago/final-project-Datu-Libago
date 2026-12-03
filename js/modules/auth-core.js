/* Browser-only educational authentication helpers. */
import { getUsers, saveUsers, setCurrentUser, getProfile, saveProfile, migrateLegacyData } from "./storage.js";

export const PASSWORD_RULES = {
  length: (value) => value.length >= 8,
  uppercase: (value) => /[A-Z]/.test(value),
  lowercase: (value) => /[a-z]/.test(value),
  number: (value) => /[0-9]/.test(value),
  noSpecial: (value) => /^[A-Za-z0-9]+$/.test(value),
};

export function validatePassword(value) {
  return Object.values(PASSWORD_RULES).every((rule) => rule(value));
}

export function passwordRuleResults(value) {
  return Object.entries(PASSWORD_RULES).map(([key, rule]) => ({ key, valid: rule(value) }));
}

function toHex(buffer) {
  return [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function derivePasswordHash(password, saltHex) {
  if (!window.crypto?.subtle) {
    throw new Error("Secure password hashing is unavailable. Open this project through VS Code Live Server or localhost.");
  }
  const salt = new Uint8Array(saltHex.match(/.{1,2}/g).map((part) => parseInt(part, 16)));
  const encoder = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" }, keyMaterial, 256);
  return toHex(bits);
}

function randomSalt() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return toHex(bytes);
}

export async function registerAccount({ fullName, username, email, password }) {
  const users = getUsers();
  const cleanName = fullName.trim();
  const cleanUsername = username.trim();
  const cleanEmail = email.trim().toLowerCase();

  if (!cleanName || !cleanUsername || !cleanEmail) throw new Error("Please complete all required fields.");
  if (!/^[A-Za-z0-9._-]{3,20}$/.test(cleanUsername)) throw new Error("Username must be 3–20 characters and use letters, numbers, dots, underscores, or hyphens.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) throw new Error("Enter a valid email address.");
  if (!validatePassword(password)) throw new Error("Password does not meet all requirements.");
  if (users.some((user) => user.username.toLowerCase() === cleanUsername.toLowerCase())) throw new Error("That username is already registered.");
  if (users.some((user) => user.email.toLowerCase() === cleanEmail)) throw new Error("That email address is already registered.");

  const salt = randomSalt();
  const passwordHash = await derivePasswordHash(password, salt);
  const account = {
    id: `user_${crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}_${Math.random().toString(16).slice(2)}`}`,
    username: cleanUsername,
    email: cleanEmail,
    passwordSalt: salt,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  users.push(account);
  if (!saveUsers(users)) throw new Error("Your browser storage is full. Please clear some space and try again.");
  saveProfile(account.id, { fullName: cleanName, username: cleanUsername, email: cleanEmail, phone: "", profileImage: "" });
  migrateLegacyData(account.id);
  setCurrentUser(account.id);
  return account;
}

export async function loginAccount(identity, password, remember = true) {
  const normalized = identity.trim().toLowerCase();
  const account = getUsers().find((user) => user.username.toLowerCase() === normalized || user.email.toLowerCase() === normalized);
  if (!account) throw new Error("No account was found. Check your username or email.");
  const candidate = await derivePasswordHash(password, account.passwordSalt);
  if (candidate !== account.passwordHash) throw new Error("Incorrect password. Please try again.");
  setCurrentUser(account.id, remember);
  const profile = getProfile(account.id);
  if (!profile) saveProfile(account.id, { fullName: account.username, username: account.username, email: account.email, phone: "", profileImage: "" });
  return account;
}

export async function changeAccountPassword(account, currentPassword, newPassword) {
  if (!validatePassword(newPassword)) throw new Error("New password does not meet all requirements.");
  const currentHash = await derivePasswordHash(currentPassword, account.passwordSalt);
  if (currentHash !== account.passwordHash) throw new Error("Your current password is incorrect.");
  const salt = randomSalt();
  const passwordHash = await derivePasswordHash(newPassword, salt);
  const users = getUsers();
  const index = users.findIndex((user) => user.id === account.id);
  if (index < 0) throw new Error("Account could not be found.");
  users[index] = { ...users[index], passwordSalt: salt, passwordHash };
  saveUsers(users);
}
