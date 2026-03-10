import React, { useState } from "react";
import { Provider } from "react-redux";
import store from "./store/store";
import "./App.css";
import ProductList from "./ProductList";
import CartItem from "./CartItem";
import AboutUs from "./AboutUs";

// ─── Main App Shell ───────────────────────────────────────────────
export default function App() {
  return (
    <Provider store={store}>
      <AppRoutes />
    </Provider>
  );
}

// Simple client-side "router" using state
function AppRoutes() {
  const [page, setPage] = useState("landing"); // "landing" | "products" | "cart" | "about"

  const navigate = (target) => setPage(target);

  return (
    <>
      {page === "landing" && <LandingPage onGetStarted={() => navigate("products")} />}

      {page !== "landing" && (
        <>
          <Navbar onNavigate={navigate} currentPage={page} />
          {page === "products" && <ProductList onNavigate={navigate} />}
          {page === "cart" && <CartItem onNavigate={navigate} />}
          {page === "about" && <AboutUs />}
        </>
      )}
    </>
  );
}

// ─── Landing Page ─────────────────────────────────────────────────
function LandingPage({ onGetStarted }) {
  return (
    <div className="landing-page">
      <div className="landing-overlay" />

      <div className="landing-content">
        <span className="landing-eyebrow">🌿 Online Plant Shop</span>

        <h1 className="landing-title">
          Welcome to <em>Paradise</em> Nursery
        </h1>

        <p className="landing-subtitle">
          Bring the beauty of nature indoors. Browse our carefully curated
          collection of tropical plants, succulents, and air-purifying greens —
          delivered fresh to your door.
        </p>

        <button className="landing-btn" onClick={onGetStarted}>
          Get Started &nbsp;→
        </button>
      </div>

      <div className="landing-scroll">
        <span>↓</span>
        <span>Scroll</span>
      </div>
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────
import { useSelector } from "react-redux";
import { selectCartCount } from "./store/CartSlice";

function Navbar({ onNavigate, currentPage }) {
  const cartCount = useSelector(selectCartCount);

  return (
    <nav className="navbar">
      <button
        className="navbar-brand"
        onClick={() => onNavigate("landing")}
        style={{ background: "none", border: "none", cursor: "pointer" }}
      >
        🌿 Paradise Nursery
      </button>

      <ul className="navbar-links">
        <li>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("landing");
            }}
          >
            Home
          </a>
        </li>
        <li>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("products");
            }}
          >
            Plants
          </a>
        </li>
        <li>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("about");
            }}
          >
            About Us
          </a>
        </li>
      </ul>

      <button className="cart-icon-btn" onClick={() => onNavigate("cart")}>
        🛒
        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
      </button>
    </nav>
  );
}
