# Fashion Store

A modern, stylish e-commerce storefront built with Next.js 15, TypeScript, and Tailwind CSS. This project serves as a demonstration of building a fast, server-rendered, and fully-typed web application using modern frontend technologies.

## Features

- **Modern Tech Stack**: Built with Next.js 15 (App Router), TypeScript, and Tailwind CSS v4.
- **Dynamic Theming**: Light and dark mode support using daisyUI and a custom `ThemeContext`.
- **Product Catalog**: Browse products by category, view featured items, and see product details.
- **Shopping Cart**: Add items to the cart with client-side state management via `useContext` and `useReducer`.
- **Responsive Design**: Fully responsive layout for mobile, tablet, and desktop screens.
- **Static Data**: Product information is sourced from a local JSON file, simulating a database.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + daisyUI
- **State Management**: React Context API (`useContext`, `useReducer`)
- **Linting**: ESLint

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have Node.js (version 18.x or later) and npm installed on your machine.

- Node.js
- npm

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/Rakibislam22/fashion-store.git
    cd fashion-store
    ```

2.  **Install dependencies:**

    Use npm to install the project dependencies listed in `package.json`.

    ```bash
    npm install
    ```

### Running the Development Server

Once the dependencies are installed, you can start the local development server.

```bash
npm run dev
```

Open http://localhost:3000 with your browser to see the result. The application will automatically reload if you change any of the source files.

## Available Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Creates a production-ready build of the application.
- `npm run start`: Starts the production server (requires a build to be created first).
- `npm run lint`: Runs ESLint to check for code quality and style issues.
