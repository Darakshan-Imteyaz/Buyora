import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getExtraProduct } from "../extraProducts";
import { formatPrice } from "../currency";
import "./ProductDetails.css";

function ProductDetails(props) {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      setError(false);
      try {
        if (Number(id) > 1000) {
          const data = await getExtraProduct(Number(id));
          setProduct(data);
        } else {
          const res = await fetch("https://fakestoreapi.com/products/" + id);
          if (!res.ok) {
            throw new Error("Could not load product");
          }
          const data = await res.json();
          setProduct(data);
        }
      } catch (err) {
        console.log(err);
        setError(true);
      }
      setLoading(false);
    }

    fetchProduct();
  }, [id]);

  function plus() {
    setQty(qty + 1);
  }

  function minus() {
    if (qty > 1) {
      setQty(qty - 1);
    }
  }

  function addCart() {
    props.onAddToCart(product, qty);
  }

  function addWishlist() {
    props.onAddToWishlist(product);
  }

  if (loading) {
    return <p className="msg">Loading...</p>;
  }

  if (error || product === null) {
    return <p className="msg error-text">Something went wrong</p>;
  }

  return (
    <div className="details">
      <div className="img-box">
        <img src={product.image} alt={product.title} className="big-img" />
      </div>

      <div className="info">
        <h1 className="product-name">{product.title}</h1>
        <p className="category">{product.category}</p>

        <div className="rating-box">
          {product.rating.rate} <span className="star">★</span> | {product.rating.count} Ratings
        </div>

        <hr className="line" />

        <p className="product-price">{formatPrice(product.price)}</p>
        <p className="tax">inclusive of all taxes</p>

        <div className="qty-box">
          <span className="qty-label">SELECT QUANTITY</span>
          <button className="qty-btn" onClick={minus}>
            -
          </button>
          <span className="qty">{qty}</span>
          <button className="qty-btn" onClick={plus}>
            +
          </button>
        </div>

        <div className="btns">
          <button className="btn big-btn" onClick={addCart}>
            👜 Add to Bag
          </button>
          <button className="btn btn-outline big-btn" onClick={addWishlist}>
            ♡ Wishlist
          </button>
        </div>

        <hr className="line" />

        <h4 className="desc-title">PRODUCT DETAILS</h4>
        <p className="desc">{product.description}</p>
      </div>
    </div>
  );
}

export default ProductDetails;
