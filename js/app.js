/* ==========================================
   MODE MATCH - MAIN JAVASCRIPT
   This file controls navigation, shopping,
   outfit building, settings, and checkout.
========================================== */

/* ==========================================
   1. PRODUCT DATA
   These are the clothing items used by the app.
   The project uses real JPG clothing photos
   already included in the images folder.
========================================== */
import { products } from "./data/products.js";
import {
  KEYS, accountKey, readJSON, writeJSON, getCurrentUser, getUsers, saveUsers,
  getProfile, saveProfile, getAddresses, saveAddresses, getWishlist, saveWishlist,
  getOrders, saveOrders, getSettings, saveSettings, clearCurrentUser, deleteAccountData,
  exportAccountData,
} from "./modules/storage.js";
import { changeAccountPassword } from "./modules/auth-core.js";

const signedInUser = getCurrentUser();
if (!signedInUser) window.location.replace("app.html");
const ACTIVE_USER_ID = signedInUser?.id || "no-session";
const CART_STORAGE_KEY = accountKey("cart", ACTIVE_USER_ID);
const LAST_ORDER_STORAGE_KEY = accountKey("last_order", ACTIVE_USER_ID);
let selectedCheckoutAddressId = "";



/* ==========================================
   INVENTORY STORAGE
   Product stock is saved after a confirmed order.
   Adding an item to the cart does not reserve or reduce stock.
========================================== */
const INVENTORY_STORAGE_KEY = KEYS.inventory;

function loadInventory() {
  let savedInventory = {};

  try {
    const currentInventory = localStorage.getItem(INVENTORY_STORAGE_KEY);
    const legacyInventory = localStorage.getItem("modeMatchInventory");
    savedInventory = JSON.parse(currentInventory || legacyInventory || "{}");
  } catch (error) {
    console.warn("Saved inventory could not be loaded. Using default stock.", error);
  }

  products.forEach(function (product) {
    const savedStock = savedInventory && savedInventory[product.id];
    if (Number.isInteger(savedStock) && savedStock >= 0) {
      product.stock = savedStock;
    }
  });
}

function saveInventory() {
  const inventory = {};
  products.forEach(function (product) {
    inventory[product.id] = product.stock;
  });
  return writeJSON(INVENTORY_STORAGE_KEY, inventory);
}

loadInventory();

/* ==========================================
   2. APP STATE
   Data here controls the current session.
========================================== */
let cart = readJSON(CART_STORAGE_KEY, []);
let lastConfirmedOrder = null;

// Keep the most recently completed order separate from the active cart.
// This allows the confirmation screen to be restored after navigating away
// from Checkout or refreshing the browser.
try {
  lastConfirmedOrder = readJSON(LAST_ORDER_STORAGE_KEY, null);
} catch (error) {
  console.warn("Saved order confirmation could not be loaded.", error);
  lastConfirmedOrder = null;
}

let selectedOutfit = {
  tops: null,
  bottoms: null,
  outerwear: null,
  accessories: null,
};
let selectedProductId = null;
let selectedProductColor = {};
let selectedProductSize = {};
let currentLookbookTab = "ideas";
let currentCartTab = "cart";

/* ==========================================
   3. BASIC HELPERS
========================================== */
function formatPrice(price) {
  return Number(price).toLocaleString("en-PH");
}

function getProduct(id) {
  return products.find(function (product) {
    return product.id === Number(id);
  });
}

function saveCart() {
  return writeJSON(CART_STORAGE_KEY, cart);
}

function getCartQuantity(productId) {
  return cart.reduce(function (total, item) {
    return total + (item.id === Number(productId) ? Number(item.quantity) || 0 : 0);
  }, 0);
}

function getCartStockIssues() {
  const requestedQuantities = {};

  cart.forEach(function (item) {
    const productId = Number(item.id);
    requestedQuantities[productId] =
      (requestedQuantities[productId] || 0) + (Number(item.quantity) || 0);
  });

  return Object.keys(requestedQuantities)
    .map(function (productId) {
      const product = getProduct(productId);
      const requested = requestedQuantities[productId];

      if (!product) {
        return {
          productName: "An unavailable product",
          requested: requested,
          available: 0,
        };
      }

      if (requested > product.stock) {
        return {
          productName: product.name,
          requested: requested,
          available: product.stock,
        };
      }

      return null;
    })
    .filter(Boolean);
}

function getProductColor(product) {
  return selectedProductColor[product.id] || product.colors[0];
}

function getProductImage(product) {
  return product.image;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.modeMatchToastTimer);
  window.modeMatchToastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2200);
}

/* ==========================================
   4. SIGNED-IN ACCOUNT HELPERS
========================================== */
function currentProfile() {
  return getProfile(ACTIVE_USER_ID) || {
    fullName: signedInUser?.username || "Customer", username: signedInUser?.username || "",
    email: signedInUser?.email || "", phone: "", profileImage: "",
  };
}

function loadUsername() {
  const profile = currentProfile();
  const name = profile.fullName || profile.username || signedInUser?.username || "Customer";
  const welcome = document.getElementById("welcome-name");
  if (welcome) welcome.textContent = `Hi, ${name.split(" ")[0]}`;
  const avatar = profile.profileImage || "assets/brand/default-avatar.svg";
  const headerAvatar = document.getElementById("header-avatar");
  if (headerAvatar) headerAvatar.src = avatar;
  renderProfile();
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;",
  })[character]);
}

function addressLine(address) {
  if (!address) return "No delivery address saved";
  return [address.house, address.street, address.barangay, address.city, address.province, address.postalCode]
    .filter(Boolean).join(", ");
}

function getDefaultAddress() {
  const addresses = getAddresses(ACTIVE_USER_ID);
  return addresses.find((address) => address.id === selectedCheckoutAddressId)
    || addresses.find((address) => address.isDefault) || addresses[0] || null;
}

