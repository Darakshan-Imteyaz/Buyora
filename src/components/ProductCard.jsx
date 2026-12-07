import { Link } from "react-router-dom";
import { formatPrice } from "../currency";
import "./ProductCard.css";

function ProductCard(props) {
  const product = props.product;

  function addItem() {
    props.onAddToCart(product, 1);
  }

  return (
    <div className="card">
      <Link to={"/product/" + product.id}>
        <div className="card-img-box">
          <img src={product.image} alt={product.title} className="card-img" />
          <span className="card-rating">
            {product.rating.rate} <span className="star">★</span> | {product.rating.count}
          </span>
        </div>

        <div className="card-info">
          <h3 className="card-title">{product.title}</h3>
          <p className="card-category">{product.category}</p>
          <p className="card-price">{formatPrice(product.price)}</p>
        </div>
      </Link>

      <button className="btn btn-outline card-btn" onClick={addItem}>
        Add to Bag
      </button>
    </div>
  );
}

export default ProductCard;
