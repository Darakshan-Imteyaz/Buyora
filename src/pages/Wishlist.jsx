import { Link } from "react-router-dom";
import { formatPrice } from "../currency";
import "./Wishlist.css";

function Wishlist(props) {
  if (props.wishlist.length === 0) {
    return (
      <div className="empty">
        <span className="empty-icon">♡</span>
        <h2>YOUR WISHLIST IS EMPTY</h2>
        <p>Add items that you like to your wishlist. Review them anytime and easily move them to the bag.</p>
        <Link to="/products" className="btn btn-outline">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="wishlist">
      <h1 className="heading">
        My Wishlist <span className="count">{props.wishlist.length} items</span>
      </h1>

      <div className="grid">
        {props.wishlist.map((item) => (
          <div className="wish-card" key={item.id}>
            <button className="wish-remove" onClick={() => props.onRemove(item.id)}>
              ✕
            </button>

            <Link to={"/product/" + item.id}>
              <div className="wish-img-box">
                <img src={item.image} alt={item.title} className="wish-img" />
              </div>
              <div className="wish-info">
                <p className="wish-title">{item.title}</p>
                <p className="wish-price">{formatPrice(item.price)}</p>
              </div>
            </Link>

            <button className="wish-move" onClick={() => props.onMoveToCart(item)}>
              MOVE TO BAG
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wishlist;