/* ==========================================
   PROFILE, ADDRESS BOOK, WISHLIST, ORDERS
========================================== */
function renderProfile() {
  const container = document.getElementById("profile-content");
  if (!container) return;
  const profile = currentProfile();
  const addresses = getAddresses(ACTIVE_USER_ID);
  const picture = profile.profileImage || "assets/brand/default-avatar.svg";

  container.innerHTML = `
    <section class="profile-card profile-identity-card">
      <div class="profile-identity">
        <img class="profile-photo" src="${picture}" alt="Your profile picture">
        <div><span class="eyebrow">CUSTOMER ACCOUNT</span><h2>${escapeHtml(profile.fullName || profile.username)}</h2><p>${escapeHtml(profile.email)}</p></div>
      </div>
      <label class="secondary-button upload-picture-button" for="profile-picture-input">Change Profile Picture</label>
      <input id="profile-picture-input" type="file" accept="image/png,image/jpeg,image/webp" hidden>
    </section>

    <section class="profile-card">
      <div class="card-heading"><div><span class="eyebrow">ACCOUNT DETAILS</span><h2>Personal information</h2></div><span class="soft-tag">Editable</span></div>
      <form id="profile-form" class="profile-form-grid">
        <label>Full name<input name="fullName" type="text" value="${escapeHtml(profile.fullName)}" maxlength="80" required></label>
        <label>Username<input name="username" type="text" value="${escapeHtml(profile.username)}" maxlength="20" required></label>
        <label>Email address<input name="email" type="email" value="${escapeHtml(profile.email)}" required></label>
        <label>Mobile number<input name="phone" type="tel" value="${escapeHtml(profile.phone)}" placeholder="09XXXXXXXXX" inputmode="tel"><small>Required before placing an order.</small></label>
        <div class="form-action-row"><button type="submit" class="primary-button">Save Profile</button></div>
      </form>
    </section>

    <section class="profile-card address-book-card">
      <div class="card-heading"><div><span class="eyebrow">DELIVERY DETAILS</span><h2>Address book</h2><p>Save Home, Work, and other delivery locations.</p></div><span class="soft-tag">${addresses.length} saved</span></div>
      <div class="address-grid">
        ${addresses.length ? addresses.map((address) => `
          <article class="address-card ${address.isDefault ? "default-address" : ""}">
            <div class="address-card-head"><strong>${escapeHtml(address.label)}</strong>${address.isDefault ? '<span class="default-pill">Default</span>' : ""}</div>
            <strong>${escapeHtml(address.recipient)}</strong>
            <p>${escapeHtml(addressLine(address))}</p>
            ${address.landmark ? `<small>Landmark: ${escapeHtml(address.landmark)}</small>` : ""}
            <div class="address-actions">
              <button class="small-button" data-address-edit="${address.id}">Edit</button>
              ${!address.isDefault ? `<button class="small-button" data-address-default="${address.id}">Set Default</button>` : ""}
              <button class="remove-button" data-address-delete="${address.id}">Delete</button>
            </div>
          </article>`).join("") : '<div class="empty-inline"><strong>No saved delivery addresses yet.</strong><p>Add an address so you can check out your items.</p></div>'}
      </div>
      <div class="address-form-wrap">
        <h3 id="address-form-title">Add a delivery address</h3>
        <form id="address-form" class="profile-form-grid address-form-grid">
          <input type="hidden" name="addressId" id="address-id">
          <label>Address label<select name="label" required><option value="Home">Home</option><option value="Work">Work</option><option value="Other">Other</option></select></label>
          <label>Recipient name<input name="recipient" type="text" required placeholder="Person receiving the order"></label>
          <label>House / Unit / Building<input name="house" type="text" required placeholder="House or unit number"></label>
          <label>Street / Subdivision<input name="street" type="text" required placeholder="Street name"></label>
          <label>Barangay<input name="barangay" type="text" required></label>
          <label>City / Municipality<input name="city" type="text" required></label>
          <label>Province<input name="province" type="text" required></label>
          <label>Postal code<input name="postalCode" type="text" required inputmode="numeric"></label>
          <label class="full-span">Landmark (optional)<input name="landmark" type="text" placeholder="Nearby landmark"></label>
          <label class="checkbox-label full-span"><input name="isDefault" type="checkbox"> Set as my default delivery address</label>
          <div class="form-action-row"><button type="submit" class="primary-button">Save Address</button><button type="reset" class="secondary-button" id="cancel-address-edit">Clear Form</button></div>
        </form>
      </div>
    </section>`;
}

function fillAddressForm(addressId) {
  const address = getAddresses(ACTIVE_USER_ID).find((item) => item.id === addressId);
  const form = document.getElementById("address-form");
  if (!address || !form) return;
  Object.entries(address).forEach(([key, value]) => {
    const field = form.elements.namedItem(key);
    if (field) {
      if (field.type === "checkbox") field.checked = Boolean(value);
      else field.value = value ?? "";
    }
  });
  document.getElementById("address-id").value = address.id;
  document.getElementById("address-form-title").textContent = `Edit ${address.label} address`;
  form.scrollIntoView({ behavior: "smooth", block: "center" });
}

function compressProfileImage(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const maxSide = 420;
      const ratio = Math.min(1, maxSide / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.width * ratio);
      canvas.height = Math.round(image.height * ratio);
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(objectUrl);
      resolve(canvas.toDataURL("image/jpeg", 0.78));
    };
    image.onerror = () => { URL.revokeObjectURL(objectUrl); reject(new Error("Invalid image.")); };
    image.src = objectUrl;
  });
}

function toggleWishlist(productId) {
  const id = Number(productId);
  const wishlist = getWishlist(ACTIVE_USER_ID);
  const exists = wishlist.includes(id);
  saveWishlist(ACTIVE_USER_ID, exists ? wishlist.filter((item) => item !== id) : [...wishlist, id]);
  updateCartCount();
  renderShop();
  if (selectedProductId !== null) renderProductDetails();
  if (document.getElementById("page-wishlist")?.classList.contains("active-page")) renderWishlist();
  showToast(exists ? "Removed from your wishlist." : "Added to your wishlist.");
}

function renderWishlist() {
  const container = document.getElementById("wishlist-content");
  if (!container) return;
  const savedIds = getWishlist(ACTIVE_USER_ID);
  const savedProducts = savedIds.map(getProduct).filter(Boolean);
  if (!savedProducts.length) {
    container.innerHTML = `<div class="empty-state"><div class="empty-state-icon">♡</div><h2>Your wishlist is empty.</h2><p>Tap the heart on a product to keep it here.</p><button class="primary-button" data-page="lookbook">Browse Products</button></div>`;
    return;
  }
  container.innerHTML = savedProducts.map((product) => `
    <article class="product-card">
      <div class="product-image-wrap"><img src="${product.image}" alt="${escapeHtml(product.name)}"><button class="favorite-button is-favorite" data-favorite="${product.id}" aria-label="Remove from wishlist">♥</button></div>
      <div class="product-info"><span class="product-category">${escapeHtml(product.category)}</span><h3>${escapeHtml(product.name)}</h3><p class="product-price">₱${formatPrice(product.price)}</p><span class="stock-label ${product.stock <= 0 ? "out-of-stock" : ""}">${product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</span><div class="product-actions"><button class="primary-button" data-view-product="${product.id}">View Product</button><button class="outfit-button" data-add-cart="${product.id}" ${product.stock <= 0 ? "disabled" : ""}>Add to Cart</button></div></div>
    </article>`).join("");
}

const ORDER_STATUSES = ["Pending", "Processing", "Shipped", "Delivered"];
function renderOrders() {
  const container = document.getElementById("orders-content");
  if (!container) return;
  const orders = getOrders(ACTIVE_USER_ID).slice().sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt));
  if (!orders.length) {
    container.innerHTML = `<div class="empty-state"><div class="empty-state-icon">▤</div><h2>No orders yet.</h2><p>Your completed demo purchases will appear here.</p><button class="primary-button" data-page="lookbook">Start Shopping</button></div>`;
    return;
  }
  container.innerHTML = orders.map((order) => {
    const currentStep = Math.max(0, ORDER_STATUSES.indexOf(order.status || "Pending"));
    return `<article class="order-card">
      <div class="order-card-top"><div><span class="eyebrow">ORDER ${escapeHtml(order.orderNo || "MODE MATCH")}</span><h3>${new Date(order.placedAt).toLocaleString("en-PH", { dateStyle: "medium", timeStyle: "short" })}</h3></div><span class="status-pill status-${String(order.status || "Pending").toLowerCase()}">${escapeHtml(order.status || "Pending")}</span></div>
      <div class="order-product-list">${(order.items || []).map((item) => `<div class="order-product-row"><img src="${item.image}" alt="${escapeHtml(item.name)}"><div><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.color || "Default")} ${item.size ? `· ${escapeHtml(item.size)}` : ""} · Qty ${item.quantity}</small></div><b>₱${formatPrice(item.lineTotal)}</b></div>`).join("")}</div>
      <div class="order-progress">${ORDER_STATUSES.map((status, index) => `<div class="progress-step ${index <= currentStep ? "done" : ""}"><span></span><small>${status}</small></div>`).join("")}</div>
      <div class="order-bottom"><div><span>Deliver to</span><strong>${escapeHtml(order.deliveryAddress?.label || "Address")}: ${escapeHtml(order.deliveryAddress ? addressLine(order.deliveryAddress) : "Not recorded")}</strong><small>${escapeHtml(order.phone || "")}</small></div><div class="order-total"><span>Total</span><strong>₱${formatPrice(order.total || 0)}</strong></div></div>
      ${currentStep < ORDER_STATUSES.length - 1 ? `<button class="secondary-button advance-order-button" data-order-advance="${escapeHtml(order.orderNo)}">Advance demo status to ${ORDER_STATUSES[currentStep + 1]}</button>` : `<p class="delivered-note">This demo order is marked as delivered.</p>`}
    </article>`;
  }).join("");
}

