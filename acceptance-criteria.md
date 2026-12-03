# Acceptance Criteria

## Feature 1: Account Registration & Login

User Story 1: As a user, I want to register and log in using my account credentials, so that I can access my personal Mode Match account.

- AC1.1: Registering an account requires a full name, unique username, unique email address, and a password containing at least 8 characters, one uppercase letter, one lowercase letter, and one number. Special characters are not allowed.

- AC1.2: Logging in with a registered username or email and the correct password grants access to the main application, while incorrect credentials display an error message.

## Feature 2: Customer Profile & Profile Picture

User Story 2: As a user, I want to manage my personal profile and upload a profile picture, so that I can personalize and update my account information.

- AC2.1: Opening the Profile page displays the user's saved personal information, including full name, username, email address, and mobile number, with options to edit and save changes.

- AC2.2: Uploading or changing a valid profile picture updates the displayed image and saves it locally, so that it remains available after refreshing the browser.

## Feature 3: Delivery Address Management

User Story 3: As a user, I want to save and manage multiple delivery addresses, so that I can choose where my purchases should be delivered.

- AC3.1: Adding a delivery address requires the necessary recipient and location information, and successfully saved addresses appear in the user's Address Book.

- AC3.2: Users can edit or delete saved addresses and set a default address, which is automatically selected during checkout.

## Feature 4: Outfit Builder

User Story 4: As a user, I want to mix and match clothing pieces to create personalized outfits, so that I can explore different fashion combinations.

- AC4.1: Selecting clothing from categories such as tops, bottoms, outerwear, and accessories displays the selected items together in the Outfit Builder.

- AC4.2: Replacing or removing a selected item updates only its corresponding category, while the outfit summary and total price automatically update.

## Feature 5: Outfit Gallery & Style Filters

User Story 5: As a user, I want to browse outfit inspirations and filter clothing products, so that I can find styles that match my preferences.

- AC5.1: Opening the Lookbook displays separate Outfit Ideas and Shop tabs, where users can browse curated outfit collections and available clothing products.

- AC5.2: Selecting an outfit idea loads its clothing pieces into the Outfit Builder, while applying product filters displays matching results or a "No products found" message.

## Feature 6: Product Details with Size Guide

User Story 6: As a user, I want to view product details and check sizes and availability before purchasing, so that I can select suitable clothing items.

- AC6.1: Opening a product displays its image, name, price, description, available colors, sizes, and stock information.

- AC6.2: Selecting an available product variation allows the user to add it to the cart, while unavailable sizes are disabled and the Size Guide displays clothing measurements.

## Feature 7: Wishlist & Favorite Products

User Story 7: As a user, I want to save my favorite clothing products, so that I can easily find and purchase them later.

- AC7.1: Clicking the favorite or heart icon adds the selected product to the user's Wishlist, where saved products remain available after refreshing the browser.

- AC7.2: Users can remove products from their Wishlist or add saved products directly to their shopping cart without automatically removing them from the Wishlist.

## Feature 8: Shopping Cart

User Story 8: As a user, I want to manage my selected products in the shopping cart, so that I can review and adjust my purchases before checkout.

- AC8.1: Opening the Cart displays selected products with their images, names, colors, sizes, quantities, and individual prices, together with options to increase, decrease, or remove items.

- AC8.2: The cart automatically updates the subtotal, ₱100 delivery fee, and total amount when products or quantities change, while preserving cart information when navigating between pages.

## Feature 9: Checkout & Delivery Validation

User Story 9: As a user, I want to review my order and provide complete delivery information, so that my purchases can be properly recorded.

- AC9.1: Opening Checkout displays the order summary and selected delivery information, and requires a valid mobile number and delivery address before allowing the user to place an order.

- AC9.2: Successfully placing an order saves the purchase and delivery details in My Orders, deducts the purchased quantities from the available inventory, and clears the active shopping cart.

## Feature 10: My Orders & Order Tracking

User Story 10: As a user, I want to view my previous purchases and order statuses, so that I can monitor and review my transactions.

- AC10.1: Opening My Orders displays the user's saved purchases, including order number, order date, purchased products, quantities, total payment, and delivery information.

- AC10.2: Each order displays its simulated status, including Pending, Processing, Shipped, or Delivered, together with its order tracking information.

## Feature 11: Settings & Account Management

User Story 11: As a user, I want to manage my account preferences and personal data, so that I can customize and control my Mode Match account.

- AC11.1: The Settings page allows users to switch between Light and Dark Mode, change their password, log out, and export their account information.

- AC11.2: Selecting Delete Account requires confirmation and removes the associated account information, including its profile, addresses, cart, wishlist, and order history, from LocalStorage.

## Feature 12: LocalStorage & Responsive Design

User Story 12: As a user, I want my account and shopping information to be stored locally and accessible through different screen sizes, so that I can use Mode Match conveniently.

- AC12.1: Account information, profile details, addresses, carts, wishlists, orders, and settings are saved using browser 
LocalStorage without requiring an external database, while product inventory remains shared between accounts.

- AC12.2: The application displays responsive layouts across desktop, tablet, and mobile browsers, keeping its main navigation, shopping features, and account functions accessible.