# Acceptance Criteria — Mode Match

These criteria describe the expected behavior of the educational front-end application. Account data is stored in the browser's LocalStorage.

## 1. Registration and Login

**US1: As a visitor, I want to create an account and log in so that I can use a personal shopping account.**

- **AC1.1:** Given I open `app.html`, when the page loads, then I can choose Login or Create Account.
- **AC1.2:** Given I submit registration, when a required field is blank, then the account is not created and an error is displayed.
- **AC1.3:** Given I create an account, when the username or email is already registered, then registration is rejected.
- **AC1.4:** Given I create an account, when the password has fewer than 8 characters, then registration is rejected.
- **AC1.5:** Given I create an account, when the password does not contain at least one uppercase letter, one lowercase letter, and one number, then registration is rejected.
- **AC1.6:** Given I create an account, when the password contains a special character or whitespace, then registration is rejected.
- **AC1.7:** Given I create an account, when all fields and password rules are valid, then the account is saved in LocalStorage and I am signed in.
- **AC1.8:** Given I have an account, when I enter the correct username or email and password, then I can open the main application.
- **AC1.9:** Given I enter an unknown username/email or an incorrect password, when I try to log in, then an error is displayed and the session is not created.
- **AC1.10:** Given I am signed in, when I log out, then the session is cleared but the account data remains saved.

## 2. Customer Profile and Delivery Address Book

**US2: As a customer, I want to manage personal details and delivery addresses so that orders can be delivered to the correct location.**

- **AC2.1:** Given I open My Profile, when the page loads, then I see my saved name, username, email, phone number, and profile picture.
- **AC2.2:** Given I select a profile picture, when it is a supported image, then a compressed copy is saved and displayed in the profile and header.
- **AC2.3:** Given I update valid personal details, when I save the profile, then the changes remain after refreshing the page.
- **AC2.4:** Given I update my username or email, when another account already uses the value, then the update is rejected.
- **AC2.5:** Given I add a delivery address, when required address fields are complete, then the address is saved in my address book.
- **AC2.6:** Given I have more than one address, when I set one as default, then it becomes the default delivery address.
- **AC2.7:** Given I edit or delete an address, when I save the change, then the address book and checkout address choices are updated.

## 3. Cart and Checkout

**US3: As a customer, I want to review my cart and delivery details before placing an order.**

- **AC3.1:** Given I add a product to my cart, when I open Cart, then I see its image, name, color, size, quantity, and subtotal.
- **AC3.2:** Given I change a cart quantity, when the quantity is valid and stock is available, then the cart totals are recalculated.
- **AC3.3:** Given I remove a cart item, when the cart updates, then the removed product is no longer included in the subtotal.
- **AC3.4:** Given I switch to another navigation page and return to Cart, when I had selected the Checkout tab, then the selected tab remains active during that visit.
- **AC3.5:** Given my profile has no valid mobile number, when I open Checkout or place an order, then I am prompted to update my profile and cannot place the order.
- **AC3.6:** Given I have no saved delivery address, when I open Checkout or place an order, then I am prompted to add an address and cannot place the order.
- **AC3.7:** Given I have a valid phone number and saved address, when I open Checkout, then the selected delivery details and order summary are displayed.
- **AC3.8:** Given I have more than one saved address, when I select another address at Checkout, then that address is used for the new order.
- **AC3.9:** Given the cart contains an item quantity greater than available stock, when I attempt to place an order, then the order is blocked and stock is unchanged.
- **AC3.10:** Given the cart, delivery information, and inventory are valid, when I place an order, then one order record is saved, inventory is reduced once, and the cart is cleared.
- **AC3.11:** Given an order is saved, when I later edit my profile or address book, then the existing order retains the delivery details captured at purchase time.

## 4. Wishlist

**US4: As a customer, I want to save favorite products so that I can find them later.**

- **AC4.1:** Given I browse a product, when I select its heart control, then it is added to my wishlist.
- **AC4.2:** Given a product is already saved, when I select its heart control again, then it is removed from the wishlist.
- **AC4.3:** Given I open Wishlist, when products are saved, then I can view, open, and add available products to the cart.
- **AC4.4:** Given I log in to a different account, when I open Wishlist, then I see that account's saved products only.

## 5. My Orders and Demo Order Tracking

**US5: As a customer, I want to view previous orders and their progress so that I can review my purchases.**

- **AC5.1:** Given I complete a valid checkout, when I open My Orders, then the order appears with its number, date, items, total, phone number, and delivery address.
- **AC5.2:** Given an order is created, when it is first saved, then its status is Pending.
- **AC5.3:** Given an order is not yet Delivered, when I select its demo status action, then its status advances to the next step: Processing, Shipped, or Delivered.
- **AC5.4:** Given I refresh the page or log out and back in, when I open My Orders, then the saved order history remains available to that account.

## 6. Settings and Account Management

**US6: As a customer, I want to manage account security and preferences so that the app matches my needs.**

- **AC6.1:** Given I choose Light or Dark theme, when I navigate or refresh, then the selected theme remains saved for my account.
- **AC6.2:** Given I toggle compact product cards or shopping updates, when I change the setting, then the preference is saved locally.
- **AC6.3:** Given I enter the correct current password and a valid new password, when I update it, then future logins require the new password.
- **AC6.4:** Given I enter an invalid new password, when I submit the password form, then it is rejected using the same registration password rules.
- **AC6.5:** Given I export account data, when I select Export JSON, then a backup file containing my profile, addresses, wishlist, orders, and preferences is downloaded.
- **AC6.6:** Given I request account deletion, when I confirm the action, then my account-scoped information is removed from LocalStorage and I return to Login.

## 7. Existing Fashion Features

**US7: As a shopper, I want to discover and style products so that I can create coordinated outfits.**

- **AC7.1:** Given I open Lookbook, when I choose Outfit Ideas, then the existing outfit inspiration cards are displayed.
- **AC7.2:** Given I choose Shop, when I search or filter by collection, category, or style, then matching products are displayed.
- **AC7.3:** Given I open Product Details, when the product has variations, then I can select its available colors and sizes and view the Size Guide.
- **AC7.4:** Given I open Outfit Builder, when I select pieces from categories, then the selected outfit and total remain visible and update.
- **AC7.5:** Given I complete a successful order, when product views are refreshed, then their available stock reflects the shared inventory change.

## 8. Branding, Responsiveness, and Documentation

- **AC8.1:** Given I open Login, Register, or the main application, when the brand mark is displayed, then the provided MM logo image is used instead of a text wordmark.
- **AC8.2:** Given I use desktop, tablet, or mobile widths, when I open the account, cart, or shopping pages, then content remains usable without horizontal overflow.
- **AC8.3:** Given I open the project documentation, when I review setup and feature descriptions, then they describe the current LocalStorage-only implementation and its limitations.

## 9. LocalStorage Educational Limitations

- **AC9.1:** Given I create or update account information, when data is saved, then it remains in the current browser's LocalStorage and is not sent to a server.
- **AC9.2:** Given I use another browser or device, when I log in, then account data is not synchronized between devices.
- **AC9.3:** Given I clear browser storage, when I reopen the website, then previously stored local account data may no longer be available.
- **AC9.4:** Given I complete checkout, when an order is confirmed, then payment and delivery are simulated and no real transaction occurs.
