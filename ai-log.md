# AI Log
<!--
This file is your record of how you worked with AI (Gemini, ChatGPT, or Claude).
Using AI is allowed. Hiding it is not. This log shows your instructor that YOU
reviewed, understood, and made decisions about your code.

WHEN to add an entry:
- Every time you use AI to plan, write, explain, or debug a part of your app.
- Add the entry right after that step works, BEFORE you commit. Don't write it all at the end.

HOW to write an entry:
- Copy the template below and fill it in. Newest entry at the bottom.
- Write in your own words. Short is fine, but be specific.
- "What I changed or rejected" is the most important part. Even small changes count:
  renaming a class, fixing a bug the AI made, simplifying code, or saying no to a suggestion.
- If you used the AI's code exactly as given, write why it was okay and what you checked.

TEMPLATE (copy from here):

## Entry [#]: [Date]
- **User story:** [US# and short title]
- **What I asked:** [Your prompt, or a short summary of it]
- **What the AI suggested:** [1–2 sentences summarizing the AI's answer]
- **What I changed or rejected, and why:** [Your decisions in your own words]
- **How I tested it:** [Which acceptance criteria you checked, and whether each passed]
- **What I learned:** [One new thing you now understand]

EXAMPLE:

## Entry 3: Nov 20, 2026
- **User story:** US1: View today's menu
- **What I asked:** "Show me how to display my menu array as cards on app.html."
- **What the AI suggested:** A forEach loop that builds the cards with innerHTML.
- **What I changed or rejected, and why:** Renamed `.item-card` to `.menu-card` to match
  my CSS. The AI forgot the empty menu case, so I asked for a hint and added a
  "No dishes today yet" message myself.
- **How I tested it:** AC1.1 passed (cards show name, photo, price). AC1.3 passed
  after my fix (empty message shows).
- **What I learned:** forEach runs the same code once for every item in an array.

Minimum of 5 meaningful AI logs.
-->

## Entry 1: [Date]
- **User story:** US1:View Fashion Lookbook
- **What I asked:** how to create a fashion lookbook that displays different outfit ideas using HTML and CSS SCRIPT.JS OF OUR User story: View Fashion Lookbook
- **What the AI suggested:**Plan for Fashion Lookbook (4 Steps)
HTML container (index.html): Add a heading and an empty container (like a <section> or <div> with a clear id) where JavaScript will render the outfit cards.

JavaScript outfit data & render function (script.js): Store an array of outfit objects (title, style/occasion, pieces, and image info) and write a function that builds and displays each outfit card inside the container.

Responsive card grid (styles.css): Style the lookbook grid and cards so they look clean on phones and wider screens, with accessible alt text on images.

**Test & log:**Plan for Fashion Lookbook (4 Steps)
HTML container (index.html): Add a heading and an empty container (like a <section> or <div> with a clear id) where JavaScript will render the outfit cards.

JavaScript outfit data & render function (script.js): Store an array of outfit objects (title, style/occasion, pieces, and image info) and write a function that builds and displays each outfit card inside the container.

Responsive card grid (styles.css): Style the lookbook grid and cards so they look clean on phones and wider screens, with accessible alt text on images.

Test & log: Open the page on desktop and phone viewports to verify all outfit ideas render properly, commit to GitHub, and record an entry in ai-log.md.

- **What I changed or rejected, and why:** I decided to use a simple and clean layout so users can easily browse different outfit inspirations.
- **How I tested it:** I opened the page using Live Server and checked if the outfit images and descriptions displayed properly.
- **What I learned:** I learned how HTML and CSS can be used together to create an organized fashion lookbook and It will not display the picture unless we attach an image.