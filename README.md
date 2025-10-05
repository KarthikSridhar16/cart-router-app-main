# Cart Router App (React + Vite)

React app using Fake Store API with cart-in-modal UX and React Router. Minimal Tailwind via @tailwindcss/vite, mostly custom CSS.

## Features
- Fetch products from https://fakestoreapi.com/
- Product cards: image, title, INR price, Add to Cart
- Duplicate guard (alert on repeat adds)
- Navbar with live cart count
- Modal shows cart items, remove buttons, total
- Route-aware modal: visiting **/cart** opens the modal
- Responsive grid with Tailwind utilities + custom CSS fallback

## Tech
- React + Vite
- React Router
- Tailwind (plugin-only) + custom CSS

## Run
```bash
npm install
npm run dev
