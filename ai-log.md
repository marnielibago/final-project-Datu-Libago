## AI Log

# Entry 1: November 24, 2026

- User story: US1: View Fashion Lookbook & Style Filters

- What I asked: How to create a fashion lookbook that displays different outfit ideas and filterable clothing items using HTML, CSS, and JavaScript.

- What the AI suggested: Create a section container in index.html, store an array of product/outfit objects in script.js, and use a forEach loop to render responsive cards inside a CSS grid.

- What I changed or rejected, and why: I split the Lookbook into two separate tabs (Outfit Ideas and Shop) so users can either pick pre-made outfits in one click or search and filter individual items by collection, category, and style. I also linked real .jpg product photos from our images/ folder instead of placeholder links.

- How I tested it: Opened index.html using Live Server, tested switching between the Outfit Ideas and Shop tabs, verified all product images loaded properly, and checked that filtering with no matches shows "No products found".

- What I learned: I learned how Array.filter() and forEach() dynamically update the DOM based on dropdown and search inputs, and that image file paths must match the exact filenames in the images/ folder.

# Entry 2: November 26, 2026

- User story: US2: Outfit Builder (Mix and Match Clothing Pieces)

- What I asked: How to build an interactive Outfit Builder where selected tops, bottoms, outerwear, and accessories stay visible on the side while the user browses items.

- What the AI suggested: Use a JavaScript object (selectedOutfit) keyed by clothing category to store selected item IDs, and render a sticky summary panel on the left using position: sticky in CSS.

- What I changed or rejected, and why: Instead of allowing multiple tops or bottoms at the same time, I structured selectedOutfit with fixed slots (tops, bottoms, outerwear, accessories) so selecting a new piece in the same category cleanly swaps it out. I also added a live total calculator and disabled the Checkout Outfit button when no items are selected.

- How I tested it: Selected items from different categories, swapped a top with another top to verify only that slot changed, removed an individual piece, and checked that the total price updated accurately.

- What I learned: Storing state in a structured JavaScript object makes it much easier to swap, remove, and calculate totals for specific outfit categories without reloading the page.

# Entry 3: November 28, 2026

- User story: US3: Product Details with Size Guide & Stock Indicators

- What I asked: How to display a product details view with selectable color swatches, sizes, stock availability, and a pop-up size guide modal.

- What the AI suggested: Render a dynamic product detail container when clicking "View Product" and toggle a .hidden CSS class on a modal element when clicking the Size Guide button.

- What I changed or rejected, and why: I added logic to disable out-of-stock sizes and prevent adding items to the cart if no size is selected (for clothing with sizes) or if stock reaches zero. I also styled the Size Guide modal as a clean measurement table (S, M, L, XL for Chest, Waist, and Hip).

- How I tested it: Clicked View Product on several items, switched color swatches and sizes, opened and closed the Size Guide modal, and verified that out-of-stock buttons are disabled.

- What I learned: Using data-* attributes with event delegation on document lets dynamically generated buttons (like swatches, sizes, and modal triggers) work reliably without re-attaching event listeners.

# Entry 4: November 29, 2026

- User story: US4: Shopping Cart & Demo Checkout Summary

- What I asked: How to save shopping cart items across page reloads and allow users to adjust item quantities before checking out.

- What the AI suggested: Store the cart array in localStorage as JSON, update the navbar badge count whenever items change, and render quantity + and − buttons.

- What I changed or rejected, and why: I prevented users from increasing item quantities beyond the product's available stock value and added a toast notification (showToast) for feedback. I also organized the Cart page into Cart and Checkout tabs so users can review delivery fees (₱100) and place a demo order cleanly.

- How I tested it: Added outfits and single items to the cart, refreshed the browser to confirm localStorage kept the items, tested +/−/Remove controls, and completed a demo checkout.

- What I learned: JSON.stringify() and JSON.parse() allow complex arrays of cart objects (with ID, color, size, and quantity) to persist in localStorage.

# Entry 5: November 30, 2026

- User story: US5: Personalized Username Entry & Light/Dark Theme Settings

- What I asked: How to create a welcome entry screen (app.html) that asks for a username before opening index.html, plus a Light/Dark mode toggle in Settings.

