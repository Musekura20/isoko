# Isoko – Redux-Powered Shopping Cart

Isoko is an online marketplace application that allows users to browse grocery products, add products to a shopping cart, manage quantities, remove items, and apply discount coupons.

The project demonstrates how to manage server state using TanStack Query and application state using Redux Toolkit.

## Features

- **Product browsing:** Fetch and display grocery products from the DummyJSON API.
- **Shopping cart:** Add products, increase or decrease quantities, remove individual products, and clear the cart.
- **Cart persistence:** Save cart items in localStorage so they remain available after refreshing the page.
- **Coupon system:** Apply discount codes and calculate discounted totals.
- **Cart summary:** Display the subtotal, discount, and final total.
- **Cart drawer:** Open and close the shopping cart without leaving the marketplace page.
- **Accessibility:** Support keyboard navigation, Escape-to-close, focus trapping, focus restoration, and screen-reader announcements.
- **Redux DevTools:** Inspect Redux actions and state changes.

## Technologies Used

- React: Building the user interface.
- Vite: Development server and build tool.
- Tailwind CSS: Styling and responsive layouts.
- Redux Toolkit: Managing cart and UI state.
- React Redux: Connecting Redux to React components.
- TanStack Query: Managing server data and product fetching.
- Axios: Making HTTP requests.
- Lucide React: Interface icons.
- DummyJSON API: Providing grocery product data.

## State Management

The application uses two different state management solutions because they serve different purposes.

### TanStack Query – Server State

TanStack Query manages product data fetched from the DummyJSON API.

It handles:
- Fetching products.
- Loading and error states.
- Caching product data.
- Controlling when cached data becomes stale.

### Redux Toolkit – Application State

Redux Toolkit manages the application's cart and UI state.

It handles:
- Products added to the cart.
- Product quantities.
- Removing products and clearing the cart.
- Coupon information and validation errors.
- Opening and closing the cart drawer.

Cart items are also saved in localStorage to preserve them after a page refresh.

**Why use both?**

Product information comes from an external API, so TanStack Query is suitable for managing that server state. The shopping cart is controlled by user interactions within the application, so Redux Toolkit is suitable for managing that client-side state.

This separation keeps the application organized and makes state management easier to maintain.

## Coupon Codes

The application includes two test coupon codes:

| Coupon Code | Discount |
|---|---:|
| `ISOKO10` | 10% |
| `FRESH15` | 15% |

Enter either code in the shopping cart to apply its discount.

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/Musekura20/isoko.git
```

### 2. Open the project folder

```bash
cd isoko
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## Production Build

To create a production-ready build, run:

```bash
npm run build
```

To preview the production build locally, run:

```bash
npm run preview
```

## Redux DevTools Evidence

The project includes `devtools-session.json`, which contains an exported Redux DevTools session.

It provides evidence of Redux actions and state changes during application interactions.

## Current Project Scope

The shopping cart supports product management, quantity updates, coupon discounts, cart persistence, and total calculations.

The checkout button is currently a placeholder. Payment processing and order placement are not implemented in this project.


## Repository

[Isoko GitHub Repository](https://github.com/Musekura20/isoko)
