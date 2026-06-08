# REEZA VASTRA 🌺

This project was developed by me (Micro-project) for my college Academic program.

A minimalist ethnic wear storefront built with React and Vite. The platform features an elegant, editorial-style design tailored for high-quality Indian ethnic wear — from premium kurtis to luxury home accents. It utilizes a custom styling architecture with purely vanilla CSS and implements a highly streamlined, backend-free order flow that automatically builds a cart and redirects customers to Instagram DMs for purchasing. 

## 💻 Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Vanilla CSS (Custom Design System)
- **Routing:** React Router v6
- **State Management:** React Context API
- **Order Flow:** Instagram DM API Integration

## ✨ Details

- **Vite & React 18** — The modern frontend build tool and UI library powering the application. Vite provides incredibly fast hot-module replacement (HMR) during development and highly optimized static bundles for production.
- **Vanilla CSS** — A custom utility and token-based CSS architecture `index.css`. It powers the entire minimalist aesthetic, fluid responsive layouts using CSS Grid/Flexbox, and smooth micro-animations without relying on heavy external styling libraries.
- **React Router** — Handles all client-side navigation smoothly without page reloads, ensuring a snappy browsing experience between the home page, category grids, and product detail pages.
- **React Context API** — A lightweight, built-in state manager. It powers the Shopping Cart logic behind the scenes, tracking items, dynamically calculating totals in Indian Rupees (₹), and handling quantity adjustments.
- **Instagram DM Flow** — A specialized checkout approach designed for boutique social-commerce. Instead of a traditional payment gateway, the application dynamically compiles the user's cart into a pre-formatted message and seamlessly redirects them to Instagram DMs to complete their order.

## ✨ Features

- Minimalist, high-end ethnic wear design aesthetic
- Fully responsive architecture (Mobile, Tablet, Desktop)
- Dynamic cart drawer with real-time updates and size selection
- High-quality editorial product display and categorized collections
- Robust image error-handling for bulletproof production deployment
- Social-commerce checkout via Instagram Direct Messages
- Zero backend required (Fully static and highly scalable)

## 🛠️ Getting Started

Install dependencies:
```bash
npm install
```

Run the development server:
```bash
npm run dev
```

Open `http://localhost:5173` to view the storefront in your browser.

## ✨ Deployment

This project is fully Vercel-ready. The build process is optimized to serve static files instantly via global CDNs.

[**Live Demo (Vercel)**](https://reezavastra.vercel.app/)  
*(Update this link after deploying to Vercel)*

---
This project is for demonstration and academic purposes. © 2026 REEZA VASTRA.
