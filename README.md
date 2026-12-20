# Fashion Store

A modern, full-stack e-commerce storefront and role-based management platform built with **Next.js 16 (App Router)**, **TypeScript**, **MongoDB**, **Better Auth**, **Tailwind CSS v4**, **DaisyUI v5**, **Framer Motion**, and **Lenis**.

## Features

- **Editorial Storefront**: Curated hero section, value strip, category showcase, featured collection, lookbook split, customer testimonials, and platform overview.
- **Shop & Product Discovery**: Live search, sorting (`Featured`, `Price: Low to High`, `Price: High to Low`, `Top Rated`), category filtering with `?category=` URL support, and detailed product pages.
- **Shopping Cart & Checkout**: Persistent client-side cart (`useContext` + `useReducer` + `localStorage`) integrated with an authenticated shipping checkout flow powered by Next.js Server Actions.
- **Authentication & RBAC (Better Auth + MongoDB)**:
  - Email & password sign-in and registration (`/login`, `/register`).
  - Role-based access control (`customer` and `admin` roles) enforced via Next.js 16 `proxy.ts`, server-side `requireRole()` guards, and Server Action authorization checks.
  - Optional `ADMIN_EMAIL` environment variable to automatically assign the `admin` role on registration.
- **Next.js Server Dashboard (`/dashboard`)**:
  - Sticky sidebar & top navbar with role-aware navigation.
  - **Overview (`/dashboard`)**: Role-specific metrics (customer spending/orders vs. store-wide orders, revenue, and catalog stats).
  - **Orders & Tracking (`/dashboard/orders`)**: Visual 4-step order tracking (`Order Placed` → `Processing` → `Shipped` → `Delivered` or `Cancelled`), customer order cancellation, and admin fulfillment status updates.
  - **Product Management (`/dashboard/products`, Admin-only)**: Full CRUD (add, edit details, toggle stock, delete) synced with MongoDB (auto-seeded from `src/data/products.json` on first run).
  - **User Management (`/dashboard/users`, Admin-only)**: View registered users, promote/demote roles (`customer` / `admin`), and delete accounts.
  - **Profile & Security (`/dashboard/profile`)**: Update display name and change password.
- **Motion, Smooth Scroll & Theming**:
  - Framer Motion scroll-reveal animations and hover micro-interactions (respecting `prefers-reduced-motion`).
  - Lenis inertial smooth scrolling with a top scroll progress bar and Back-to-Top button.
  - Custom `taaga` (light) and `taaga-dark` (dark) DaisyUI themes with zero-flash persistence.

## Tech Stack

- **Framework**: Next.js 16.2 (App Router, Server Components, Server Actions, Proxy)
- **Language**: TypeScript & React 19
- **Database**: MongoDB (`mongodb` Node.js driver)
- **Authentication**: Better Auth (`better-auth`)
- **Styling**: Tailwind CSS v4 + DaisyUI v5
- **Animations & Scroll**: Framer Motion (`framer-motion`) + Lenis (`lenis`)

## Getting Started

### Prerequisites

- Node.js 18.x or later
- A MongoDB connection string (MongoDB Atlas or local MongoDB)

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/Rakibislam22/fashion-store.git
   cd fashion-store
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment variables:**

   Copy `.env.example` to `.env.local` and fill in your values:

   ```env
   MONGODB_URI=your-mongodb-connection-string
   MONGODB_DB=fashion-store

   BETTER_AUTH_SECRET=replace-with-a-32-char-random-secret-key
   BETTER_AUTH_URL=http://localhost:3000
   NEXT_PUBLIC_APP_URL=http://localhost:3000

   # Optional: email that automatically receives the "admin" role on registration
   ADMIN_EMAIL=admin@fashionstore.com
   ```

4. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000` in your browser. Register at `/register` (use `ADMIN_EMAIL` for an admin account, or any other email for a customer account).

## Available Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Creates a production-ready build (`npx next build --webpack` can be used on Windows if Turbopack encounters symlink/junction issues).
- `npm run start`: Starts the production server.
- `npm run lint`: Runs ESLint to check for code quality issues.
