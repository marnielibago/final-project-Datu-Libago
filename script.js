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
const products = [
  {
    id: 1,
    name: "Classic Beige Shirt",
    gender: ["female", "unisex"],
    category: "tops",
    style: "minimalist",
    colors: ["beige", "black"],
    sizes: ["S", "M", "L", "XL"],
    stock: 8,
    price: 1200,
    image: "images/shirt-beige.jpg",
    description: "A simple beige top for everyday outfits.",
  },
  {
    id: 2,
    name: "Blue Casual Shirt",
    gender: ["female", "unisex"],
    category: "tops",
    style: "casual",
    colors: ["blue", "gray"],
    sizes: ["S", "M", "L"],
    stock: 6,
    price: 1350,
    image: "images/shirt-blue.jpg",
    description: "A relaxed blue shirt that works with everyday looks.",
  },
  {
    id: 3,
    name: "Black Clean Shirt",
    gender: ["female", "unisex"],
    category: "tops",
    style: "minimalist",
    colors: ["black", "gray"],
    sizes: ["M", "L", "XL"],
    stock: 5,
    price: 1400,
    image: "images/shirt-black.jpg",
    description: "A clean black shirt for simple and polished outfits.",
  },
  {
    id: 4,
    name: "Soft Pink Top",
    gender: ["female", "unisex"],
    category: "tops",
    style: "casual",
    colors: ["pink", "beige"],
    sizes: ["S", "M", "L"],
    stock: 7,
    price: 1250,
    image: "images/shirt-pink.jpg",
    description: "A soft pink top that adds a light color accent.",
  },
  {
    id: 5,
    name: "Classic Red Shirt",
    gender: ["female","unisex"],
    category: "tops",
    style: "casual",
    colors: ["red", "black"],
    sizes: ["S", "M", "L", "XL"],
    stock: 4,
    price: 1300,
    image: "images/shirt-red.jpg",
    description: "A simple red shirt for casual outfits.",
  },
  {
    id: 6,
    name: "Off-Shoulder Crop Top",
    gender: ["female"],
    category: "tops",
    style: "sexy",
    colors: ["black", "white", "pink"],
    sizes: ["S", "M", "L", "XL"],
    stock: 10,
    price: 550,
    image: "images/off-shoulder-top.jpg",
    description: "A floff-shoulder-topattering off-shoulder crop top that creates a chic and confident look.",
},
{
    id: 7,
    name: "Halter Neck Top",
    gender: ["female"],
    category: "tops",
    style: "sexy",
    colors: ["yellow", "red", "white"],
    sizes: ["S", "M", "L", "XL"],
    stock: 8,
    price: 600,
    image: "images/halter-top.jpg",
    description: "A fashionable halter neck top perfect for stylish outings and parties.",
},
{
    id: 8,
    name: "Halter Neck Top",
    gender: ["female"],
    category: "tops",
    style: "sexy",
    colors: ["yellow", "red", "white"],
    sizes: ["S", "M", "L", "XL"],
    stock: 8,
    price: 500,
    image: "images/halter-top1.jpg",
    description: "A fashionable halter neck top perfect for stylish outings and parties.",
},
{
    id: 9,
    name: "Bodycon Crop Top",
    gender: ["female"],
    category: "tops",
    style: "sexy",
    colors: ["black", "brown", "white"],
    sizes: ["S", "M", "L", "XL"],
    stock: 12,
    price: 510,
    image: "images/bodycon-top.jpg",
    description: "A fitted crop top that adds a bold and fashionable touch to any outfit.",
},
{
    id: 10,
    name: "Lace Corset Top",
    gender: ["female"],
    category: "tops",
    style: "elegant",
    colors: ["black", "white", "cream"],
    sizes: ["S", "M", "L", "XL"],
    stock: 7,
    price: 950,
    image: "images/corset-top.jpg",
    description: "An elegant lace corset-style top designed for a classy and confident look.",
},
{
    id: 11,
    name: "Off-Shoulder Crop Top",
    gender: ["female"],
    category: "tops",
    style: "sexy",
    colors: ["black", "white", "pink"],
    sizes: ["S", "M", "L", "XL"],
    stock: 10,
    price: 550,
    image: "images/off-shoulder-top2.jpg",
    description: "A flattering off-shoulder crop top that creates a chic and confident look.",
},
  {
    id: 12,
    name: "Black Straight Pants",
    gender: ["female", "unisex"],
    category: "bottoms",
    style: "minimalist",
    colors: ["black", "gray"],
    sizes: ["S", "M", "L", "XL"],
    stock: 9,
    price: 1800,
    image: "images/pants-black.jpg",
    description: "Straight black pants that pair with almost any top.",
  },
  {
    id: 13,
    name: "Beige Relaxed Pants",
    gender: ["female", "unisex"],
    category: "bottoms",
    style: "casual",
    colors: ["beige", "brown"],
    sizes: ["S", "M", "L"],
    stock: 5,
    price: 1750,
    image: "images/pants-beige.jpg",
    description: "Relaxed beige pants for comfortable everyday styling.",
  },
  {
    id: 14,
    name: "Brown Casual Pants",
    gender: ["female", "unisex"],
    category: "bottoms",
    style: "casual",
    colors: ["brown", "beige"],
    sizes: ["M", "L", "XL"],
    stock: 6,
    price: 1850,
    image: "images/pants-brown.jpg",
    description: "Warm brown pants for casual and weekend looks.",
  },
  {
    id: 15,
    name: "Gray Everyday Pants",
    gender: ["female", "unisex"],
    category: "bottoms",
    style: "minimalist",
    colors: ["gray", "black"],
    sizes: ["S", "M", "L"],
    stock: 3,
    price: 1700,
    image: "images/pants-gray.jpg",
    description: "A neutral gray pair for easy outfit matching.",
  },
  {
    id: 16,
    name: "Denim Shorts",
    gender: ["boys"],
    category: "bottoms",
    style: "casual",
    colors: ["blue", "black", "light blue"],
    sizes: ["S", "M", "L", "XL"],
    stock: 11,
    price: 550,
    image: "images/denim-shorts1.jpg",
    description: "Casual denim shorts that provide comfort and style for warm days.",
},
 {
    id: 17,
    name: "Denim Shorts",
    gender: ["boys"],
    category: "bottoms",
    style: "casual",
    colors: ["blue", "black", "light blue"],
    sizes: ["S", "M", "L", "XL"],
    stock: 11,
    price: 650,
    image: "images/denim-shorts2.jpg",
    description: "Casual denim shorts that provide comfort and style for warm days.",
},
 {
    id: 18,
    name: "Denim Shorts",
    gender: ["boys"],
    category: "bottoms",
    style: "casual",
    colors: ["blue", "black", "light blue"],
    sizes: ["S", "M", "L", "XL"],
    stock: 11,
    price: 540,
    image: "images/denim-shorts3.jpg",
    description: "Casual denim shorts that provide comfort and style for warm days.",
},
{
    id: 19,
    name: "Long Maxi Skirt",
    gender: ["female", "unisex"],
    category: "bottoms",
    style: "bohemian",
    colors: ["black", "cream", "brown"],
    sizes: ["S", "M", "L", "XL"],
    stock: 7,
    price: 450,
    image: "images/maxi-skirt.jpg",
    description: "A flowy maxi skirt perfect for relaxed, comfortable, and stylish looks.",
},
{
    id: 20,
    name: "Bodycon Skirt",
    gender: ["female", "unisex" ],
    category: "bottoms",
    style: "chic",
    colors: ["black", "white", "gray"],
    sizes: ["S", "M", "L", "XL"],
    stock: 6,
    price: 300,
    image: "images/bodycon-skirt.jpg",
    description: "A sleek fitted skirt that adds a chic touch to modern outfits.",
},
{
    id: 22,
    name: "Floral Midi Skirt",
    gender: ["female", "unisex"],
    category: "bottoms",
    style: "feminine",
    colors: ["pink", "white", "blue"],
    sizes: ["S", "M", "L", "XL"],
    stock: 9,
    price: 250,
    image: "images/floral-midi-skirt3.jpg",
    description: "A lovely floral midi skirt that creates a soft and feminine outfit.",
},
{
    id: 23,
    name: "Floral Midi Skirt",
    gender: ["female", "unisex"],
    category: "bottoms",
    style: "feminine",
    colors: ["pink", "white", "blue"],
    sizes: ["S", "M", "L", "XL"],
    stock: 9,
    price: 290,
    image: "images/floral-midi-skirt2.jpg",
    description: "A lovely floral midi skirt that creates a soft and feminine outfit.",
},
{
    id: 24,
    name: "Denim Shorts",
    gender: ["female", "unisex"],
    category: "bottoms",
    style: "casual",
    colors: ["blue", "black", "white"],
    sizes: ["S", "M", "L", "XL"],
    stock: 12,
    price: 250,
    image: "images/shortsF1.jpg",
    description: "Stylish and comfortable denim shorts perfect for casual outings and everyday wear.",
},
{
    id: 25,
    name: "Denim Shorts",
    gender: ["female", "unisex"],
    category: "bottoms",
    style: "casual",
    colors: ["blue", "black", "white"],
    sizes: ["S", "M", "L", "XL"],
    stock: 12,
    price: 250,
    image: "images/shortsF.jpg",
    description: "Stylish and comfortable denim shorts perfect for casual outings and everyday wear.",
},
    {
    id: 26,
    name: "Classic Red Shirt",
    gender: [ "boys"],
    category: "tops",
    style: "casual",
    colors: ["dirty white", "black"],
    sizes: ["S", "M", "L", "XL"],
    stock: 4,
    price: 1300,
    image: "images/shirt1.jpg",
    description: "A simple red shirt for casual outfits.",
  },
   {
    id: 27,
    name: "Classic Red Shirt",
    gender: [ "boys"],
    category: "tops",
    style: "casual",
    colors: ["red", "black"],
    sizes: ["S", "M", "L", "XL"],
    stock: 4,
    price: 1330,
    image: "images/shirt2.jpg",
    description: "A simple red shirt for casual outfits.",
  },
   {
    id: 28,
    name: "Classic Red Shirt",
    gender: [ "boys"],
    category: "tops",
    style: "casual",
    colors: ["red", "black"],
    sizes: ["S", "M", "L", "XL"],
    stock: 4,
    price: 1100,
    image: "images/shirt3.jpg",
    description: "A simple red shirt for casual outfits.",
  },
   {
    id: 29,
    name: "Classic Red Shirt",
    gender: [ "boys"],
    category: "tops",
    style: "casual",
    colors: ["red", "black"],
    sizes: ["S", "M", "L", "XL"],
    stock: 4,
    price: 1200,
    image: "images/shirt4.jpg",
    description: "A simple red shirt for casual outfits.",
  },
   {
    id: 30,
    name: "Classic Red Shirt",
    gender: [ "boys"],
    category: "tops",
    style: "casual",
    colors: ["red", "black"],
    sizes: ["S", "M", "L", "XL"],
    stock: 4,
    price: 1400,
    image: "images/shirt5.jpg",
    description: "A simple red shirt for casual outfits.",
  },
  {
    id: 31,
    name: "Jacket",
    gender: ["female", "boys", "unisex"],
    category: "outerwear",
    style: "edgy",
    colors: ["black", "brown"],
    sizes: ["S", "M", "L", "XL"],
    stock: 4,
    price: 1810,
    image: "images/jacket.jpg",
    description: "A timeless jacket that gives outfits a bold and fashionable look.",
},
{
    id: 32,
    name: "Jacket",
    gender: ["female"],
    category: "outerwear",
    style: "edgy",
    colors: ["black", "brown"],
    sizes: ["S", "M", "L", "XL"],
    stock: 4,
    price: 1800,
    image: "images/jacket2.jpg",
    description: "A timeless jacket that gives outfits a bold and fashionable look.",
},

{
    id: 33,
    name: "Windbreaker",
    gender: [ "boys", "unisex"],
    category: "outerwear",
    style: "sporty",
    colors: ["blue", "black", "green"],
    sizes: ["S", "M", "L", "XL"],
    stock: 6,
    price: 1450,
    image: "images/windbreaker1.jpg",
    description: "A lightweight windbreaker ideal for outdoor activities and casual wear.",
},
{
    id: 34,
    name: "Windbreaker",
    gender: ["female", "unisex"],
    category: "outerwear",
    style: "sporty",
    colors: ["blue", "black", "green"],
    sizes: ["S", "M", "L", "XL"],
    stock: 6,
    price: 1350,
    image: "images/windbreaker2.jpg",
    description: "A lightweight windbreaker ideal for outdoor activities and casual wear.",
},
{
    id: 35,
    name: "Windbreaker",
    gender: ["female", "unisex"],
    category: "outerwear",
    style: "sporty",
    colors: ["blue", "black", "green"],
    sizes: ["S", "M", "L", "XL"],
    stock: 6,
    price: 1400,
    image: "images/windbreaker3.jpg",
    description: "A lightweight windbreaker ideal for outdoor activities and casual wear.",
},
  {
    id: 36,
    name: "Oversized Hoodie",
    gender: ["female", "boys", "unisex"],
    category: "outerwear",
    style: "streetwear",
    colors: ["gray", "black"],
    sizes: ["S", "M", "L", "XL"],
    stock: 10,
    price: 950,
    image: "images/hoodie1.jpg",
    description: "A comfortable oversized hoodie for a relaxed streetwear look.",
},
 {
    id: 37,
    name: "Cozy Cardigan",
    gender: ["female", "unisex"],
    category: "outerwear",
    style: "minimalist",
    colors: ["cream", "brown"],
    sizes: ["S", "M", "L"],
    stock: 9,
    price: 300,
    image: "images/cardigan1.jpg",
    description: "A soft and cozy cardigan that adds warmth and style to any outfit.",
},
{
    id: 38,
    name: "Cozy Cardigan",
    gender: ["female", "unisex"],
    category: "outerwear",
    style: "minimalist",
    colors: ["cream", "brown"],
    sizes: ["S", "M", "L"],
    stock: 9,
    price: 370,
    image: "images/cardigan2.jpg",
    description: "A soft and cozy cardigan that adds warmth and style to any outfit.",
},
  {
    
    id: 39,
    name: "Pink Mini Shoulder Bag",
    gender: ["female", "unisex"],
    category: "accessories",
    style: "casual",
    colors: ["pink", "white"],
    sizes: [],
    stock: 4,
    price: 950,
    image: "images/bag-pink.jpg",
    description: "A cute pink mini shoulder bag perfect for everyday outfits.",
},
{
    id: 40,
    name: "Hairband",
    gender: ["female"],
    category: "accessories",
    style: "chic",
    colors: ["black", "pink", "brown"],
    sizes: ["One Size"],
    stock: 12,
    price: 200,
    image: "images/hairband.jpg",
    description: "A soft hairband that gives your outfit a classy look.",
},
{
    id: 41,
    name: "Snapback Cap",
    gender: ["maleb"],
    category: "accessories",
    style: "urban",
    colors: ["blue", "red", "black"],
    sizes: ["One Size"],
    stock: 10,
    price: 450,
    image: "images/snapback-cap.jpg",
    description: "A stylish snapback cap perfect for a modern and sporty look.",
},
{
    id: 42,
    name: "Knitted Beanie",
    gender: ["boys"],
    category: "accessories",
    style: "streetwear",
    colors: ["black", "gray", "brown"],
    sizes: ["One Size"],
    stock: 9,
    price: 350,
    image: "images/knitted-beanie.jpg",
    description: "A comfortable knitted beanie that adds warmth and style to casual outfits.",
},
 {
    id: 43,
    name: "Classic Beige Handbag",
    gender: ["female", "unisex"],
    category: "accessories",
    style: "minimalist",
    colors: ["beige", "brown", "black"],
    sizes: [],
    stock: 5,
    price: 1200,
    image: "images/bag-beige.jpg",
    description: "An elegant beige handbag perfect for everyday use and casual outfits.",
},
{
    id: 44,
    name: "Black Baseball Cap",
    gender: ["female", "boys", "unisex"],
    category: "accessories",
    style: "streetwear",
    colors: ["black", "white", "gray"],
    sizes: [],
    stock: 8,
    price: 450,
    image: "images/cap-black.jpg",
    description: "A stylish baseball cap that adds a sporty touch to everyday outfits.",
},
{
    id: 45,
    name: "Minimalist Bracelet",
    gender: ["boys"],
    category: "accessories",
    style: "minimalist",
    colors: ["black"],
    sizes: ["One Size"],
    stock: 10,
    price: 200,
    image: "images/bracelet1.jpg",
    description: "A simple and stylish bracelet designed for boys to complete their everyday look.",
},
{
    id: 46,
    name: "Minimalist Bracelet",
    gender: ["boys"],
    category: "accessories",
    style: "minimalist",
    colors: ["black"],
    sizes: ["One Size"],
    stock: 10,
    price: 270,
    image: "images/bracelet2.jpg",
    description: "A simple and stylish bracelet designed for boys to complete their everyday look.",
},
{
    id: 47,
    name: "Classic Brown Belt",
    gender: ["boys"],
    category: "accessories",
    style: "formal",
    colors: ["brown", "black"],
    sizes: [],
    stock: 6,
    price: 290,
    image: "images/belt1.jpg",
    description: "A classic brown belt that completes casual and formal looks.",
},
{
    id: 48,
    name: "Classic Brown Belt",
    gender: ["boys"],
    category: "accessories",
    style: "formal",
    colors: ["brown", "black"],
    sizes: [],
    stock: 6,
    price: 300,
    image: "images/belt2.jpg",
    description: "A classic brown belt that completes casual and formal looks.",
},
{
    id: 49,
    name: "Classic Brown Belt",
    gender: ["female", "unisex"],
    category: "accessories",
    style: "formal",
    colors: ["brown", "black"],
    sizes: [],
    stock: 6,
    price: 550,
    image: "images/belt-brown.jpg",
    description: "A classic brown belt that completes casual and formal looks.",
},
{
    id: 50,
    name: "Fashion Earrings",
    gender: ["female"],
    category: "accessories",
    style: "elegant",
    colors: ["gold", "silver", "rose gold"],
    sizes: ["One Size"],
    stock: 16,
    price: 250,
    image: "images/earrings1.jpg",
    description: "Beautiful earrings that add a stylish finishing touch.",
},
{
    id: 51,
    name: "Pearl Earrings",
    gender: ["female"],
    category: "accessories",
    style: "elegant",
    colors: ["gold", "silver", "rose gold"],
    sizes: ["One Size"],
    stock: 16,
    price: 300,
    image: "images/earrings2.jpg",
    description: "Beautiful earrings that add a stylish finishing touch.",
},
{
    id: 52,
    name: "Fashion Earrings",
    gender: ["female"],
    category: "accessories",
    style: "elegant",
    colors: ["gold", "silver", "rose gold"],
    sizes: ["One Size"],
    stock: 16,
    price: 310,
    image: "images/earrings3.jpg",
    description: "Beautiful earrings that add a stylish finishing touch.",
},
{
    id: 53,
    name: "Pearl Necklace",
    gender: ["female"],
    category: "accessories",
    style: "elegant",
    colors: ["white", "gold"],
    sizes: ["One Size"],
    stock: 12,
    price: 550,
    image: "images/necklace1.jpg",
    description: "A beautiful pearl necklace that adds a delicate touch to your outfit.",
},
{
    id: 54,
    name: "Necklace",
    gender: ["female"],
    category: "accessories",
    style: "elegant",
    colors: ["white", "gold"],
    sizes: ["One Size"],
    stock: 12,
    price: 400,
    image: "images/necklace2.jpg",
    description: "A beautiful pearl necklace that adds a delicate touch to your outfit.",
},
{
    id: 55,
    name: "Necklace",
    gender: ["female"],
    category: "accessories",
    style: "elegant",
    colors: ["white", "gold"],
    sizes: ["One Size"],
    stock: 12,
    price: 450,
    image: "images/necklace3.jpg",
    description: "A beautiful pearl necklace that adds a delicate touch to your outfit.",
},
{
    id: 56,
    name: "Silver Wristwatch",
    gender: ["female", "unisex"],
    category: "accessories",
    style: "minimalist",
    colors: ["silver", "black", "gold"],
    sizes: [],
    stock: 4,
    price: 1500,
    image: "images/watch-silver.jpg",
    description: "A simple and elegant wristwatch for a polished everyday style.",
},
{
    id: 57,
    name: "Retro Round Sunglasses",
    gender: ["female", "unisex"],
    category: "accessories",
    style: "vintage",
    colors: ["black", "brown", "gold"],
    sizes: ["One Size"],
    stock: 9,
    price: 500,
    image: "images/sungl1.jpg",
    description: "Retro round sunglasses that give outfits a unique vintage appearance.",
},
{
    id: 58,
    name: "Square Frame Sunglasses",
    gender: ["female", "boys", "unisex"],
    category: "accessories",
    style: "streetwear",
    colors: ["black", "gray", "brown"],
    sizes: ["One Size"],
    stock: 11,
    price: 600,
    image: "images/square-sunglasses.jpg",
    description: "Trendy square-frame sunglasses that complete a fashionable streetwear look.",
},
{
    id: 59,
    name: "Black Sunglasses",
    gender: ["female"],
    category: "accessories",
    style: "casual",
    colors: ["black", "brown"],
    sizes: [],
    stock: 7,
    price: 650,
    image: "images/sunglasses-black.jpg",
    description: "Modern black sunglasses that add a fashionable finishing touch.",
},
{
    id: 60,
    name: "White Canvas Tote Bag",
    gender: ["female", "boys", "unisex"],
    category: "accessories",
    style: "casual",
    colors: ["white", "beige", "black"],
    sizes: [],
    stock: 9,
    price: 500,
    image: "images/tote-white.jpg",
    description: "A lightweight canvas tote bag for carrying everyday essentials.",
},
];

