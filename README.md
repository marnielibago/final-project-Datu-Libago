# Mode Match

**Mode Match** is a front-end fashion styling and shopping application. It helps users discover clothing, explore outfit inspiration, mix and match products, save favorites, and complete a simulated shopping checkout.

The project is built for educational purposes using HTML, CSS, JavaScript, and browser `localStorage`. It does not use a backend, online database, real payment gateway, or courier API.

## Problem

Finding clothing that matches a personal style, color preference, size, and occasion can take time. Many shopping pages also present individual products without a simple way to preview coordinated outfits.

## Target Users

People who want a simple way to browse fashion products, explore outfit ideas, create combinations, and keep track of demo purchases.

## Solution

Mode Match combines a searchable clothing catalog, an Outfit Builder, an Outfit Ideas Lookbook, a wishlist, a customer profile, a saved delivery address book, an account-specific cart, and a simulated order history in one responsive website.

## Main Features

### Account and profile
- Register and log in with a username or email address.
- Password rules: at least 8 characters, one uppercase letter, one lowercase letter, and one number; special characters are not allowed.
- Passwords are salted and derived with the browser Web Crypto API before they are saved.
- Edit full name, username, email, mobile number, and profile picture.
- Save multiple delivery addresses and choose a default address.
- Change the account password or delete the local account.

### Fashion discovery and styling
- Browse Women, Men, and Unisex collections.
- Search and filter products by collection, category, and style.
- View product photographs, descriptions, colors, sizes, price, and stock.
- Use the Size Guide.
- Browse Outfit Ideas and load a suggested outfit into the Outfit Builder.
- Build an outfit from tops, bottoms, outerwear, and accessories.

### Shopping and orders
- Save products to a personal wishlist.
- Keep a separate cart for each registered account.
- Change item quantities or remove items from the redesigned shopping bag.
- Checkout is blocked until a valid mobile number and saved delivery address are available.
- Each completed demo order stores a snapshot of its items and delivery details.
- Inventory is shared across accounts and stock is deducted only after a valid order is saved.
- View order history and advance simulated order status through Pending, Processing, Shipped, and Delivered.

### Settings
- Switch between Light and Dark themes.
- Toggle compact product cards and shopping update preferences.
- Export account data as a JSON backup.
- Restore default appearance and display preferences.

## Pages

- **Login / Register (`app.html`)** — browser-only account creation and sign-in.
- **Home (`index.html`)** — store introduction and collection shortcuts.
- **Lookbook** — Outfit Ideas and the Shop catalog.
- **Product Details** — product variations, stock, and size guide.
- **Outfit Builder** — mix and match a coordinated look.
- **Wishlist** — saved favorite products.
- **Cart / Checkout** — account-specific shopping bag and delivery validation.
- **My Orders** — saved purchases and simulated order status.
- **My Profile** — personal information, profile picture, and delivery address book.
- **Settings** — appearance, preferences, password change, data export, and account deletion.
- **About** — project information and team.

## Project Structure

```text
MODE-MATCH/
├── app.html
├── index.html
├── README.md
├── acceptance-criteria.md
├── user-story.md
├── ai-log.md
├── assets/
│   └── brand/
│       ├── default-avatar.svg
│       └── mode-match-logo.webp              # Transparent MM brand mark
├── images/                         # Existing product photographs
├── css/
│   ├── styles.css                  # CSS entry point
│   ├── base.css                    # Original shared styles and theme variables
│   ├── components.css              # Shared brand and UI components
│   ├── responsive.css              # Tablet and mobile refinements
│   └── pages/
│       ├── auth.css
│       ├── account.css
│       └── cart.css
└── js/
    ├── auth.js                     # Login and registration page behavior
    ├── app.js                      # Main shop and page behavior
    ├── data/
    │   └── products.js             # Original product catalog
    └── modules/
        ├── auth-core.js            # Password validation and account logic
        └── storage.js              # LocalStorage helpers and migrations
```

## Brand Assets and Photo Credit

- The MM logo is the supplied artwork with its transparent background preserved and excess transparent canvas cropped.
- The login-page fashion photograph is by **Nataliya Vaitkevich**, sourced from [Pexels — Woman Wearing a Trench Coat](https://www.pexels.com/photo/woman-wearing-a-trench-coat-4456710/) under the Pexels free photo license. The image is loaded from Pexels in the authentication page, so an internet connection is required for that decorative photo; the panel keeps a warm fallback background if it cannot load.

## How to Run

1. Download or clone the project folder.
2. Open the project in Visual Studio Code.
3. Install or enable the **Live Server** extension.
4. Right-click `app.html` and choose **Open with Live Server**.
5. Register an account and then use the main Mode Match pages.

Use a local web server such as Live Server or `localhost`. The project uses JavaScript modules and the Web Crypto API for password hashing; opening the pages directly as `file://` may prevent those browser features from working.

## LocalStorage Data

Mode Match saves data in the current browser only. The main keys are:

- `mm_users_v1` — registered accounts and salted password hashes.
- `mm_session_v1` — current signed-in account and session expiry.
- `mm_profile_<userId>` — personal information and compressed profile picture.
- `mm_addresses_<userId>` — delivery address book.
- `mm_cart_<userId>` — account-specific cart.
- `mm_orders_<userId>` — order history and delivery snapshots.
- `mm_wishlist_<userId>` — account-specific favorite products.
- `mm_settings_<userId>` — appearance and shopping preferences.
- `mm_inventory_v1` — shared product inventory.

A one-time migration copies the previous single-user cart, last order, and theme into the first registered account when those older values are present. The old values are retained as a recovery copy.

## Educational Limitations

- Accounts and saved information are available only in the browser where they were created. They do not synchronize between devices.
- LocalStorage can be cleared by the user or browser. Export a JSON backup before clearing browser data.
- Password hashing is included as a learning improvement, but browser-only authentication is not equivalent to server-side account security.
- Email verification, password reset by email, payment processing, and actual delivery are not implemented.
- Order status tracking is simulated within the project.
- Uploaded profile pictures are compressed before being saved; browser storage has a limited capacity.

## Team

- Aiza Mae L. Datu
- Marnie O. Libago

## Live Link

- Add the published website URL here.
