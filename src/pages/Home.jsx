import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import "./Home.css";

const categoryIcons = {
  electronics: "💻",
  jewelery: "💍",
  "men's clothing": "👔",
  "women's clothing": "👗",
};

function Home(props) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("https://fakestoreapi.com/products?limit=12");
        if (!res.ok) {
          throw new Error("Could not load products");
        }
        const data = await res.json();

        const res2 = await fetch("https://fakestoreapi.com/products/categories");
        if (!res2.ok) {
          throw new Error("Could not load categories");
        }
        const data2 = await res2.json();

        setProducts(data);
        setCategories(data2);
      } catch (err) {
        console.log(err);
        setError(true);
      }
      setLoading(false);
    }

    fetchData();
  }, []);

  let content;
  if (loading) {
    content = <p className="msg">Loading...</p>;
  } else if (error) {
    content = <p className="msg error-text">Something went wrong</p>;
  } else {
    content = (
      <>
        <h2 className="section-title">Shop by Category</h2>
        <div className="cat-grid">
          {categories.map((cat) => (
            <Link to={"/category/" + cat} key={cat} className="cat-card">
              <span className="cat-icon">{categoryIcons[cat]}</span>
              <span className="cat-name">{cat}</span>
              <span className="cat-shop">SHOP NOW</span>
            </Link>
          ))}
        </div>

        <h2 className="section-title">Trending Now</h2>
        <div className="grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={props.onAddToCart} />
          ))}
        </div>
      </>
    );
  }

  return (
    <div className="home">
      <div className="banner">
        <p className="banner-small">END OF SEASON SALE</p>
        <h1>FLAT 50-80% OFF</h1>
        <p>On top picks in fashion, jewellery and electronics</p>
        <Link to="/products" className="btn banner-btn">
          Shop Now
        </Link>
      </div>

      <div className="offer-strip">
        <span>🚚 Free Delivery</span>
        <span>🔄 Easy 14 Day Returns</span>
        <span>✅ 100% Original Products</span>
      </div>

      {content}
    </div>
  );
}

export default Home;