/* ==========================================
   INVENTORY STORAGE
   Product stock is saved after a confirmed order.
   Adding an item to the cart does not reserve or reduce stock.
========================================== */
const INVENTORY_STORAGE_KEY = "modeMatchInventory";

function loadInventory() {
  let savedInventory = {};

  try {
    savedInventory = JSON.parse(
      localStorage.getItem(INVENTORY_STORAGE_KEY) || "{}",
    );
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
  localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(inventory));
}

loadInventory();

/* ==========================================
   2. APP STATE
   Data here controls the current session.
========================================== */
let cart = JSON.parse(localStorage.getItem("modeMatchCart") || "[]");
const LAST_ORDER_STORAGE_KEY = "modeMatchLastConfirmedOrder";
let lastConfirmedOrder = null;

// Keep the most recently completed order separate from the active cart.
// This allows the confirmation screen to be restored after navigating away
// from Checkout or refreshing the browser.
try {
  lastConfirmedOrder = JSON.parse(
    localStorage.getItem(LAST_ORDER_STORAGE_KEY) || "null",
  );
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
  localStorage.setItem("modeMatchCart", JSON.stringify(cart));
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
   4. USERNAME / ENTRY CHECK
========================================== */
function loadUsername() {
  const username = localStorage.getItem("modeMatchUsername");

  // If no username exists, send the user to app.html.
  if (!username) {
    window.location.href = "app.html";
    return;
  }

  document.getElementById("welcome-name").textContent = "Hi, " + username;
  document.getElementById("settings-username").textContent = username;
}

function changeUsername() {
  const current = localStorage.getItem("modeMatchUsername") || "";
  const newName = window.prompt("Enter your new username:", current);

  if (newName === null) return;

  const trimmed = newName.trim();
  if (!trimmed) {
    showToast("Username cannot be empty.");
    return;
  }

  localStorage.setItem("modeMatchUsername", trimmed);
  loadUsername();
  showToast("Username updated.");
}

// Save the username and open the main shopping app.
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("username-form");

  // Ensure the form exists on the current page before attaching the listener
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const input = document.getElementById("username-input");
      const error = document.getElementById("username-error");
      const username = input.value.trim();

      if (!username) {
        error.textContent = "Please enter a username.";
        input.focus();
        return;
      }

      localStorage.setItem("modeMatchUsername", username);
      window.location.href = "index.html";
    });
  }
});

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
  }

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

  if (cart.length === 0) {
    panel.innerHTML = `
            <div class="empty-message" style="margin:20px;">
                <h3>Your cart is empty.</h3>
                <p>Add products from the Shop or Outfit Builder to preserve them in your bag.</p>
                <button class="primary-button" data-page="lookbook">Continue Shopping</button>
            </div>
        `;
    return;
  }

  panel.innerHTML = `<div class="cart-list"></div>`;
  const list = panel.querySelector(".cart-list");

  cart.forEach(function (item) {
    const product = getProduct(item.id);
    if (!product) return;

    const subtotal = product.price * item.quantity;

    list.innerHTML += `
            <div class="cart-item">
                <img src="${product.image}" alt="${product.name}">
                <div>
                    <h3>${product.name}</h3>
                    <div class="cart-meta">
                        Color: ${item.color || "Default"}<br>
                        ${item.size ? "Size: " + item.size : "No size required"}<br>
                        Quantity: ${item.quantity}
                    </div>
                    <div class="cart-price">₱${formatPrice(subtotal)}</div>
                </div>
                <div class="cart-controls">
                    <button class="quantity-button" data-cart-action="decrease" data-cart-id="${item.id}" data-cart-color="${item.color}" data-cart-size="${item.size}">−</button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-button" data-cart-action="increase" data-cart-id="${item.id}" data-cart-color="${item.color}" data-cart-size="${item.size}">+</button>
                    <button class="remove-button" data-cart-action="remove" data-cart-id="${item.id}" data-cart-color="${item.color}" data-cart-size="${item.size}">Remove</button>
                </div>
            </div>
        `;
  });

  panel.innerHTML += `
        <div class="cart-summary-bar">
            <span>Subtotal</span>
            <strong>₱${formatPrice(totals.subtotal)}</strong>
            <button class="primary-button" data-cart-tab="checkout">Continue to Checkout</button>
        </div>
    `;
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

  const orderItems = Array.isArray(lastConfirmedOrder.items)
    ? lastConfirmedOrder.items
    : [];
  const placedAt = lastConfirmedOrder.placedAt
    ? new Date(lastConfirmedOrder.placedAt).toLocaleString("en-PH", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "Recently";

  panel.innerHTML = `
        <div class="confirmation">
            <h2>Order Confirmed</h2>
            <p>Your Mode Match demo order has been placed successfully.</p>
            <p class="confirmation-note">Order date: ${placedAt}</p>
            <div class="confirmation-order-items">
                ${orderItems
                  .map(function (item) {
                    return `
                        <div class="confirmation-order-item">
                            <span>${item.name} × ${item.quantity}</span>
                            <strong>₱${formatPrice(item.lineTotal)}</strong>
                        </div>
                    `;
                  })
                  .join("")}
            </div>
            <p><strong>Total: ₱${formatPrice(lastConfirmedOrder.total || 0)}</strong></p>
            <p class="confirmation-note">Your purchased quantities have been deducted from inventory. This confirmation is saved when you switch to another page.</p>
            <button class="primary-button" data-page="lookbook">Continue Shopping</button>
        </div>
    `;
  return true;
}