function advanceOrderStatus(orderNo) {
  const orders = getOrders(ACTIVE_USER_ID);
  const order = orders.find((item) => item.orderNo === orderNo);
  if (!order) return;
  const step = ORDER_STATUSES.indexOf(order.status || "Pending");
  if (step < ORDER_STATUSES.length - 1) order.status = ORDER_STATUSES[step + 1];
  saveOrders(ACTIVE_USER_ID, orders);
  if (lastConfirmedOrder?.orderNo === orderNo) {
    lastConfirmedOrder = order;
    writeJSON(LAST_ORDER_STORAGE_KEY, order);
  }
  renderOrders();
  showToast(`Order status updated: ${order.status}.`);
}

function renderSettings() {
  const container = document.getElementById("settings-content");
  if (!container) return;
  const settings = getSettings(ACTIVE_USER_ID);
  const account = getUsers().find((user) => user.id === ACTIVE_USER_ID);
  container.innerHTML = `
    <section class="settings-card"><div class="card-heading"><div><span class="eyebrow">APPEARANCE</span><h2>Display preferences</h2><p>Choose how Mode Match looks on this browser.</p></div></div>
      <div class="setting-row"><div><h3>Theme</h3><p>Switch between light and dark mode.</p></div><div class="theme-switch"><button class="theme-button ${settings.theme === "light" ? "active" : ""}" data-theme="light">Light</button><button class="theme-button ${settings.theme === "dark" ? "active" : ""}" data-theme="dark">Dark</button></div></div>
      <div class="setting-row"><div><h3>Compact product cards</h3><p>Use a tighter product grid with less spacing.</p></div><label class="switch-control"><input id="settings-compact-view" type="checkbox" ${settings.compactView ? "checked" : ""}><span></span></label></div>
    </section>
    <section class="settings-card"><div class="card-heading"><div><span class="eyebrow">SHOPPING PREFERENCES</span><h2>Notifications</h2><p>These are local demo preferences only; no email is sent.</p></div></div>
      <div class="setting-row"><div><h3>Shopping updates</h3><p>Keep the preference enabled for future app notifications.</p></div><label class="switch-control"><input id="settings-email-updates" type="checkbox" ${settings.emailUpdates !== false ? "checked" : ""}><span></span></label></div>
    </section>
    <section class="settings-card"><div class="card-heading"><div><span class="eyebrow">ACCOUNT SECURITY</span><h2>Change password</h2><p>Use your current password to set a new one.</p></div></div>
      <form id="change-password-form" class="profile-form-grid"><label>Current password<input name="currentPassword" type="password" autocomplete="current-password" required></label><label>New password<input name="newPassword" type="password" autocomplete="new-password" required></label><label>Confirm new password<input name="confirmPassword" type="password" autocomplete="new-password" required></label><div class="password-hint full-span">At least 8 characters, uppercase and lowercase letters, and a number. Letters and numbers only.</div><div class="form-action-row"><button class="primary-button" type="submit">Update Password</button></div></form>
    </section>
    <section class="settings-card"><div class="card-heading"><div><span class="eyebrow">YOUR LOCAL DATA</span><h2>Data management</h2><p>Export a backup before clearing your browser data.</p></div></div>
      <div class="setting-row"><div><h3>Export my data</h3><p>Download your profile, addresses, wishlist, orders, and settings as JSON.</p></div><button id="export-account-data" class="secondary-button">Export JSON</button></div>
      <div class="setting-row"><div><h3>Restore preferences</h3><p>Return theme and display options to their defaults.</p></div><button id="reset-preferences" class="secondary-button">Reset</button></div>
    </section>
    <section class="settings-card danger-settings"><div class="card-heading"><div><span class="eyebrow">ACCOUNT MANAGEMENT</span><h2>Delete account</h2><p>This removes your account profile, addresses, cart, wishlist, orders, and preferences from this browser. Shared store inventory remains unchanged.</p></div></div><button id="delete-account-button" class="danger-button">Permanently Delete Account</button></section>
    <p class="settings-footnote">Signed in as ${escapeHtml(account?.username || "customer")}. Mode Match is an educational LocalStorage demo and does not use a server account.</p>`;
}

