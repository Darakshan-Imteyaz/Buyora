import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { formatPrice } from "../currency";
import "./Cart.css";

function Cart(props) {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, []);

  if (!token) {
    return <p className="msg">Redirecting to login...</p>;
  }

  if (props.cartItems.length === 0) {
    return (
      <div className="empty">
        <span className="empty-icon">👜</span>
        <h2>Hey, it feels so light!</h2>
        <p>There is nothing in your bag. Add some items.</p>
        <Link to="/products" className="btn">
          Add Items
        </Link>
      </div>
    );
  }

  let totalPrice = 0;
  for (let i = 0; i < props.cartItems.length; i++) {
    totalPrice = totalPrice + props.cartItems[i].price * props.cartItems[i].quantity;
  }

  function goCheckout() {
    navigate("/checkout");
  }

  return (
    <div className="cart">
      <div className="steps">
        <span className="active">BAG</span>
        <span className="dash">----------</span>
        <span>ADDRESS</span>
        <span className="dash">----------</span>
        <span>PAYMENT</span>
      </div>

      <div className="cart-wrapper">
        <div className="cart-list">
          {props.cartItems.map((item) => (
            <div className="cart-row" key={item.id}>
              <img src={item.image} alt={item.title} className="cart-img" />

              <div className="cart-info">
                <Link to={"/product/" + item.id} className="cart-title">
                  {item.title}
                </Link>
                <p className="cart-small">{formatPrice(item.price)} each</p>

                <div className="cart-qty">
                  <span>Qty:</span>
                  <button className="qty-btn" onClick={() => props.onDecrease(item.id)}>
                    -
                  </button>
                  <span className="qty">{item.quantity}</span>
                  <button className="qty-btn" onClick={() => props.onIncrease(item.id)}>
                    +
                  </button>
                </div>

                <p className="cart-price">{formatPrice(item.price * item.quantity)}</p>
              </div>

              <button className="remove-btn" onClick={() => props.onRemove(item.id)}>
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className="summary-box">
          <h4 className="summary-title">PRICE DETAILS ({props.cartItems.length} Items)</h4>
          <div className="summary-row">
            <span>Total MRP</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <div className="summary-row">
            <span>Delivery Fee</span>
            <span className="free">FREE</span>
          </div>
          <div className="summary-row total-row">
            <span>Total Amount</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <button className="btn" onClick={goCheckout}>
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
