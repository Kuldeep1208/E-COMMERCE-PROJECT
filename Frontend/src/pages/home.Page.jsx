import { Link } from "react-router-dom";
import "./home.css";
import { products } from "../data/products.js";
import { useCart } from "../context/CartContext.jsx";

function StarRating({ rating }) {
  return (
    <div className="star-rating">
      {[1,2,3,4,5].map((s) => (
        <span key={s} className={s <= Math.round(rating) ? "star filled" : "star"}>★</span>
      ))}
      <span className="rating-value">({rating})</span>
    </div>
  );
}

export default function Home() {
  const { addToCart } = useCart();
  const featured = products.slice(0, 8);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">New Arrivals 2026</span>
          <h1>Next-Gen Products <br/>Are Here</h1>
          <p>
            Upgrade your lifestyle with our premium selection of electronics, fashion, fitness gear, and home decor.
          </p>
          <div className="hero-cta">
            <Link to="/Shop" className="home-btn">Shop Now</Link>
            <Link to="/Categories" className="home-btn home-btn-outline">Browse Categories</Link>
          </div>
        </div>
      </section>

      <section className="categories-bar">
        <Link to="/Shop?cat=Electronics" className="cat-pill">⚡ Electronics</Link>
        <Link to="/Shop?cat=Clothing" className="cat-pill">👕 Clothing</Link>
        <Link to="/Shop?cat=Home Decor" className="cat-pill">🏠 Home Decor</Link>
        <Link to="/Shop?cat=Fitness" className="cat-pill">💪 Fitness</Link>
      </section>

      <main className="products-section" id="shop">
        <h2 className="section-title">Featured Products</h2>

        <div className="home-product-grid">
          {featured.map((product) => (
            <article className="home-product-card" key={product.id}>
              <div className="home-product-image-wrap">
                <img
                  src={product.image}
                  alt={product.title}
                  className="home-product-image"
                  onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80"; }}
                />
                <span className="product-category-badge">{product.category}</span>
              </div>
              <div className="home-product-info">
                <h3 className="product-title">{product.title}</h3>
                <p className="product-desc">{product.description}</p>
                <StarRating rating={product.rating} />
                <div className="product-footer">
                  <span className="product-price">${product.price.toFixed(2)}</span>
                  <button className="home-btn" onClick={() => addToCart(product)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="view-all-wrap">
          <Link to="/Shop" className="home-btn view-all-btn">View All Products →</Link>
        </div>
      </main>

      <section className="trust-section">
        <div className="trust-grid">
          <div className="trust-item">
            <span className="trust-icon">🚚</span>
            <h4>Free Shipping</h4>
            <p>On all orders over $50</p>
          </div>
          <div className="trust-item">
            <span className="trust-icon">🔄</span>
            <h4>Easy Returns</h4>
            <p>30-day hassle-free policy</p>
          </div>
          <div className="trust-item">
            <span className="trust-icon">🔒</span>
            <h4>Secure Checkout</h4>
            <p>SSL encrypted payments</p>
          </div>
          <div className="trust-item">
            <span className="trust-icon">💬</span>
            <h4>24/7 Support</h4>
            <p>Always here to help</p>
          </div>
        </div>
      </section>
    </>
  );
}
