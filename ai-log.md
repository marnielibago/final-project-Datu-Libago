# AI Log

## Entry 1: November 24, 2026

### User story: US1: Outfit Gallery & Style Filters

- What I asked: How to create a fashion lookbook that displays different outfit ideas and filterable clothing items using HTML, CSS, and JavaScript.

- What the AI suggested: Create a section container in index.html, store an array of product and outfit objects in JavaScript, and use forEach() to render responsive cards inside a CSS grid.

- What I changed or rejected, and why: I split the Lookbook into two separate tabs (Outfit Ideas and Shop) so users can either choose pre-made outfits or browse individual clothing items. I also used actual product photographs instead of placeholder images.

- How I tested it: Opened index.html using Live Server, tested switching between the Outfit Ideas and Shop tabs, and checked the product filtering and image displays.

- What I learned: I learned how Array.filter() and forEach() dynamically update website content based on search inputs and selected categories.

## Entry 2: November 26, 2026

### User story: US2: Outfit Builder

- What I asked: How to build an interactive Outfit Builder where users can select tops, bottoms, outerwear, and accessories while viewing their selected outfit.

- What the AI suggested: Use a JavaScript object to store selected clothing items by category and create a fixed summary panel using CSS positioning.

- What I changed or rejected, and why: I organized the selected clothing into separate categories so choosing another item in the same category replaces the previous selection. I also added a live total price calculator and an option to add the completed outfit to the cart.

- How I tested it: Selected clothing items from different categories, replaced selected pieces, removed individual items, and checked whether the total price changed.

- What I learned: I learned that organizing selected products inside a JavaScript object makes it easier to manage clothing categories and calculate outfit prices.

## Entry 3: November 28, 2026

### User story: US3: Product Details with Size Guide

- What I asked: How to display product details with selectable color swatches, available sizes, stock information, and a pop-up size guide using HTML, CSS, and JavaScript.

- What the AI suggested: Create a dynamic product details section and use JavaScript event listeners to handle color selection, size selection, and opening or closing the size guide modal.

- What I changed or rejected, and why: I added stock validation to prevent users from selecting unavailable sizes or purchasing products with insufficient stock. I also organized the Size Guide into a measurement table to help customers choose suitable clothing sizes.

- How I tested it: Opened product details, changed color selections and sizes, opened and closed the Size Guide modal, and checked the availability indicators.

- What I learned: I learned how JavaScript event listeners and conditional statements can control product variations and prevent invalid selections.

## Entry 4: November 29, 2026

### User story: US4: Shopping Cart & Demo Checkout

- What I asked: How to save shopping cart items across page reloads and allow users to adjust quantities before checking out.

- What the AI suggested: Store cart information in localStorage using JSON.stringify() and JSON.parse(), update the cart quantity indicator, and create buttons for increasing, decreasing, and removing products.

- What I changed or rejected, and why: I organized the Cart page into separate Cart and Checkout tabs. I also added quantity validation, a delivery fee of ₱100, an order summary, and a demo order confirmation.

- How I tested it: Added clothing products to the cart, refreshed the browser, adjusted quantities, removed products, and reviewed the checkout summary.

- What I learned: I learned how LocalStorage can preserve shopping cart information even after refreshing the browser.

## Entry 5: November 30, 2026

### User story: US5: Welcome Page & Theme Settings

- What I asked: How to create a welcome entry screen using app.html and implement Light Mode and Dark Mode settings.

- What the AI suggested: Create an entry page that accepts a username, saves it in localStorage, and redirects the user to index.html. Use CSS custom properties to manage different themes.

- What I changed or rejected, and why: I used a separate app.html entry page and added theme switching inside Settings. I also organized the navigation into separate sections to make the application easier to use.

- How I tested it: Opened the welcome page, entered a username, accessed the main application, and switched between Light Mode and Dark Mode.

- What I learned: I learned how CSS variables and LocalStorage can be used to maintain consistent themes and save user preferences.

## Entry 6: December 3, 2026

### User story: US6: Account Registration & Login

- What I asked: How to replace the username entry screen with a registration and login system using LocalStorage only, including password validation.

- What the AI suggested: Create separate Login and Register forms, validate account information using JavaScript, check for duplicate usernames and emails, and save account information locally.

- What I changed or rejected, and why: I added password requirements that include a minimum of 8 characters, at least one uppercase letter, one lowercase letter, and one number. Special characters are not allowed. I also implemented login using either username or email and password hashing before storing credentials.

- How I tested it: Tested password requirements, registered an account, checked duplicate account rejection, logged in using username and email, and entered incorrect passwords to verify that authentication errors appeared.

- What I learned: I learned how form validation, regular expressions, password hashing, and LocalStorage can work together to create a basic educational account system.

## Entry 7: December 3, 2026

### User story: US7: Customer Profile & Delivery Address Management

- What I asked: How to create a customer profile where users can update personal information, upload a profile picture, and manage delivery addresses.

- What the AI suggested: Create a separate Profile page with editable form fields and use LocalStorage to save personal information, uploaded pictures, and delivery addresses.

