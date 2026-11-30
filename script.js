
// KEEP YOUR COMPLETE PRODUCTS ARRAY ABOVE THIS CODE.

// STORE INFORMATION
let cart = [];
let selectedOutfit = {
    tops: null,
    bottoms: null,
    outerwear: null,
    accessories: null
};

let selectedColors = {};

// GET HTML ELEMENTS
const lookbookGrid = document.getElementById("lookbook-grid");
const searchInput = document.getElementById("search-input");
const genderFilter = document.getElementById("gender-filter");
const categoryFilter = document.getElementById("category-filter");
const styleFilter = document.getElementById("style-filter");
const colorFilter = document.getElementById("color-filter");
const occasionFilter = document.getElementById("occasion-filter");

// FORMAT PRICE
function formatPrice(price) {
    return Number(price).toLocaleString("en-PH");
}

// GET SELECTED PRODUCT COLOR
function getProductColor(product) {
    return selectedColors[product.id] || product.colors[0];
}

// GET PRODUCT IMAGE
function getProductImage(product, color) {
    return product.variations[color] || product.image;
}

// FILTER PRODUCTS
function getFilteredProducts() {
    const search = searchInput.value.toLowerCase();
    const gender = genderFilter.value;
    const category = categoryFilter.value;
    const style = styleFilter.value;
    const color = colorFilter.value;
    const occasion = occasionFilter.value;

    return products.filter(function(product) {

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.description.toLowerCase().includes(search);

        let matchesGender =
            gender === "all" ||
            product.gender.includes(gender) ||
            (gender !== "unisex" && product.gender.includes("unisex"));

        const matchesCategory =
            category === "all" || product.category === category;

        const matchesStyle =
            style === "all" || product.style === style;

        const matchesColor =
            color === "all" || product.colors.includes(color);

        const matchesOccasion =
            occasion === "all" || product.occasion.includes(occasion);

        return (
            matchesSearch &&
            matchesGender &&
            matchesCategory &&
            matchesStyle &&
            matchesColor &&
            matchesOccasion
        );
    });
}

// CREATE PRODUCT CARD
function createProductCard(product) {
    const color = getProductColor(product);
    const image = getProductImage(product, color);
    const outOfStock = product.stock <= 0;

    return `
        <article class="product-card">

            <div class="product-image-wrap">
                <img
                    src="${image}"
                    alt="${product.name}"
                    onerror="this.onerror=null;this.src='images/placeholder.jpg';"
                >
            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <p class="product-price">
                    ₱${formatPrice(product.price)}
                </p>

                <span class="stock-label ${outOfStock ? "out-of-stock" : ""}">
                    ${outOfStock ? "Out of Stock" : "In Stock: " + product.stock}
                </span>

                <label class="product-color-label">
                    Choose Color
                </label>

                <select
                    class="product-color-select"
                    data-color-product="${product.id}"
                >
                    ${product.colors.map(function(productColor) {
                        return `
                            <option
                                value="${productColor}"
                                ${productColor === color ? "selected" : ""}
                            >
                                ${productColor.charAt(0).toUpperCase() + productColor.slice(1)}
                            </option>
                        `;
                    }).join("")}
                </select>

                <div class="product-actions">

                    <button
                        class="add-cart-button"
                        data-add-cart="${product.id}"
                        ${outOfStock ? "disabled" : ""}
                    >
                        ${outOfStock ? "Unavailable" : "Add to Cart"}
                    </button>

                    <button
                        class="outfit-button"
                        data-add-outfit="${product.id}"
                    >
                        Add to Outfit
                    </button>

                </div>
            </div>
        </article>
    `;
}

// DISPLAY LOOKBOOK
function displayLookbook(productList) {
    lookbookGrid.innerHTML = "";

    if (productList.length === 0) {
        lookbookGrid.innerHTML = `
            <div class="empty-message">
                <h3>No products found</h3>
                <p>Try changing your search or filters.</p>
            </div>
        `;
    } else {
        productList.forEach(function(product) {
            lookbookGrid.innerHTML += createProductCard(product);
        });
    }

    document.getElementById("product-result-count").textContent =
        productList.length + " product(s) found";
}

// APPLY FILTERS
function applyFilters() {
    const filteredProducts = getFilteredProducts();

    displayLookbook(filteredProducts);
    displayStylingProducts();
}

