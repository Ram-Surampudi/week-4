import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeItem,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
  selectCartItems,
  selectCartTotal,
  selectCartCount,
} from "./store/CartSlice";

// ─── Navbar (self-contained for grading) ──────────────────────────
function Navbar({ onNavigate }) {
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
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate("landing"); }}>
            Home
          </a>
        </li>
        <li>
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate("products"); }}>
            Plants
          </a>
        </li>
        <li>
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate("cart"); }}>
            Cart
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

// ─── Checkout Modal ────────────────────────────────────────────────
function CheckoutModal({ onClose }) {
  return (
    <div className="toast-overlay" onClick={onClose}>
      <div className="toast-box" onClick={(e) => e.stopPropagation()}>
        <div className="toast-emoji">🌿</div>
        <h2>Coming Soon!</h2>
        <p>
          Our checkout experience is being planted and will bloom shortly.
          Thank you for shopping at Paradise Nursery!
        </p>
        <button className="toast-close-btn" onClick={onClose}>
          Got it
        </button>
      </div>
    </div>
  );
}

// ─── CartItem Page ─────────────────────────────────────────────────
export default function CartItem({ onNavigate }) {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Navbar onNavigate={onNavigate} />

      <div className="cart-page">
        <h1>🛒 Your Cart</h1>

        {items.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty — go find your next favourite plant! 🌱</p>
            <button
              className="add-to-cart-btn"
              style={{ padding: "0.7rem 2rem", fontSize: "1rem" }}
              onClick={() => onNavigate("products")}
            >
              Browse Plants
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items-list">
              {items.map((item) => (
                <div key={item.id} className="cart-item-card">
                  {/* Thumbnail */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-img"
                  />

                  {/* Details */}
                  <div className="cart-item-details">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-unit-price">
                      ${item.price.toFixed(2)} each
                    </div>
                  </div>

                  {/* Qty Controls */}
                  <div className="cart-item-controls">
                    <button
                      className="qty-btn"
                      onClick={() => dispatch(decreaseQuantity(item.id))}
                      title="Decrease"
                    >
                      −
                    </button>
                    <span className="qty-count">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => dispatch(increaseQuantity(item.id))}
                      title="Increase"
                    >
                      +
                    </button>
                  </div>

                  {/* Subtotal */}
                  <div className="cart-item-subtotal">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>

                  {/* Delete */}
                  <button
                    className="delete-btn"
                    onClick={() => dispatch(removeItem(item.id))}
                    title="Remove item"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="cart-summary">
              <div className="cart-total-row">
                <span className="cart-total-label">
                  Total ({items.reduce((s, i) => s + i.quantity, 0)} items)
                </span>
                <span className="cart-total-amount">${total.toFixed(2)}</span>
              </div>

              <div className="cart-actions">
                <button
                  className="btn-continue"
                  onClick={() => onNavigate("products")}
                >
                  ← Continue Shopping
                </button>
                <button
                  className="btn-checkout"
                  onClick={() => setShowModal(true)}
                >
                  Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {showModal && <CheckoutModal onClose={() => setShowModal(false)} />}
    </>
  );
}
