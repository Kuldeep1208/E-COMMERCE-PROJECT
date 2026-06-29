import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">🛒 Lumina Tech</span>
          <p>Premium products for every lifestyle.</p>
        </div>
        <div className="footer-links">
          <Link to="/Home">Home</Link>
          <Link to="/Shop">Shop</Link>
          <Link to="/Categories">Categories</Link>
          <Link to="/Cart">Cart</Link>
        </div>
        <p className="footer-copy">© 2026 Lumina Tech. Built as a Portfolio Project.</p>
      </div>
    </footer>
  );
}
