/* LocalStorage helpers and account-scoped data keys for Mode Match. */
export const KEYS = {
  users: "mm_users_v1",
  session: "mm_session_v1",
  inventory: "mm_inventory_v1",
};

export function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    console.warn(`Could not read ${key}; using its default value.`, error);
    return fallback;
  }
}

export function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Could not save ${key}. LocalStorage may be full.`, error);
    return false;
  }
}

export function accountKey(kind, userId) {
  return `mm_${kind}_${userId}`;
}

export function getUsers() {
  const users = readJSON(KEYS.users, []);
  return Array.isArray(users) ? users : [];
}

export function saveUsers(users) {
  return writeJSON(KEYS.users, users);
}

export function getCurrentUser() {
  const session = readJSON(KEYS.session, null);
  if (!session?.userId) return null;
  if (session.expiresAt && Date.now() > session.expiresAt) {
    localStorage.removeItem(KEYS.session);
    return null;
  }
  return getUsers().find((user) => user.id === session.userId) || null;
}

export function setCurrentUser(userId, remember = true) {
  const duration = remember ? 30 * 24 * 60 * 60 * 1000 : 8 * 60 * 60 * 1000;
  writeJSON(KEYS.session, { userId, signedInAt: new Date().toISOString(), expiresAt: Date.now() + duration });
}

export function clearCurrentUser() {
  localStorage.removeItem(KEYS.session);
}

export function getProfile(userId) {
  return readJSON(accountKey("profile", userId), null);
}

export function saveProfile(userId, profile) {
  return writeJSON(accountKey("profile", userId), profile);
}

export function getAddresses(userId) {
  const list = readJSON(accountKey("addresses", userId), []);
  return Array.isArray(list) ? list : [];
}

export function saveAddresses(userId, addresses) {
  return writeJSON(accountKey("addresses", userId), addresses);
}

export function getWishlist(userId) {
  const list = readJSON(accountKey("wishlist", userId), []);
  return Array.isArray(list) ? list : [];
}

export function saveWishlist(userId, items) {
  return writeJSON(accountKey("wishlist", userId), items);
}

export function getOrders(userId) {
  const list = readJSON(accountKey("orders", userId), []);
  return Array.isArray(list) ? list : [];
}

export function saveOrders(userId, orders) {
  return writeJSON(accountKey("orders", userId), orders);
}

export function getSettings(userId) {
  return readJSON(accountKey("settings", userId), { theme: "light", emailUpdates: true, compactView: false });
}

export function saveSettings(userId, settings) {
  return writeJSON(accountKey("settings", userId), settings);
}

export function migrateLegacyData(userId) {
  // Copy the previous single-user cart and preferences into the first new account.
  const users = getUsers();
  if (users.length !== 1) return;

  const legacyCart = readJSON("modeMatchCart", null);
  if (Array.isArray(legacyCart) && legacyCart.length && !localStorage.getItem(accountKey("cart", userId))) {
    writeJSON(accountKey("cart", userId), legacyCart);
  }

  const legacyOrder = readJSON("modeMatchLastConfirmedOrder", null);
  if (legacyOrder && !localStorage.getItem(accountKey("last_order", userId))) {
    writeJSON(accountKey("last_order", userId), legacyOrder);
    const orders = getOrders(userId);
    if (!orders.some((order) => order.placedAt === legacyOrder.placedAt)) {
      orders.unshift({ ...legacyOrder, orderNo: `MM-LEGACY-${Date.now()}`, status: "Pending" });
      saveOrders(userId, orders);
    }
  }

  const legacyTheme = localStorage.getItem("modeMatchTheme");
  if (legacyTheme && !localStorage.getItem(accountKey("settings", userId))) {
    saveSettings(userId, { ...getSettings(userId), theme: legacyTheme === "dark" ? "dark" : "light" });
  }

  // Retain old values as a recovery copy; the new app no longer reads them.
}

export function deleteAccountData(userId) {
  ["profile", "addresses", "wishlist", "orders", "settings", "cart", "last_order"].forEach((kind) => {
    localStorage.removeItem(accountKey(kind, userId));
  });
  const users = getUsers().filter((user) => user.id !== userId);
  saveUsers(users);
  // Remove single-user values left by the previous version after an account is explicitly deleted.
  ["modeMatchUsername", "modeMatchCart", "modeMatchLastConfirmedOrder", "modeMatchTheme"].forEach((key) => localStorage.removeItem(key));
  clearCurrentUser();
}

export function exportAccountData(userId) {
  const user = getUsers().find((item) => item.id === userId);
  return {
    exportedAt: new Date().toISOString(),
    account: user ? { id: user.id, username: user.username, email: user.email, createdAt: user.createdAt } : null,
    profile: getProfile(userId),
    addresses: getAddresses(userId),
    wishlist: getWishlist(userId),
    orders: getOrders(userId),
    settings: getSettings(userId),
  };
}
