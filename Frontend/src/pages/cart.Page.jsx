import { Link } from "react-router-dom";
import "./cart.css";
import { useCart } from "../context/CartContext.jsx";

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  const shipping = cartTotal >= 50 || cartTotal === 0 ? 0 : 9.99;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <main className="cart-container">
        <div className="cart-empty">
          <span>🛒</span>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/Shop" className="cart-checkout-btn">Start Shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-container">
      <section className="cart-items-section">
        <div className="cart-head">
          <h1 className="cart-header">Your Cart ({cartItems.length} item{cartItems.length !== 1 ? "s" : ""})</h1>
          <button className="clear-cart-btn" onClick={clearCart}>Clear Cart</button>
        </div>

        {cartItems.map((item) => (
          <article className="cart-item" key={item.id}>
            <img
              src={item.image}
              alt={item.title}
              className="item-image"
              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=60"; }}
            />
            <div className="item-details">
              <h2 className="item-title">{item.title}</h2>
              <p className="item-category">{item.category}</p>
              <div className="item-actions">
                <div className="quantity-control">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                  <span className="qty-display">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <button className="cart-remove-btn" onClick={() => removeFromCart(item.id)}>
                  🗑 Remove
                </button>
              </div>
            </div>
            <div className="item-price">
              <span className="item-unit-price">${item.price.toFixed(2)} each</span>
              <span className="item-total-price">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          </article>
        ))}
      </section>

      <section className="cart-summary-section">
        <div className="summary-card">
          <h2 className="summary-title">Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal ({cartItems.reduce((s, i) => s + i.quantity, 0)} items)</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? <span className="free-shipping">FREE</span> : `$${shipping.toFixed(2)}`}</span>
          </div>
          {shipping > 0 && (
            <p className="free-threshold">Add ${(50 - cartTotal).toFixed(2)} more for free shipping!</p>
          )}
          <div className="summary-row">
            <span>Tax (8%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button className="cart-checkout-btn">Proceed to Checkout</button>
          <Link to="/Shop" className="continue-shopping">← Continue Shopping</Link>
        </div>
      </section>
    </main>
  );
}
