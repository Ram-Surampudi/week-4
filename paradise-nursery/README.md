# 🌿 Paradise Nursery

**Paradise Nursery** is a dynamic e-commerce web application built with React and Redux Toolkit that lets plant lovers browse, discover, and purchase beautiful houseplants online.

## Project Overview

Paradise Nursery is a full-featured online plant shop where users can:
- Browse a curated collection of houseplants organized by category
- View plant details including name, description, and price
- Add plants to a shopping cart with a single click
- Manage cart items — increase, decrease, or remove quantities
- See real-time cart totals and item counts

## Tech Stack

- **React** – Component-based UI
- **Redux Toolkit** – Global state management for the shopping cart
- **React Router** – Client-side navigation
- **Vite** – Fast dev server and build tool
- **CSS3** – Custom styling with animations

## Features

- 🌱 18+ unique houseplants across 3 categories (Tropical, Succulents & Cacti, Air-Purifying)
- 🛒 Live cart icon badge showing item count
- ➕ Add to Cart with auto-disable after adding
- 🔢 Quantity controls (increase / decrease / delete) in cart
- 💰 Per-item and total cost display
- 🧭 Persistent navbar across all pages
- 🌅 Beautiful landing page with background image

## Project Structure

```
paradise-nursery/
├── public/
├── src/
│   ├── store/
│   │   ├── store.js
│   │   └── CartSlice.jsx
│   ├── AboutUs.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── ProductList.jsx
│   ├── CartItem.jsx
│   └── main.jsx
├── README.md
└── package.json
```

## Getting Started

```bash
npm install
npm run dev
```

## Author

Built as the Final Project for the IBM Full Stack Developer Certificate — e-commerce module.
