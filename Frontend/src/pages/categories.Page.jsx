import { Link } from "react-router-dom";
import "./categories.css";
import { products } from "../data/products.js";

const categoryMeta = {
  Electronics: {
    icon: "⚡",
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80",
    desc: "Cutting-edge gadgets, audio gear, peripherals and smart devices for every tech lover.",
  },
  Clothing: {
    icon: "👕",
    image: "https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=600&q=80",
    desc: "Everyday essentials, activewear, outerwear and accessories to complete your wardrobe.",
  },
  "Home Decor": {
    icon: "🏠",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
    desc: "Beautiful decor, cozy textiles and statement pieces to elevate every room in your home.",
  },
  Fitness: {
    icon: "💪",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    desc: "Equipment, wearables and accessories to power your workout routine at home or at the gym.",
  },
};

export default function Categories() {
  const categoryCounts = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <main className="categories-page">
      <section className="page-header">
        <h1>Shop by Category</h1>
        <p>Explore our curated collections to find exactly what you need.</p>
      </section>

      <section className="categories-section">
        <div className="category-grid">
          {Object.entries(categoryMeta).map(([name, meta]) => (
            <Link to={`/Shop`} key={name} className="category-card">
              <div className="category-image-wrap">
                <img src={meta.image} alt={name} className="category-image"
                  onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80"; }}
                />
                <div className="category-overlay" />
              </div>
              <div className="category-info">
                <div className="category-icon">{meta.icon}</div>
                <h2 className="category-title">{name}</h2>
                <p className="category-desc">{meta.desc}</p>
                <span className="category-count">{categoryCounts[name] || 0} products</span>
                <span className="browse-link">Browse {name} →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