function renderCheckout() {
  const panel = document.getElementById("checkout-panel");
  const totals = cartTotals();
  const stockIssues = getCartStockIssues();

  if (cart.length === 0) {
    // Show the saved order confirmation instead of replacing it with an
    // empty-cart message after the user has completed checkout.
    if (renderOrderConfirmation(panel)) return;

    panel.innerHTML = `
            <div class="empty-message" style="margin:20px;">
                <h3>Nothing to check out yet.</h3>
                <p>Your cart will appear here before you place a demo order.</p>
                <button class="secondary-button" data-cart-tab="cart">Back to Cart</button>
            </div>
        `;
    return;
  }

  panel.innerHTML = `
        <div class="checkout-layout">
            <div class="checkout-items">
                <h2>Bag</h2>
                ${cart
                  .map(function (item) {
                    const product = getProduct(item.id);
                    if (!product) return "";
                    return `
                        <div class="checkout-item">
                            <img src="${product.image}" alt="${product.name}">
                            <div class="checkout-item-info">
                                <strong>${product.name}</strong>
                                <span>${item.color || "Default"}${item.size ? " · Size " + item.size : ""} · Qty ${item.quantity}</span>
                            </div>
                            <strong>₱${formatPrice(product.price * item.quantity)}</strong>
                        </div>
                    `;
                  })
                  .join("")}
            </div>

            <div class="checkout-summary">
                <h2>Summary</h2>
                ${stockIssues.length ? `
                    <div class="stock-warning" role="alert">
                        <strong>Stock needs attention</strong>
                        <ul>
                            ${stockIssues
                              .map(function (issue) {
                                return `<li>${issue.productName}: requested ${issue.requested}, available ${issue.available}</li>`;
                              })
                              .join("")}
                        </ul>
                        <span>Return to your cart and adjust the quantities before placing your order.</span>
                    </div>
                ` : ""}
                <div class="summary-row"><span>Subtotal</span><strong>₱${formatPrice(totals.subtotal)}</strong></div>
                <div class="summary-row"><span>Estimated Delivery &amp; Handling</span><strong>₱${formatPrice(totals.delivery)}</strong></div>
                <div class="summary-row total"><span>Total</span><strong>₱${formatPrice(totals.total)}</strong></div>
                <button id="place-order-button" class="primary-button full-button" ${stockIssues.length ? "disabled" : ""}>Place Demo Order</button>
                <button class="secondary-button full-button" data-cart-tab="cart">Back to Cart</button>
            </div>
        </div>
    `;
}