- What the AI suggested: Validate the username input on app.html, save it to localStorage, redirect to index.html, and toggle a .dark-theme class on <body> using CSS custom properties (:root).

- What I changed or rejected, and why: I added a redirect check (loadUsername()) so anyone opening index.html without a saved username is automatically guided to app.html, and added a Change User button in the header and Settings page so users can update or switch names anytime.

- How I tested it: Cleared localStorage and opened index.html to verify it redirected to app.html, tested submitting a blank username to confirm the error message appeared, logged in, and toggled between Light and Dark themes.

- What I learned: CSS variables (--bg, --surface, --text) make implementing a consistent Light and Dark theme across multiple pages and components clean and maintainable.
# Entry 6: December 3, 2026 — Account, Profile, Shopping, and Documentation Upgrade

- User request: Replace the nickname entry screen with a LocalStorage-only login/register system; add editable customer profiles, profile pictures, contact numbers, delivery addresses, checkout validation, multiple addresses, wishlist, order history, simulated tracking, password management, data export, redesigned cart, the supplied MM logo, and a cleaner project structure. Update README, acceptance criteria, user stories, and this AI log.

- What the AI suggested: Use account-scoped LocalStorage keys so each account has separate profile, address book, cart, wishlist, orders, and preferences, while keeping product inventory shared. Use salted password hashing in the browser, add delivery validation before order placement, and separate account/authentication code from the product catalog and main shop behavior.

- What was implemented: Added Login and Register screens; duplicate username/email checks; an 8-character password minimum with uppercase, lowercase, and number requirements and no special characters; PBKDF2 password derivation with a per-account random salt; LocalStorage session expiry; profile editing and compressed profile-picture uploads; multiple addresses with default selection; checkout validation for mobile number and delivery address; an updated cart layout; wishlist; My Orders; simulated order status progression; password changes; theme and compact-view preferences; a JSON data export; account deletion; and the uploaded MM logo in the header, authentication page, footer, and favicon reference.

- LocalStorage organization: Added `mm_users_v1`, `mm_session_v1`, account-scoped `mm_profile_<userId>`, `mm_addresses_<userId>`, `mm_cart_<userId>`, `mm_orders_<userId>`, `mm_wishlist_<userId>`, and `mm_settings_<userId>` keys, plus shared `mm_inventory_v1`. Added migration logic for the earlier single-user cart, order confirmation, and theme values.

- Project organization: Moved the product catalog into `js/data/products.js`; moved account persistence helpers and password/authentication logic into `js/modules/`; separated login behavior into `js/auth.js`; and split CSS into a shared base, components, page styles, and responsive refinements.

- Validation performed: Ran `node --check` on all JavaScript files, verified no duplicate static HTML IDs, checked static `getElementById` references against the main document (the remaining profile form IDs are intentionally generated dynamically), and audited the final file structure and image references. A full interactive browser pass still needs to be performed in a normal local browser using Live Server.

- Important limitation: All account and shopping information remains in the current browser's LocalStorage. Password hashing is a learning feature, not server-grade authentication. Payment and shipping statuses are simulated; the project does not connect to a real payment provider or courier.


# Entry 7: December 3, 2026 — Transparent Logo and Login Photography Refinement

- User request: Remove the black rectangle behind the MM logo in the header/footer and replace the solid black login-page panel with a matching fashion photograph.
- What the AI suggested: Restore the original RGBA logo source, crop only its transparent canvas, and use a neutral beige fashion-editorial photograph with a dark rose/charcoal overlay so the authentication copy remains legible.
- What was changed: Replaced the flattened RGB logo asset with a cropped lossless WebP that preserves alpha transparency; removed black CSS backgrounds behind header, footer, and authentication logo instances; updated logo sizing to preserve the natural aspect ratio; replaced the login panel's solid charcoal fill with a Pexels fashion photograph and a readable gradient overlay.
- Photo credit: Nataliya Vaitkevich, [Pexels photo 4456710](https://www.pexels.com/photo/woman-wearing-a-trench-coat-4456710/), listed as free under the Pexels license. The browser loads the image from the Pexels image URL, so this decorative background requires internet access.
- Validation performed: Checked the updated logo is RGBA with transparent pixels, confirmed logo references still use the shared asset, and reviewed the updated CSS/HTML paths. A live visual check should still be made using Live Server.