- What I changed or rejected, and why: I separated personal information from delivery addresses and added support for multiple saved addresses, including Home, Work, and Other. I also added profile picture uploading, editing, deleting addresses, and selecting a default delivery address.

- How I tested it: Checked the profile form and its saving logic, reviewed the image compression and LocalStorage handling, and verified that profile and address data are organized by account.

- What I learned: I learned how FileReader, image compression, and LocalStorage can be used to manage uploaded profile pictures and customer information without a backend database.

## Entry 8: December 3, 2026

### User story: US8: Wishlist & Favorite Products

- What I asked: How to allow customers to save favorite clothing products and manage them separately from their shopping cart.

- What the AI suggested: Create a Wishlist page, use heart buttons for saving products, and store favorite product IDs in LocalStorage.

- What I changed or rejected, and why: I made the Wishlist separate from the shopping cart so users can save products without immediately purchasing them. I also included options for removing favorites and adding saved products directly to the cart.

- How I tested it: Reviewed the wishlist rendering and account-specific storage implementation and checked that wishlist data uses a separate storage key from cart information.

- What I learned: I learned that storing product IDs instead of duplicating complete product information makes wishlist management easier.

## Entry 9: December 3, 2026

### User story: US9: Checkout & Delivery Validation

- What I asked: How to require customers to provide a mobile number and delivery address before placing an order.

- What the AI suggested: Connect the checkout process to the user's saved profile and delivery addresses, then validate required information before allowing order placement.

- What I changed or rejected, and why: I added a checkout validation process that prevents customers from placing orders when their contact number or delivery address is missing. I also connected the checkout page to the saved address book and added delivery information to the order summary.

- How I tested it: Reviewed the checkout validation logic and tested the data-layer conditions for missing delivery information to ensure stock deduction happens only after a valid order is accepted.

- What I learned: I learned how form validation and conditional statements can prevent incomplete transactions and protect inventory from being deducted before a successful order.

## Entry 10: December 3, 2026

###  User story: US10: My Orders & Order Tracking

- What I asked: How to create an order history page where customers can view their previous purchases and monitor order progress.

- What the AI suggested: Store completed order information in LocalStorage and create an order history section that displays product details, order totals, delivery information, and order statuses.

- What I changed or rejected, and why: I added a separate My Orders page and included simulated order statuses such as Pending, Processing, Shipped, and Delivered. I also saved the delivery address and contact number used during checkout so that changes to the customer's profile would not modify previous order records.

- How I tested it: Reviewed the order data structure and account-specific storage implementation and checked that order records preserve their own delivery information.

- What I learned: I learned how saving an order snapshot helps preserve transaction details even when a customer updates their profile later.

## Entry 11: December 3, 2026

### User story: US11: Settings & Account Management

- What I asked: How to improve the Settings page by adding useful account management, password changing, data backup, and privacy functions.

- What the AI suggested: Organize account settings into separate sections for security, appearance, data management, and account privacy.

- What I changed or rejected, and why: I added Change Password, Logout, Delete Account, Export My Data, and theme preferences. I also kept the existing Light Mode and Dark Mode functionality and avoided adding unnecessary shopping cart controls to Settings.

- How I tested it: Tested the password validation and password change logic, reviewed the account data export structure, and checked the account-specific storage organization.

- What I learned: I learned how organizing settings into separate sections makes account management easier and how JSON export can provide a backup of locally stored information.

## Entry 12: December 3, 2026

### User story: US12: Cart Redesign & Inventory Management

- What I asked: How to improve the shopping cart design and maintain separate shopping carts for different accounts while keeping product inventory shared.

- What the AI suggested: Organize cart information by user ID, maintain a shared product inventory, and update the cart interface with product images, quantity controls, subtotals, and an order summary.

- What I changed or rejected, and why: I redesigned the cart to have separate Cart and Checkout tabs, added improved product summaries, and preserved the shopping information when users navigate between pages. I also maintained shared inventory so purchases from one account affect the available stock for other accounts.

- How I tested it: Reviewed the account-specific cart storage and shared inventory logic, checked JavaScript syntax, and verified the project file references.

- What I learned: I learned how separating account-specific information from shared product inventory helps manage multiple users in a single browser-based shopping application.

## Entry 13: December 3, 2026

### User story: US13: Website Branding, Responsive Design & Documentation

- What I asked: How to improve the website branding using the provided MM logo, redesign the login page, organize the project folders, and update the project documentation.

- What the AI suggested: Use the provided logo as the main website branding, add a fashion-related photograph to the authentication page, separate CSS and JavaScript files into organized folders, and update the README, user stories, acceptance criteria, and AI log.

- What I changed or rejected, and why: I replaced the text-based logo with the provided MM logo, restored its transparent background, and added a fashion photograph to replace the plain black login panel. I also separated application styles and JavaScript modules into organized folders to make future development and maintenance easier.

- How I tested it: Checked JavaScript syntax, local file references, navigation targets, image assets, and ZIP archive integrity. A complete interactive browser walkthrough of every feature remains part of final manual testing.

- What I learned: I learned that organizing project files into separate folders improves maintainability and that consistent branding, responsive layouts, and updated documentation are important parts of developing a complete web application.