// DISPLAY OUTFIT BUILDER PRODUCTS
function displayStylingProducts() {
    const container = document.getElementById("styling-products");
    const selectedCategory = document.getElementById("builder-category").value;

    const filteredProducts = getFilteredProducts().filter(function(product) {
        return selectedCategory === "all" ||
            product.category === selectedCategory;
    });

    container.innerHTML = "";

    if (filteredProducts.length === 0) {
        container.innerHTML = `
            <div class="empty-message">
                No products available in this category.
            </div>
        `;
        return;
    }

    filteredProducts.forEach(function(product) {
        const color = getProductColor(product);
        const image = getProductImage(product, color);

        container.innerHTML += `
            <div class="builder-product">

                <img
                    src="${image}"
                    alt="${product.name}"
                    onerror="this.onerror=null;this.src='images/placeholder.jpg';"
                >

                <h4>${product.name}</h4>

                <p>₱${formatPrice(product.price)}</p>

                <button
                    data-add-outfit="${product.id}"
                >
                    Select Item
                </button>

            </div>
        `;
    });
}

// CHANGE PRODUCT COLOR
function changeProductColor(productId, color) {
    selectedColors[productId] = color;

    applyFilters();
}

// ADD PRODUCT TO CART
function addToCart(productId) {
    const product = products.find(function(item) {
        return item.id === productId;
    });

    if (!product || product.stock <= 0) {
        alert("Sorry, this product is out of stock.");
        return;
    }

    const color = getProductColor(product);

    const existingItem = cart.find(function(item) {
        return item.id === productId && item.color === color;
    });

    const quantityInCart = existingItem ? existingItem.quantity : 0;

    if (quantityInCart >= product.stock) {
        alert("You have reached the available stock for this product.");
        return;
    }

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            color: color,
            quantity: 1
        });
    }

    displayCart();
}

