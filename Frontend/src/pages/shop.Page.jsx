import { useState, useMemo } from "react";
import "./shop.css";
import { products, categories } from "../data/products.js";
import { useCart } from "../context/CartContext.jsx";

function StarRating({ rating }) {
  return (
    <div className="star-rating">
      {[1,2,3,4,5].map((s) => (
        <span key={s} className={s <= Math.round(rating) ? "star filled" : "star"}>★</span>
      ))}
    </div>
  );
}

export default function Shop() {
  const { addToCart } = useCart();
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [maxPrice, setMaxPrice] = useState(300);
  const [sortBy, setSortBy] = useState("featured");
  const [search, setSearch] = useState("");
  const [addedId, setAddedId] = useState(null);

  const handleCategoryChange = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleAdd = (product) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const catOk = selectedCategories.length === 0 || selectedCategories.includes(p.category);
      const priceOk = p.price <= maxPrice;
      const searchOk = p.title.toLowerCase().includes(search.toLowerCase()) ||
                       p.description.toLowerCase().includes(search.toLowerCase());
      return catOk && priceOk && searchOk;
    });

    switch (sortBy) {
      case "price-asc": return [...list].sort((a, b) => a.price - b.price);
      case "price-desc": return [...list].sort((a, b) => b.price - a.price);
      case "rating": return [...list].sort((a, b) => b.rating - a.rating);
      default: return list;
    }
  }, [selectedCategories, maxPrice, sortBy, search]);

  return (
    <main className="shop-container">
      <aside className="sidebar">
        <div className="sidebar-inner">
          <div className="filter-section">
            <h3>Search</h3>
            <input
              type="text"
              className="search-input"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-section">
            <h3>Category</h3>
            {categories.map((cat) => (
              <div className="checkbox-group" key={cat}>
                <input
                  type="checkbox"
                  id={`cat-${cat}`}
                  checked={selectedCategories.includes(cat)}
                  onChange={() => handleCategoryChange(cat)}
                />
                <label htmlFor={`cat-${cat}`}>{cat}</label>
              </div>
            ))}
          </div>

          <div className="filter-section">
            <h3>Max Price: <span className="price-val">${maxPrice}</span></h3>
            <input
              type="range"
              min="10"
              max="300"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="price-slider"
            />
            <div className="price-range">
              <span>$10</span>
              <span>$300</span>
            </div>
          </div>

          {(selectedCategories.length > 0 || search) && (
            <button
              className="clear-btn"
              onClick={() => { setSelectedCategories([]); setSearch(""); setMaxPrice(300); }}
            >
              Clear Filters
            </button>
          )}
        </div>
      </aside>

      <section className="product-area">
        <div className="shop-header">
          <h2>All Products <span className="result-count">({filtered.length})</span></h2>
          <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="no-results">
            <span>🔍</span>
            <p>No products found. Try adjusting your filters.</p>
          </div>
        ) : (
          <div className="shop-product-grid">
            {filtered.map((product) => (
              <article className="shop-product-card" key={product.id}>
                <div className="shop-product-image-wrap">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="shop-product-image"
                    onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80"; }}
                  />
                  <span className="shop-category-badge">{product.category}</span>
                </div>
                <div className="shop-product-info">
                  <h3 className="product-title">{product.title}</h3>
                  <p className="product-desc-shop">{product.description}</p>
                  <StarRating rating={product.rating} />
                  <div className="shop-product-footer">
                    <span className="product-price">${product.price.toFixed(2)}</span>
                    <button
                      className={`shop-btn ${addedId === product.id ? "added" : ""}`}
                      onClick={() => handleAdd(product)}
                    >
                      {addedId === product.id ? "✓ Added!" : "Add to Cart"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