function placeDemoOrder() {
  if (cart.length === 0) {
    showToast("Your cart is empty.");
    renderCheckout();
    return;
  }

  // Recheck inventory at the moment the order is submitted.
  const stockIssues = getCartStockIssues();
  if (stockIssues.length > 0) {
    renderCheckout();
    showToast("Some items no longer have enough stock. Please review your cart.");
    return;
  }

  const totals = cartTotals();

  // Save a complete order snapshot before clearing the active cart.
  // The snapshot is independent from cart state and survives navigation/reload.
  const orderedItems = cart
    .map(function (item) {
      const product = getProduct(item.id);
      if (!product) return null;

      return {
        id: product.id,
        name: product.name,
        image: product.image,
        color: item.color || "Default",
        size: item.size || "",
        quantity: item.quantity,
        unitPrice: product.price,
        lineTotal: product.price * item.quantity,
      };
    })
    .filter(Boolean);

  // Deduct the purchased quantities from inventory.
  cart.forEach(function (item) {
    const product = getProduct(item.id);
    if (product) {
      product.stock -= item.quantity;
    }
  });
  saveInventory();

  lastConfirmedOrder = {
    placedAt: new Date().toISOString(),
    items: orderedItems,
    subtotal: totals.subtotal,
    delivery: totals.delivery,
    total: totals.total,
  };
  localStorage.setItem(
    LAST_ORDER_STORAGE_KEY,
    JSON.stringify(lastConfirmedOrder),
  );

  // Empty and persist the cart only after the order and inventory are saved.
  cart = [];
  saveCart();
  updateCartCount();

  // Refresh all product views so the reduced stock appears immediately.
  renderShop();
  renderBuilderProducts();
  if (selectedProductId !== null) renderProductDetails();

  // Render from the saved order object so the confirmation can be rebuilt
  // whenever the Checkout tab is opened again.
  renderOrderConfirmation(document.getElementById("checkout-panel"));
}

/* ==========================================
   12. SETTINGS / LIGHT AND DARK MODE
========================================== */
function applyTheme(theme) {
  document.body.classList.toggle("dark-theme", theme === "dark");
  localStorage.setItem("modeMatchTheme", theme);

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

  if (event.target.id === "change-username-button") {
    changeUsername();
    return;
  }

  if (event.target.id === "logout-button") {
    localStorage.removeItem("modeMatchUsername");
    window.location.href = "app.html";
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
loadUsername();
applyTheme(localStorage.getItem("modeMatchTheme") || "light");
updateCartCount();
renderShop();
renderBuilderProducts();
renderSelectedOutfit();
renderCart();
switchCartTab("cart");
