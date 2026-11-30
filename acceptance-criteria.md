# Acceptance Criteria
<!--
Acceptance criteria tell you when a user story is DONE. Each one must be testable: pass or fail.
Write 2–3 criteria for every user story using this format:

Given [a situation], when [the user does something], then [this should happen].

Tips:
- Number them under their story: AC1.1 and AC1.2 belong to US1.
- Describe what the user SEES, not how the code works.
- Include at least one "what if it goes wrong" case per story (empty input, no results).
- Avoid vague words like "fast," "nice," or "easy." Could a classmate test it and agree it passed?

Example:
## US1: View today's menu
- AC1.1: Given I open the App page, when it loads, then I see each dish with its name, photo and price.
- AC1.2: Given no dishes are added yet, when I open the menu, then I see "No dishes today yet."

AC - Acceptance Criteria
-->

### Feature: Outfit Builder
US1: As a user, I want to mix and match clothes to create personalized outfits.
- AC1.1: Given I open Outfit Builder, when I select clothes, then I see them combined into one outfit.
- AC1.2: Given I have selected clothes, when I remove or swap an item, then only that item changes. If empty, I see "Start creating your outfit.

### Feature: Outfit Gallery & Style Filters
US2: As a user, I want to browse and filter outfits based on my preferences.
- AC2.1: Given I open Fashion Lookbook, when it loads, then I see outfit collections with images and styles.
- AC2.2: Given I select a filter, when results appear, then I see matching outfits or "No outfits found."

### Feature: Product Details with Size Guide
US3: As a user, I want to view product details and check sizes and availability before buying.
- AC3.1: Given I select a product, when I open its details, then I see its name, price, image, description, and size guide.
- AC3.2:  Given I select a size, when it is available, then I can add the product to my cart. If unavailable, I see "Out of Stock.