function exportMyData() {
  const data = exportAccountData(ACTIVE_USER_ID);
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url; anchor.download = `mode-match-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("Your account backup has been downloaded.");
}

function resetPreferences() {
  saveSettings(ACTIVE_USER_ID, { theme: "light", emailUpdates: true, compactView: false });
  applyTheme("light"); document.body.classList.remove("compact-view"); renderSettings();
  showToast("Preferences restored to defaults.");
}

function permanentlyDeleteAccount() {
  const confirmed = window.confirm("Permanently delete this account and its saved profile, addresses, cart, wishlist, and orders from this browser?");
  if (!confirmed) return;
  deleteAccountData(ACTIVE_USER_ID);
  window.location.href = "app.html";
}

/* ==========================================
   5. PAGE NAVIGATION
   The app uses pages instead of scrolling.
========================================== */
function showPage(pageName) {
  document.querySelectorAll(".app-page").forEach(function (page) {
    page.classList.remove("active-page");
  });

  const target = document.getElementById("page-" + pageName);
  if (target) target.classList.add("active-page");

  document.querySelectorAll("[data-page]").forEach(function (button) {
    if (button.classList.contains("nav-button")) {
      button.classList.toggle("active", button.dataset.page === pageName);
    }
  });

  if (pageName === "lookbook") {
    switchLookbookTab(currentLookbookTab);
  }

  if (pageName === "builder") {
    renderBuilderProducts();
    renderSelectedOutfit();
  }

  if (pageName === "cart") {
    renderCart();
    if (currentCartTab === "checkout") renderCheckout();
  }
  if (pageName === "profile") renderProfile();
  if (pageName === "wishlist") renderWishlist();
  if (pageName === "orders") renderOrders();
  if (pageName === "settings") renderSettings();

  document.querySelector(".account-menu")?.classList.remove("menu-open");
  window.scrollTo(0, 0);
}

/* ==========================================
   6. LOOKBOOK TABS
========================================== */
function switchLookbookTab(tabName) {
  currentLookbookTab = tabName;

  document.querySelectorAll("[data-lookbook-tab]").forEach(function (button) {
    button.classList.toggle("active", button.dataset.lookbookTab === tabName);
  });

  document
    .getElementById("lookbook-ideas")
    .classList.toggle("active-tab-panel", tabName === "ideas");
  document
    .getElementById("lookbook-shop")
    .classList.toggle("active-tab-panel", tabName === "shop");
}

/* ==========================================
   7. SHOP FILTERS
========================================== */
function getFilteredProducts() {
  const search = document
    .getElementById("search-input")
    .value.trim()
    .toLowerCase();
  const gender = document.getElementById("gender-filter").value;
  const category = document.getElementById("category-filter").value;
  const style = document.getElementById("style-filter").value;

  return products.filter(function (product) {
    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);
    const matchesGender = gender === "all" || product.gender.includes(gender);
    const matchesCategory = category === "all" || product.category === category;
    const matchesStyle = style === "all" || product.style === style;

    return matchesSearch && matchesGender && matchesCategory && matchesStyle;
  });
}

function renderShop() {
  const grid = document.getElementById("lookbook-grid");
  const filteredProducts = getFilteredProducts();

  grid.innerHTML = "";

  document.getElementById("product-result-count").textContent =
    filteredProducts.length + " product(s) found";

  if (filteredProducts.length === 0) {
    grid.innerHTML =
      "<div class='empty-message'><h3>No products found</h3><p>Try another search or filter.</p></div>";
    return;
  }

  filteredProducts.forEach(function (product) {
    const selectedColor = getProductColor(product);
    const outOfStock = product.stock <= 0;

    grid.innerHTML += `
            <article class="product-card">
                <div class="product-image-wrap">
                    <img src="${getProductImage(product)}" alt="${product.name}">
                    <button class="favorite-button ${getWishlist(ACTIVE_USER_ID).includes(product.id) ? "is-favorite" : ""}" data-favorite="${product.id}" aria-label="Toggle ${escapeHtml(product.name)} favorite">${getWishlist(ACTIVE_USER_ID).includes(product.id) ? "♥" : "♡"}</button>
                </div>
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3>${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <p class="product-price">₱${formatPrice(product.price)}</p>
                    <span class="stock-label ${outOfStock ? "out-of-stock" : ""}">
                        ${outOfStock ? "Out of Stock" : "In Stock: " + product.stock}
                    </span>
                    <label class="product-color-label">Color</label>
                    <select class="product-color-select" data-color-product="${product.id}">
                        ${product.colors
                          .map(function (color) {
                            return `<option value="${color}" ${color === selectedColor ? "selected" : ""}>${color.charAt(0).toUpperCase() + color.slice(1)}</option>`;
                          })
                          .join("")}
                    </select>
                    <div class="product-actions">
                        <button class="primary-button" data-view-product="${product.id}">View Product</button>
                        <button class="outfit-button" data-add-outfit="${product.id}">Add to Outfit</button>
                    </div>
                </div>
            </article>
        `;
  });
}

/* ==========================================
   8. PRODUCT DETAILS
========================================== */
function openProductDetails(productId) {
  const product = getProduct(productId);
  if (!product) return;

  selectedProductId = product.id;
  selectedProductColor[product.id] =
    selectedProductColor[product.id] || product.colors[0];

  if (product.sizes.length > 0) {
    selectedProductSize[product.id] =
      selectedProductSize[product.id] || product.sizes[0];
  }

  renderProductDetails();
  showPage("product");
}

function renderProductDetails() {
  const product = getProduct(selectedProductId);
  if (!product) return;

  const color = getProductColor(product);
  const size = selectedProductSize[product.id] || "";
  const outOfStock = product.stock <= 0;

  document.getElementById("product-details").innerHTML = `
        <div class="product-detail-image">
            <img src="${getProductImage(product)}" alt="${product.name}">
        </div>
        <div class="detail-info">
            <span class="product-category">${product.category}</span>
            <h1>${product.name}</h1>
            <p class="detail-price">₱${formatPrice(product.price)}</p>
            <p class="detail-description">${product.description}</p>

            <span class="option-label">Color</span>
            <div class="swatches">
                ${product.colors
                  .map(function (itemColor) {
                    return `<button class="swatch-button ${itemColor === color ? "active" : ""}" data-detail-color="${itemColor}">${itemColor.charAt(0).toUpperCase() + itemColor.slice(1)}</button>`;
                  })
                  .join("")}
            </div>

            ${
              product.sizes.length
                ? `
                <span class="option-label">Size</span>
                <div class="size-buttons">
                    ${product.sizes
                      .map(function (itemSize, index) {
                        const unavailable =
                          product.stock <= 0 ||
                          (product.stock === 1 &&
                            index === product.sizes.length - 1);
                        return `<button class="size-button ${itemSize === size ? "active" : ""}" data-detail-size="${itemSize}" ${unavailable ? "disabled" : ""}>${itemSize}</button>`;
                      })
                      .join("")}
                </div>
            `
                : ""
            }

            <button id="open-size-guide" class="small-button" style="margin-top:14px;">View Size Guide</button>

            <p class="stock-label ${outOfStock ? "out-of-stock" : ""}" style="margin-top:18px;">
                ${outOfStock ? "Out of Stock" : "Available stock: " + product.stock}
            </p>

            <div class="detail-actions">
                <button class="secondary-button detail-favorite ${getWishlist(ACTIVE_USER_ID).includes(product.id) ? "is-favorite" : ""}" data-favorite="${product.id}">${getWishlist(ACTIVE_USER_ID).includes(product.id) ? "♥ Saved" : "♡ Save to Wishlist"}</button>
                <button class="primary-button" data-detail-add-cart="${product.id}" ${outOfStock ? "disabled" : ""}>
                    ${outOfStock ? "Unavailable" : "Add to Cart"}
                </button>
                <button class="secondary-button" data-detail-add-outfit="${product.id}" ${outOfStock ? "disabled" : ""}>Add to Outfit</button>
            </div>
        </div>
    `;
}

/* ==========================================
   9. OUTFIT BUILDER
   The selected outfit stays on the left.
========================================== */
function addToOutfit(productId) {
  const product = getProduct(productId);
  if (!product) return;
  if (product.stock <= 0) {
    showToast("This product is out of stock.");
    return;
  }

  selectedOutfit[product.category] = {
    id: product.id,
    color: getProductColor(product),
  };

  showPage("builder");
  showToast(product.name + " selected for your outfit.");
}

function renderBuilderProducts() {
  const container = document.getElementById("styling-products");
  const category = document.getElementById("builder-category").value;

  const list = products.filter(function (product) {
    return category === "all" || product.category === category;
  });

  container.innerHTML = "";

  if (!list.length) {
    container.innerHTML =
      "<div class='empty-message'>No products available in this category.</div>";
    return;
  }

  list.forEach(function (product) {
    const selected =
      selectedOutfit[product.category] &&
      selectedOutfit[product.category].id === product.id;
    const outOfStock = product.stock <= 0;
    container.innerHTML += `
            <article class="builder-product">
                <img src="${product.image}" alt="${product.name}">
                <div class="builder-product-content">
                    <h3>${product.name}</h3>
                    <p>₱${formatPrice(product.price)}</p>
                    <p class="stock-label ${outOfStock ? "out-of-stock" : ""}">
                        ${outOfStock ? "Out of Stock" : "Available stock: " + product.stock}
                    </p>
                    <button class="${selected ? "selected" : ""}" data-add-outfit="${product.id}" ${outOfStock ? "disabled" : ""}>
                        ${outOfStock ? "Unavailable" : selected ? "Selected ✓" : "Select Item"}
                    </button>
                </div>
            </article>
        `;
  });
}

function renderSelectedOutfit() {
  const container = document.getElementById("selected-outfit-list");
  const categories = ["tops", "bottoms", "outerwear", "accessories"];
  let total = 0;
  let count = 0;

  container.innerHTML = "";

  categories.forEach(function (category) {
    const selection = selectedOutfit[category];

    if (!selection) {
      container.innerHTML += `
                <div class="selected-item">
                    <div></div>
                    <div><h4>${category.charAt(0).toUpperCase() + category.slice(1)}</h4><p>Not selected</p></div>
                </div>
            `;
      return;
    }

    const product = getProduct(selection.id);
    if (!product) return;

    count++;
    total += product.price;

    container.innerHTML += `
            <div class="selected-item">
                <img src="${product.image}" alt="${product.name}">
                <div>
                    <h4>${product.name}</h4>
                    <p>${category} · ${selection.color}</p>
                    <p>₱${formatPrice(product.price)}</p>
                </div>
                <button class="remove-item" data-remove-outfit="${category}">Remove</button>
            </div>
        `;
  });

  document.getElementById("outfit-total").textContent =
    "₱" + formatPrice(total);
  document.getElementById("builder-checkout").disabled = count === 0;
}

function clearOutfit() {
  selectedOutfit = {
    tops: null,
    bottoms: null,
    outerwear: null,
    accessories: null,
  };
  renderSelectedOutfit();
  renderBuilderProducts();
}

function checkoutOutfit() {
  const categories = ["tops", "bottoms", "outerwear", "accessories"];
  let added = 0;
  const unavailable = [];

  categories.forEach(function (category) {
    const selection = selectedOutfit[category];
    if (!selection) return;

    const product = getProduct(selection.id);
    if (!product || getCartQuantity(product.id) >= product.stock) {
      unavailable.push(product ? product.name : "Unavailable item");
      return;
    }

    const size = product.sizes[0] || "";
    const existing = cart.find(function (item) {
      return (
        item.id === product.id &&
        item.color === selection.color &&
        item.size === size
      );
    });

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        color: selection.color,
        size: size,
        quantity: 1,
      });
    }
    added++;
  });

  if (added === 0) {
    showToast(
      unavailable.length
        ? "No selected outfit items have additional stock available."
        : "Select an outfit item first.",
    );
    return;
  }

  saveCart();
  updateCartCount();
  showPage("cart");
  currentCartTab = "cart";
  switchCartTab("cart");

  const message = added + " outfit item(s) added to your cart.";
  showToast(
    unavailable.length
      ? message + " Some unavailable items were skipped."
      : message,
  );
}

/* ==========================================
   10. CART
   The cart only preserves/reviews items.
========================================== */
function addToCart(productId, color, size) {
  const product = getProduct(productId);
  if (!product || product.stock <= 0) {
    showToast("This product is out of stock.");
    return;
  }

  const chosenColor = color || getProductColor(product);
  const chosenSize = product.sizes.length
    ? size || selectedProductSize[product.id] || product.sizes[0]
    : "";

  const existing = cart.find(function (item) {
    return (
      item.id === product.id &&
      item.color === chosenColor &&
      item.size === chosenSize
    );
  });

  if (getCartQuantity(product.id) >= product.stock) {
    showToast("You have reached the available stock.");
    return;
  }

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      color: chosenColor,
      size: chosenSize,
      quantity: 1,
    });
  }

  saveCart();
  updateCartCount();
  showToast(product.name + " added to cart.");
}

function updateCartCount() {
  const count = cart.reduce(function (sum, item) {
    return sum + item.quantity;
  }, 0);
  document.getElementById("cart-count").textContent = count;
  const wishlistCount = document.getElementById("wishlist-count");
  if (wishlistCount) wishlistCount.textContent = getWishlist(ACTIVE_USER_ID).length;
}

function cartTotals() {
  const subtotal = cart.reduce(function (sum, item) {
    const product = getProduct(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const delivery = subtotal > 0 ? 100 : 0;
  return { subtotal: subtotal, delivery: delivery, total: subtotal + delivery };
}

function renderCart() {
  const panel = document.getElementById("cart-panel");
  const totals = cartTotals();
  if (!cart.length) {
    panel.innerHTML = `
      <div class="empty-state cart-empty">
        <div class="empty-state-icon">♡</div>
        <h2>Your shopping bag is waiting.</h2>
        <p>Find something you love and it will be kept here for you.</p>
        <button class="primary-button" data-page="lookbook">Explore the Shop</button>
      </div>`;
    return;
  }

  panel.innerHTML = `
    <div class="cart-page-layout">
      <div class="cart-items-column">
        <div class="cart-column-heading"><div><span class="eyebrow">YOUR SELECTION</span><h2>${cart.length} item${cart.length === 1 ? "" : "s"} in your bag</h2></div><button class="text-button" data-page="lookbook">Continue shopping</button></div>
        <div class="cart-list"></div>
      </div>
      <aside class="cart-summary-card">
        <span class="eyebrow">ORDER SUMMARY</span><h2>Your total</h2>
        <div class="summary-row"><span>Subtotal</span><strong>₱${formatPrice(totals.subtotal)}</strong></div>
        <div class="summary-row"><span>Delivery &amp; handling</span><strong>₱${formatPrice(totals.delivery)}</strong></div>
        <div class="summary-row total"><span>Total</span><strong>₱${formatPrice(totals.total)}</strong></div>
        <p class="cart-summary-note">Delivery details are confirmed at checkout.</p>
        <button class="primary-button full-button" data-cart-tab="checkout">Continue to Checkout</button>
        <div class="secure-note">♡ Your bag is saved to this browser.</div>
      </aside>
    </div>`;
  const list = panel.querySelector(".cart-list");
  cart.forEach((item) => {
    const product = getProduct(item.id);
    if (!product) return;
    list.insertAdjacentHTML("beforeend", `
      <article class="cart-item cart-item-modern">
        <img src="${product.image}" alt="${escapeHtml(product.name)}">
        <div class="cart-item-details">
          <span class="product-category">${escapeHtml(product.category)}</span>
          <h3>${escapeHtml(product.name)}</h3>
          <p class="cart-meta">Color: ${escapeHtml(item.color || "Default")} · ${item.size ? `Size: ${escapeHtml(item.size)}` : "One size"}</p>
          <strong class="cart-price">₱${formatPrice(product.price * item.quantity)}</strong>
        </div>
        <div class="cart-item-actions">
          <div class="quantity-control">
            <button class="quantity-button" aria-label="Decrease quantity" data-cart-action="decrease" data-cart-id="${item.id}" data-cart-color="${escapeHtml(item.color)}" data-cart-size="${escapeHtml(item.size)}">−</button>
            <span class="quantity-value">${item.quantity}</span>
            <button class="quantity-button" aria-label="Increase quantity" data-cart-action="increase" data-cart-id="${item.id}" data-cart-color="${escapeHtml(item.color)}" data-cart-size="${escapeHtml(item.size)}">+</button>
          </div>
          <button class="remove-button" data-cart-action="remove" data-cart-id="${item.id}" data-cart-color="${escapeHtml(item.color)}" data-cart-size="${escapeHtml(item.size)}">Remove</button>
        </div>
      </article>`);
  });
}

function updateCartItem(id, color, size, action) {
  const item = cart.find(function (cartItem) {
    return (
      cartItem.id === Number(id) &&
      cartItem.color === color &&
      cartItem.size === size
    );
  });

  if (!item) return;

  const product = getProduct(id);
  if (!product) return;

  if (action === "increase") {
    if (getCartQuantity(id) < product.stock) item.quantity++;
    else showToast("No more stock available.");
  }

  if (action === "decrease") {
    item.quantity--;
    if (item.quantity <= 0) removeCartItem(id, color, size);
  }

  if (action === "remove") removeCartItem(id, color, size);

  saveCart();
  updateCartCount();
  renderCart();
  renderCheckout();
}

function removeCartItem(id, color, size) {
  cart = cart.filter(function (item) {
    return !(
      item.id === Number(id) &&
      item.color === color &&
      item.size === size
    );
  });
}

/* ==========================================
   11. CHECKOUT TAB
   This is the bag-before-purchase summary.
========================================== */
function switchCartTab(tabName) {
  currentCartTab = tabName;

  document.querySelectorAll("[data-cart-tab]").forEach(function (button) {
    if (button.classList.contains("tab-button")) {
      button.classList.toggle("active", button.dataset.cartTab === tabName);
    }
  });

  document
    .getElementById("cart-panel")
    .classList.toggle("active-tab-panel", tabName === "cart");
  document
    .getElementById("checkout-panel")
    .classList.toggle("active-tab-panel", tabName === "checkout");

  if (tabName === "checkout") renderCheckout();
}

function renderOrderConfirmation(panel) {
  if (!lastConfirmedOrder) return false;
  const orderItems = Array.isArray(lastConfirmedOrder.items) ? lastConfirmedOrder.items : [];
  const placedAt = lastConfirmedOrder.placedAt
    ? new Date(lastConfirmedOrder.placedAt).toLocaleString("en-PH", { dateStyle: "medium", timeStyle: "short" })
    : "Recently";
  panel.innerHTML = `
    <div class="confirmation order-confirmation-card">
      <div class="confirmation-check">✓</div><span class="eyebrow">THANK YOU FOR YOUR ORDER</span>
      <h2>Order confirmed!</h2><p>Your Mode Match demo order has been saved.</p>
      <div class="confirmation-meta"><span>Order number</span><strong>${escapeHtml(lastConfirmedOrder.orderNo || "Mode Match")}</strong><span>Order date</span><strong>${placedAt}</strong></div>
      <div class="confirmation-order-items">${orderItems.map((item) => `<div class="confirmation-order-item"><span>${escapeHtml(item.name)} × ${item.quantity}</span><strong>₱${formatPrice(item.lineTotal)}</strong></div>`).join("")}</div>
      <div class="summary-row total"><span>Total paid (demo)</span><strong>₱${formatPrice(lastConfirmedOrder.total || 0)}</strong></div>
      <div class="confirmation-delivery"><strong>Delivering to</strong><span>${escapeHtml(lastConfirmedOrder.deliveryAddress ? addressLine(lastConfirmedOrder.deliveryAddress) : "Address saved in order")}</span><small>${escapeHtml(lastConfirmedOrder.phone || "")}</small></div>
      <p class="confirmation-note">Stock has been deducted and this order is now available in My Orders. This is a simulated checkout; no payment or courier service is connected.</p>
      <div class="button-row"><button class="primary-button" data-page="orders">View My Orders</button><button class="secondary-button" data-page="lookbook">Continue Shopping</button></div>
    </div>`;
  return true;
}

function renderCheckout() {
  const panel = document.getElementById("checkout-panel");
  const totals = cartTotals();
  const stockIssues = getCartStockIssues();
  const profile = currentProfile();
  const addresses = getAddresses(ACTIVE_USER_ID);
  const selectedAddress = getDefaultAddress();
  const phoneDigits = String(profile.phone || "").replace(/\D/g, "");
  const phoneValid = phoneDigits.length >= 10 && phoneDigits.length <= 13;
  const hasAddress = Boolean(selectedAddress && addressLine(selectedAddress) !== "No delivery address saved");
  const missingPhone = !phoneValid;
  const missingAddress = !hasAddress;
  const deliveryReady = !missingPhone && !missingAddress;

  if (!cart.length) {
    if (renderOrderConfirmation(panel)) return;
    panel.innerHTML = `<div class="empty-state"><div class="empty-state-icon">▤</div><h2>Nothing to check out yet.</h2><p>Your bag will appear here before you place an order.</p><button class="secondary-button" data-cart-tab="cart">Back to Cart</button></div>`;
    return;
  }

  panel.innerHTML = `
    <div class="checkout-layout checkout-layout-modern">
      <div class="checkout-main-column">
        <section class="checkout-section-card">
          <div class="card-heading"><div><span class="eyebrow">WHERE SHOULD WE SEND IT?</span><h2>Delivery details</h2></div><button class="small-button" data-page="profile">Manage addresses</button></div>
          ${!deliveryReady ? `<div class="delivery-warning" role="alert"><div class="warning-icon">!</div><div><strong>Complete your delivery information first</strong><p>${missingPhone ? "Add a valid mobile number" : ""}${missingPhone && missingAddress ? " and " : ""}${missingAddress ? "save a delivery address" : ""} in your profile before placing this order.</p><button class="primary-button" data-page="profile">Go to My Profile</button></div></div>` : ""}
          <div class="delivery-contact"><span class="delivery-icon">☎</span><div><small>Contact number</small><strong>${escapeHtml(profile.phone || "Not added yet")}</strong></div><button class="text-button" data-page="profile">Edit</button></div>
          ${addresses.length ? `<label class="checkout-address-label" for="checkout-address-select">Delivery address</label><select id="checkout-address-select" data-checkout-address>${addresses.map((address) => `<option value="${address.id}" ${selectedAddress?.id === address.id ? "selected" : ""}>${escapeHtml(address.label)}${address.isDefault ? " (Default)" : ""} — ${escapeHtml(addressLine(address))}</option>`).join("")}</select><div class="selected-address-card"><strong>${escapeHtml(selectedAddress?.recipient || "Recipient")}</strong><p>${escapeHtml(selectedAddress ? addressLine(selectedAddress) : "")}</p>${selectedAddress?.landmark ? `<small>Landmark: ${escapeHtml(selectedAddress.landmark)}</small>` : ""}</div>` : `<div class="empty-inline"><strong>No delivery address saved.</strong><p>Add your first address in My Profile to continue.</p></div>`}
        </section>
        <section class="checkout-section-card"><div class="card-heading"><div><span class="eyebrow">YOUR SELECTION</span><h2>Items in your bag</h2></div><span class="soft-tag">${cart.length} item line${cart.length === 1 ? "" : "s"}</span></div>
          ${cart.map((item) => { const product = getProduct(item.id); if (!product) return ""; return `<div class="checkout-item checkout-item-modern"><img src="${product.image}" alt="${escapeHtml(product.name)}"><div class="checkout-item-info"><strong>${escapeHtml(product.name)}</strong><span>${escapeHtml(item.color || "Default")}${item.size ? ` · Size ${escapeHtml(item.size)}` : ""} · Qty ${item.quantity}</span></div><strong>₱${formatPrice(product.price * item.quantity)}</strong></div>`; }).join("")}
        </section>
      </div>
      <aside class="checkout-summary checkout-summary-modern"><span class="eyebrow">PAYMENT SUMMARY</span><h2>Order total</h2>
        ${stockIssues.length ? `<div class="stock-warning" role="alert"><strong>Stock needs attention</strong><ul>${stockIssues.map((issue) => `<li>${escapeHtml(issue.productName)}: requested ${issue.requested}, available ${issue.available}</li>`).join("")}</ul><span>Return to your cart and adjust the quantities.</span></div>` : ""}
        <div class="summary-row"><span>Subtotal</span><strong>₱${formatPrice(totals.subtotal)}</strong></div>
        <div class="summary-row"><span>Delivery &amp; handling</span><strong>₱${formatPrice(totals.delivery)}</strong></div>
        <div class="summary-row total"><span>Total</span><strong>₱${formatPrice(totals.total)}</strong></div>
        <p class="checkout-demo-note">Demo checkout only. No actual payment will be collected.</p>
        <button id="place-order-button" class="primary-button full-button" ${stockIssues.length || !deliveryReady ? "disabled" : ""}>Place Demo Order</button>
        ${!deliveryReady ? `<p class="checkout-blocked-note">Delivery details are required to continue.</p>` : ""}
        <button class="secondary-button full-button" data-cart-tab="cart">Back to Cart</button>
      </aside>
    </div>`;
}

function placeDemoOrder() {
  if (!cart.length) { showToast("Your cart is empty."); renderCheckout(); return; }

  // Revalidate delivery information and stock immediately before committing an order.
  const profile = currentProfile();
  const phoneDigits = String(profile.phone || "").replace(/\D/g, "");
  const address = getDefaultAddress();
  if (phoneDigits.length < 10 || phoneDigits.length > 13 || !address) {
    renderCheckout();
    showToast("Add a valid mobile number and delivery address in your profile first.");
    return;
  }

  const stockIssues = getCartStockIssues();
  if (stockIssues.length) {
    renderCheckout(); showToast("Some items no longer have enough stock. Please review your cart."); return;
  }

  const totals = cartTotals();
  const orderedItems = cart.map((item) => {
    const product = getProduct(item.id);
    if (!product) return null;
    return { id: product.id, name: product.name, image: product.image, color: item.color || "Default", size: item.size || "", quantity: item.quantity, unitPrice: product.price, lineTotal: product.price * item.quantity };
  }).filter(Boolean);
  if (!orderedItems.length) { showToast("No valid items were found in your cart."); return; }

  // Refresh shared inventory immediately before committing this purchase.
  loadInventory();
  const refreshedStockIssues = getCartStockIssues();
  if (refreshedStockIssues.length) {
    renderShop(); renderCheckout();
    showToast("Stock changed in the store. Please review your cart.");
    return;
  }

  // Build an immutable order snapshot. All writes are checked so an order
  // cannot leave the cart and inventory in a half-updated state.
  const placedAt = new Date().toISOString();
  const order = {
    orderNo: `MM-${Date.now().toString(36).toUpperCase()}`,
    placedAt, status: "Pending", items: orderedItems, subtotal: totals.subtotal,
    delivery: totals.delivery, total: totals.total, phone: profile.phone,
    deliveryAddress: { ...address },
  };
  const previousOrders = getOrders(ACTIVE_USER_ID);
  const previousLastOrder = lastConfirmedOrder;
  const nextOrders = [order, ...previousOrders];
  if (!saveOrders(ACTIVE_USER_ID, nextOrders)) {
    showToast("Your order could not be saved. No stock was deducted.");
    return;
  }
  if (!writeJSON(LAST_ORDER_STORAGE_KEY, order)) {
    saveOrders(ACTIVE_USER_ID, previousOrders);
    showToast("Your order confirmation could not be saved. No stock was deducted.");
    return;
  }

  const previousStock = new Map(products.map((product) => [product.id, product.stock]));
  cart.forEach((item) => { const product = getProduct(item.id); if (product) product.stock -= item.quantity; });
  if (!saveInventory()) {
    products.forEach((product) => { product.stock = previousStock.get(product.id); });
    saveOrders(ACTIVE_USER_ID, previousOrders);
    if (previousLastOrder) writeJSON(LAST_ORDER_STORAGE_KEY, previousLastOrder);
    else localStorage.removeItem(LAST_ORDER_STORAGE_KEY);
    showToast("Inventory could not be updated. No order was completed.");
    return;
  }
  if (!writeJSON(CART_STORAGE_KEY, [])) {
    products.forEach((product) => { product.stock = previousStock.get(product.id); });
    saveInventory();
    saveOrders(ACTIVE_USER_ID, previousOrders);
    if (previousLastOrder) writeJSON(LAST_ORDER_STORAGE_KEY, previousLastOrder);
    else localStorage.removeItem(LAST_ORDER_STORAGE_KEY);
    showToast("Your cart could not be cleared. The order was cancelled safely.");
    return;
  }

  lastConfirmedOrder = order;
  cart = [];
  updateCartCount();
  renderShop(); renderBuilderProducts(); renderCart(); renderOrders();
  if (selectedProductId !== null) renderProductDetails();
  renderOrderConfirmation(document.getElementById("checkout-panel"));
  showToast("Your order has been placed successfully.");
}

/* ==========================================
   12. SETTINGS / LIGHT AND DARK MODE
========================================== */
function applyTheme(theme) {
  document.body.classList.toggle("dark-theme", theme === "dark");
  saveSettings(ACTIVE_USER_ID, { ...getSettings(ACTIVE_USER_ID), theme });

  document.querySelectorAll(".theme-button").forEach(function (button) {
    button.classList.toggle("active", button.dataset.theme === theme);
  });
}

/* ==========================================
   13. EVENT LISTENERS
========================================== */
document.addEventListener("click", function (event) {
  const collectionButton = event.target.closest("[data-collection]");
  if (collectionButton) {
    document.getElementById("gender-filter").value =
      collectionButton.dataset.collection;
    showPage("lookbook");
    switchLookbookTab("shop");
    renderShop();
    return;
  }

  const pageButton = event.target.closest("[data-page]");
  if (pageButton) {
    event.preventDefault();
    showPage(pageButton.dataset.page);
    return;
  }

  const lookbookTab = event.target.closest("[data-lookbook-tab]");
  if (lookbookTab) {
    switchLookbookTab(lookbookTab.dataset.lookbookTab);
    return;
  }

  const cartTab = event.target.closest("[data-cart-tab]");
  if (cartTab) {
    switchCartTab(cartTab.dataset.cartTab);
    return;
  }

  const viewProduct = event.target.closest("[data-view-product]");
  if (viewProduct) {
    openProductDetails(viewProduct.dataset.viewProduct);
    return;
  }

  const addCart = event.target.closest("[data-add-cart]");
  if (addCart) {
    addToCart(addCart.dataset.addCart);
    return;
  }

  const addOutfit = event.target.closest("[data-add-outfit]");
  if (addOutfit) {
    addToOutfit(addOutfit.dataset.addOutfit);
    return;
  }

  const removeOutfit = event.target.closest("[data-remove-outfit]");
  if (removeOutfit) {
    selectedOutfit[removeOutfit.dataset.removeOutfit] = null;
    renderSelectedOutfit();
    renderBuilderProducts();
    return;
  }

  const detailAddCart = event.target.closest("[data-detail-add-cart]");
  if (detailAddCart) {
    const product = getProduct(detailAddCart.dataset.detailAddCart);
    const size = product.sizes.length ? selectedProductSize[product.id] : "";
    if (product.sizes.length && !size) {
      showToast("Please select a size.");
      return;
    }
    addToCart(product.id, getProductColor(product), size);
    return;
  }

  const detailAddOutfit = event.target.closest("[data-detail-add-outfit]");
  if (detailAddOutfit) {
    addToOutfit(detailAddOutfit.dataset.detailAddOutfit);
    return;
  }

  const detailColor = event.target.closest("[data-detail-color]");
  if (detailColor) {
    selectedProductColor[selectedProductId] = detailColor.dataset.detailColor;
    renderProductDetails();
    return;
  }

  const detailSize = event.target.closest("[data-detail-size]");
  if (detailSize) {
    selectedProductSize[selectedProductId] = detailSize.dataset.detailSize;
    renderProductDetails();
    return;
  }

  const cartAction = event.target.closest("[data-cart-action]");
  if (cartAction) {
    updateCartItem(
      cartAction.dataset.cartId,
      cartAction.dataset.cartColor,
      cartAction.dataset.cartSize,
      cartAction.dataset.cartAction,
    );
    return;
  }

  const themeButton = event.target.closest("[data-theme]");
  if (themeButton) {
    applyTheme(themeButton.dataset.theme);
    return;
  }

  const useOutfit = event.target.closest("[data-outfit]");
  if (useOutfit) {
    const outfitMap = {
      neutral: { tops: 1, bottoms: 7 },
      black: { tops: 3, bottoms: 6 },
      weekend: { tops: 4, bottoms: 9 },
    };
    const chosen = outfitMap[useOutfit.dataset.outfit];
    selectedOutfit = {
      tops: null,
      bottoms: null,
      outerwear: null,
      accessories: null,
    };
    Object.keys(chosen).forEach(function (category) {
      const product = getProduct(chosen[category]);
      selectedOutfit[category] = { id: product.id, color: product.colors[0] };
    });
    showPage("builder");
    showToast("Outfit loaded in the Outfit Builder.");
    return;
  }

  if (event.target.id === "open-size-guide") {
    document.getElementById("size-guide-modal").classList.remove("hidden");
    return;
  }

  if (event.target.id === "close-size-guide") {
    document.getElementById("size-guide-modal").classList.add("hidden");
    return;
  }

  if (event.target.id === "builder-checkout") {
    checkoutOutfit();
    return;
  }

  if (event.target.id === "clear-outfit") {
    clearOutfit();
    return;
  }

  if (event.target.id === "place-order-button") {
    placeDemoOrder();
    return;
  }

  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    toggleWishlist(favoriteButton.dataset.favorite);
    return;
  }

  const addressDefaultButton = event.target.closest("[data-address-default]");
  if (addressDefaultButton) {
    const addresses = getAddresses(ACTIVE_USER_ID).map((address) => ({ ...address, isDefault: address.id === addressDefaultButton.dataset.addressDefault }));
    saveAddresses(ACTIVE_USER_ID, addresses);
    renderProfile(); renderCheckout(); showToast("Default address updated."); return;
  }

  const addressDeleteButton = event.target.closest("[data-address-delete]");
  if (addressDeleteButton) {
    const addresses = getAddresses(ACTIVE_USER_ID).filter((address) => address.id !== addressDeleteButton.dataset.addressDelete);
    if (addresses.length && !addresses.some((address) => address.isDefault)) addresses[0].isDefault = true;
    saveAddresses(ACTIVE_USER_ID, addresses); renderProfile(); renderCheckout(); showToast("Address removed."); return;
  }

  const addressEditButton = event.target.closest("[data-address-edit]");
  if (addressEditButton) { fillAddressForm(addressEditButton.dataset.addressEdit); return; }

  const orderAdvanceButton = event.target.closest("[data-order-advance]");
  if (orderAdvanceButton) { advanceOrderStatus(orderAdvanceButton.dataset.orderAdvance); return; }

  if (event.target.id === "cancel-address-edit") {
    document.getElementById("address-id").value = "";
    document.getElementById("address-form-title").textContent = "Add a delivery address";
    return;
  }
  if (event.target.id === "export-account-data") { exportMyData(); return; }
  if (event.target.id === "reset-preferences") { resetPreferences(); return; }
  if (event.target.id === "delete-account-button") { permanentlyDeleteAccount(); return; }

  if (event.target.id === "logout-button") {
    clearCurrentUser();
    window.location.href = "app.html";
  }
});

/* ==========================================
   ACCOUNT PAGE EVENTS
========================================== */
document.addEventListener("submit", async function (event) {
  if (event.target.id === "profile-form") {
    event.preventDefault();
    const form = event.target;
    const values = Object.fromEntries(new FormData(form).entries());
    const username = String(values.username || "").trim();
    const email = String(values.email || "").trim().toLowerCase();
    if (!/^[A-Za-z0-9._-]{3,20}$/.test(username)) { showToast("Username must be 3–20 valid characters."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast("Enter a valid email address."); return; }
    const users = getUsers();
    if (users.some((user) => user.id !== ACTIVE_USER_ID && (user.username.toLowerCase() === username.toLowerCase() || user.email.toLowerCase() === email))) { showToast("That username or email is already in use."); return; }
    const profile = { ...currentProfile(), fullName: String(values.fullName || "").trim(), username, email, phone: String(values.phone || "").trim() };
    if (!profile.fullName) { showToast("Full name is required."); return; }
    if (profile.phone && !/^[0-9+()\s-]{7,20}$/.test(profile.phone)) { showToast("Enter a valid contact number."); return; }
    saveProfile(ACTIVE_USER_ID, profile);
    const index = users.findIndex((user) => user.id === ACTIVE_USER_ID);
    if (index >= 0) { users[index] = { ...users[index], username, email }; saveUsers(users); }
    loadUsername(); renderProfile(); showToast("Profile details saved.");
  }

  if (event.target.id === "address-form") {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.target).entries());
    const required = ["label", "recipient", "house", "street", "barangay", "city", "province", "postalCode"];
    if (required.some((key) => !String(values[key] || "").trim())) { showToast("Complete all required address fields."); return; }
    const addresses = getAddresses(ACTIVE_USER_ID);
    const addressId = values.addressId || `addr_${Date.now()}_${Math.random().toString(16).slice(2, 7)}`;
    const shouldDefault = values.isDefault === "on" || addresses.length === 0;
    const nextAddress = {
      id: addressId, label: String(values.label).trim(), recipient: String(values.recipient).trim(),
      house: String(values.house).trim(), street: String(values.street).trim(), barangay: String(values.barangay).trim(),
      city: String(values.city).trim(), province: String(values.province).trim(), postalCode: String(values.postalCode).trim(),
      landmark: String(values.landmark || "").trim(), isDefault: shouldDefault,
    };
    const next = addresses.filter((address) => address.id !== addressId).map((address) => ({ ...address, isDefault: shouldDefault ? false : address.isDefault }));
    if (!shouldDefault && !next.some((address) => address.isDefault)) nextAddress.isDefault = true;
    next.push(nextAddress);
    saveAddresses(ACTIVE_USER_ID, next);
    selectedCheckoutAddressId = nextAddress.isDefault ? nextAddress.id : selectedCheckoutAddressId;
    event.target.reset();
    document.getElementById("address-id").value = "";
    document.getElementById("address-form-title").textContent = "Add a delivery address";
    renderProfile(); renderCheckout(); showToast("Delivery address saved.");
  }

  if (event.target.id === "change-password-form") {
    event.preventDefault();
    const data = new FormData(event.target);
    const currentPassword = String(data.get("currentPassword") || "");
    const newPassword = String(data.get("newPassword") || "");
    const confirmPassword = String(data.get("confirmPassword") || "");
    if (newPassword !== confirmPassword) { showToast("New passwords do not match."); return; }
    try {
      const account = getUsers().find((user) => user.id === ACTIVE_USER_ID);
      await changeAccountPassword(account, currentPassword, newPassword);
      event.target.reset(); showToast("Password updated successfully.");
    } catch (error) { showToast(error.message); }
  }
});

document.addEventListener("change", async function (event) {
  if (event.target.id === "profile-picture-input") {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { showToast("Choose an image file."); return; }
    try {
      const imageData = await compressProfileImage(file);
      saveProfile(ACTIVE_USER_ID, { ...currentProfile(), profileImage: imageData });
      loadUsername(); showToast("Profile picture updated.");
    } catch (error) { showToast("The image could not be saved. Try a smaller picture."); }
  }
  if (event.target.matches("[data-checkout-address]")) {
    selectedCheckoutAddressId = event.target.value;
    renderCheckout();
  }
  if (event.target.id === "settings-email-updates") {
    saveSettings(ACTIVE_USER_ID, { ...getSettings(ACTIVE_USER_ID), emailUpdates: event.target.checked });
    showToast("Preference saved.");
  }
  if (event.target.id === "settings-compact-view") {
    saveSettings(ACTIVE_USER_ID, { ...getSettings(ACTIVE_USER_ID), compactView: event.target.checked });
    document.body.classList.toggle("compact-view", event.target.checked);
    showToast("Preference saved.");
  }
});

/* ==========================================
   14. FILTER AND FORM EVENTS
========================================== */
document.getElementById("search-input").addEventListener("input", renderShop);
document.getElementById("gender-filter").addEventListener("change", renderShop);
document
  .getElementById("category-filter")
  .addEventListener("change", renderShop);
document.getElementById("style-filter").addEventListener("change", renderShop);

document.getElementById("reset-filters").addEventListener("click", function () {
  document.getElementById("search-input").value = "";
  document.getElementById("gender-filter").value = "all";
  document.getElementById("category-filter").value = "all";
  document.getElementById("style-filter").value = "all";
  renderShop();
});

document
  .getElementById("builder-category")
  .addEventListener("change", renderBuilderProducts);

document.addEventListener("change", function (event) {
  if (event.target.matches("[data-color-product]")) {
    selectedProductColor[event.target.dataset.colorProduct] =
      event.target.value;
    renderShop();
  }
});

/* ==========================================
   15. INITIALIZE THE APP
========================================== */
const initialSettings = getSettings(ACTIVE_USER_ID);
loadUsername();
applyTheme(initialSettings.theme || "light");
document.body.classList.toggle("compact-view", Boolean(initialSettings.compactView));
updateCartCount();
renderShop();
renderBuilderProducts();
renderSelectedOutfit();
renderCart();
renderCheckout();
renderWishlist();
renderOrders();
renderSettings();
switchCartTab("cart");