// DISPLAY SHOPPING CART
function displayCart() {
    const cartContainer = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    cartContainer.innerHTML = "";

    let total = 0;
    let totalQuantity = 0;

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-message">
                <h3>Your cart is empty.</h3>
                <p>Explore our collections and add your favorite products.</p>
            </div>
        `;
    }

    cart.forEach(function(item) {
        const product = products.find(function(product) {
            return product.id === item.id;
        });

        if (!product) return;

        const subtotal = product.price * item.quantity;

        total += subtotal;
        totalQuantity += item.quantity;

        cartContainer.innerHTML += `
            <div class="cart-item">

                <div class="cart-item-info">
                    <h4>${product.name}</h4>
                    <p>Color: ${item.color}</p>
                    <p>Price: ₱${formatPrice(product.price)}</p>
                    <p>Subtotal: ₱${formatPrice(subtotal)}</p>
                </div>

                <div class="cart-controls">

                    <button
                        data-cart-action="decrease"
                        data-cart-id="${item.id}"
                        data-cart-color="${item.color}"
                    >
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button
                        data-cart-action="increase"
                        data-cart-id="${item.id}"
                        data-cart-color="${item.color}"
                    >
                        +
                    </button>

                    <button
                        class="remove-cart-button"
                        data-cart-action="remove"
                        data-cart-id="${item.id}"
                        data-cart-color="${item.color}"
                    >
                        Remove
                    </button>

                </div>
            </div>
        `;
    });

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = formatPrice(total);
}

// UPDATE CART QUANTITY
function updateCart(productId, color, action) {
    const item = cart.find(function(cartItem) {
        return cartItem.id === productId && cartItem.color === color;
    });

    if (!item) return;

    const product = products.find(function(product) {
        return product.id === productId;
    });

    if (action === "increase") {
        if (item.quantity < product.stock) {
            item.quantity++;
        } else {
            alert("No more stock available.");
        }
    }

    if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(function(cartItem) {
                return !(
                    cartItem.id === productId &&
                    cartItem.color === color
                );
            });
        }
    }

    if (action === "remove") {
        cart = cart.filter(function(cartItem) {
            return !(
                cartItem.id === productId &&
                cartItem.color === color
            );
        });
    }

    displayCart();
}

// ADD ITEM TO OUTFIT BUILDER
function addToOutfit(productId) {
    const product = products.find(function(item) {
        return item.id === productId;
    });

    if (!product) return;

    selectedOutfit[product.category] = {
        id: product.id,
        color: getProductColor(product)
    };

    displayOutfit();
}

// DISPLAY SELECTED OUTFIT
function displayOutfit() {
    const categories = [
        "tops",
        "bottoms",
        "outerwear",
        "accessories"
    ];

    categories.forEach(function(category) {
        const container = document.getElementById("selected-" + category);
        const selectedItem = selectedOutfit[category];

        if (!selectedItem) {
            container.textContent =
                category === "bottoms" ? "No bottoms selected" :
                "No " + category + " selected";
            return;
        }

        const product = products.find(function(item) {
            return item.id === selectedItem.id;
        });

        if (!product) return;

        container.innerHTML = `
            <p>
                ${product.name} - ${selectedItem.color}
                <button
                    class="remove-outfit-item"
                    data-remove-outfit="${category}"
                >
                    Remove
                </button>
            </p>
        `;
    });

    const selectedCount = categories.filter(function(category) {
        return selectedOutfit[category] !== null;
    }).length;

    document.getElementById("outfit-result").textContent =
        selectedCount === 0
            ? "Start selecting items to create your outfit."
            : selectedCount + " item(s) selected for your outfit.";
}

// CLEAR OUTFIT
function clearOutfit() {
    selectedOutfit = {
        tops: null,
        bottoms: null,
        outerwear: null,
        accessories: null
    };

    displayOutfit();
}

// RESET FILTERS
function resetFilters() {
    searchInput.value = "";
    genderFilter.value = "all";
    categoryFilter.value = "all";
    styleFilter.value = "all";
    colorFilter.value = "all";
    occasionFilter.value = "all";

    applyFilters();
}

// CHECKOUT DEMO
function checkout() {
    const message = document.getElementById("checkout-message");

    if (cart.length === 0) {
        message.textContent = "Your cart is empty. Add products before checkout.";
        return;
    }

    message.textContent =
        "Thank you for shopping at Mode Match! This is a demo checkout.";

    // This is only a demonstration.
    // No real payment or order is processed.
}

// EVENT LISTENERS FOR FILTERS
searchInput.addEventListener("input", applyFilters);
genderFilter.addEventListener("change", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
styleFilter.addEventListener("change", applyFilters);
colorFilter.addEventListener("change", applyFilters);
occasionFilter.addEventListener("change", applyFilters);

// RESET FILTER BUTTON
document.getElementById("reset-filters").addEventListener("click", resetFilters);

// OUTFIT BUILDER CATEGORY FILTER
document.getElementById("builder-category").addEventListener("change", displayStylingProducts);

// CLEAR OUTFIT BUTTON
document.getElementById("clear-outfit").addEventListener("click", clearOutfit);

// CHECKOUT BUTTON
document.getElementById("checkout-button").addEventListener("click", checkout);

// COLLECTION BUTTONS
document.querySelectorAll("[data-collection]").forEach(function(button) {
    button.addEventListener("click", function() {
        genderFilter.value = button.dataset.collection;
        applyFilters();

        document.getElementById("lookbook").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// HANDLE PRODUCT BUTTONS AND COLOR CHANGES
document.addEventListener("click", function(event) {

    const cartButton = event.target.closest("[data-add-cart]");

    if (cartButton) {
        addToCart(Number(cartButton.dataset.addCart));
        return;
    }

    const outfitButton = event.target.closest("[data-add-outfit]");

    if (outfitButton) {
        addToOutfit(Number(outfitButton.dataset.addOutfit));
        return;
    }

    const removeOutfitButton = event.target.closest("[data-remove-outfit]");

    if (removeOutfitButton) {
        selectedOutfit[removeOutfitButton.dataset.removeOutfit] = null;
        displayOutfit();
        return;
    }

    const cartControl = event.target.closest("[data-cart-action]");

    if (cartControl) {
        updateCart(
            Number(cartControl.dataset.cartId),
            cartControl.dataset.cartColor,
            cartControl.dataset.cartAction
        );
    }
});

// HANDLE COLOR SELECT
document.addEventListener("change", function(event) {
    if (event.target.matches("[data-color-product]")) {
        changeProductColor(
            Number(event.target.dataset.colorProduct),
            event.target.value
        );
    }
});

// INITIAL DISPLAY
applyFilters();
displayCart();
displayOutfit();
