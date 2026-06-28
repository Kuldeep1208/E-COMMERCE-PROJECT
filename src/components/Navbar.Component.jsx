import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { cartCount } = useCart();

  return (
    <header>
      <div className="nav-container">
        <Link to="/Home" className="logo">
          🛒 Lumina Tech
        </Link>
        <nav className="nav-links">
          <NavLink to="/Home" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>
          <NavLink to="/Shop" className={({ isActive }) => isActive ? "active" : ""}>Shop</NavLink>
          <NavLink to="/Categories" className={({ isActive }) => isActive ? "active" : ""}>Categories</NavLink>
          <NavLink to="/Cart" className={({ isActive }) => `cart-link ${isActive ? "active" : ""}`}>
            Cart {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
