# Group 13 — Nigerian Restaurant Website

A responsive customer-facing Nigerian restaurant website built with plain HTML, CSS and JavaScript.

## Run locally
1. Extract the project ZIP.
2. Open the folder in Visual Studio Code.
3. Open `index.html` with Live Server, or open it directly in a modern browser.
4. Use the navigation to visit `menu.html` and `cart.html`.

No package installation, build step, API key or backend server is required for this front-end demonstration.

## Pages and features
- `index.html` — restaurant homepage, story, featured dishes and contact form demo.
- `menu.html` — dedicated full menu with 12 Nigerian-inspired dishes, category filters and live search.
- `cart.html` — shopping cart with quantity controls, remove item, clear cart, subtotal and demo checkout form.
- Shared responsive navigation and cart item count across pages.
- Cart data saved in the browser with Local Storage, so it remains when moving between pages or refreshing the same browser.
- Prices displayed in Nigerian naira (₦).
- Locally stored food image assets in the `images/` folder.

## Important limitations
This is a front-end student project. The cart is stored only in the visitor's browser. The checkout form generates a sample order summary on the page; it does not send an order to the restaurant, send SMS/email, calculate delivery, save customer details to a server, or process payment. Do not use it to accept real orders or payment until a secure backend and payment provider have been implemented.

## Images
The `images/` folder contains 12 AI-generated photorealistic Nigerian-food illustrations made for this project. They are not documentary photographs of actual restaurant meals. You can replace them with your own licensed restaurant photographs before launch.

## Safety and dependencies
- Built with HTML, CSS and vanilla JavaScript; no third-party JavaScript libraries.
- No `eval`, `document.write`, hidden downloads, tracking scripts, credential collection, API keys or payment details.
- Google Fonts are loaded from Google when internet access is available; the website layout and local food images are stored in the project.
- Review the hosting provider's own security and deployment settings before publishing. No source code can guarantee that a hosting provider will never display a warning.
