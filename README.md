# Catnip

A simple webshop selling cats, built with React. The app fetches cat breeds from [The Cat API](https://thecatapi.com/) and lets the user browse them, view details, and add cats to the cart.

## Tech stack

- **React 19** with JSX, built on **Vite**
- **react-router-dom** for client-side routing
- **react-bootstrap** + **bootstrap** for the checkout modal and form controls
- **Context API** for cart state (shared across the whole app)

## Features

- **Home** — landing page introducing the shop.
- **Cats** — paginated list (10 per page) of breeds fetched from `https://api.thecatapi.com/v1/breeds`, each card showing name, origin and image, with a search field that filters live and resets pagination.
- **Cat detail** — `/cats/:id` route showing breed name, origin, description and image.
- **About** — owner / contact information.
- **Cart** — lists added cats with a Remove button per item and a "Place order" button that opens a modal with name / email / delivery-address fields; submitting shows an order-confirmation alert and clears the cart.
- **Cart badge** — the navbar shows a live count of items in the cart, kept in sync via Context.
- **Responsive layout** — adapts from desktop down to tablet and mobile (hamburger menu, single-column grid on small screens).
- **Loading skeletons** on the Cats list and Cat detail pages while the API is being fetched.

## Project structure

```
src/
├── components/   Reusable UI (Navbar, Footer, CatCard, Pagination, CheckoutModal, skeletons, etc.)
├── context/      CartContext + CartProvider + useCart hook
├── hooks/        useCats hook (fetches the breed list)
├── pages/        Home, Cats, CatDetail, About, Cart
└── styles/       Global + per-page CSS
```

## Getting started

Requires Node.js 18+ and npm.

```bash
npm install
npm run dev
```

The dev server runs on http://localhost:5173 by default.