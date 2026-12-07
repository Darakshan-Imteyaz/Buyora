import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { getExtraProducts } from "../extraProducts";
import "./Products.css";

function Products(props) {
  const { categoryName } = useParams();

  let firstCategory = "all";
  if (categoryName) {
    firstCategory = categoryName;
  }

  const [productsList, setProductsList] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState(firstCategory);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (categoryName) {
      setCategory(categoryName);
    } else {
      setCategory("all");
    }
  }, [categoryName]);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch("https://fakestoreapi.com/products/categories");
        const data = await res.json();
        setCategories(data);
      } catch (err) {
        console.log(err);
      }
    }

    fetchCategories();
  }, []);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      setError(false);

      let url = "https://fakestoreapi.com/products";
      if (category !== "all") {
        url = "https://fakestoreapi.com/products/category/" + encodeURIComponent(category);
      }

      try {
        const res = await fetch(url);
        if (!res.ok) {
          throw new Error("Could not load products");
        }
        const data = await res.json();

        let extra = await getExtraProducts();
        if (category !== "all") {
          extra = extra.filter((product) => product.category === category);
        }

        setProductsList([...data, ...extra]);
      } catch (err) {
        console.log(err);
        setError(true);
      }
      setLoading(false);
    }

    fetchProducts();
  }, [category]);

  const filtered = productsList.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  const list = [...filtered];
  if (sortBy === "low-high") {
    list.sort((a, b) => a.price - b.price);
  } else if (sortBy === "high-low") {
    list.sort((a, b) => b.price - a.price);
  }

  let content;
  if (loading) {
    content = <p className="msg">Loading...</p>;
  } else if (error) {
    content = <p className="msg error-text">Something went wrong</p>;
  } else if (list.length === 0) {
    content = <p className="msg">No products found</p>;
  } else {
    content = (
      <div className="grid">
        {list.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={props.onAddToCart} />
        ))}
      </div>
    );
  }

  let title = "All Products";
  if (category !== "all") {
    title = category;
  }

  return (
    <div className="products">
      <div className="products-top">
        <h1 className="heading products-title">
          {title} <span className="count">- {list.length} items</span>
        </h1>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-box"
        >
          <option value="default">Sort by: Recommended</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </div>

      <div className="products-layout">
        <aside className="sidebar">
          <h3>FILTERS</h3>

          <input
            type="text"
            placeholder="Search for products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-box"
          />

          <h4>CATEGORIES</h4>
          <label className="radio-row">
            <input
              type="radio"
              name="category"
              checked={category === "all"}
              onChange={() => setCategory("all")}
            />
            All
          </label>
          {categories.map((cat) => (
            <label className="radio-row" key={cat}>
              <input
                type="radio"
                name="category"
                checked={category === cat}
                onChange={() => setCategory(cat)}
              />
              {cat}
            </label>
          ))}
        </aside>

        <div>{content}</div>
      </div>
    </div>
  );
}

export default Products;
