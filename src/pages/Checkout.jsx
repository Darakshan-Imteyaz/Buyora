import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { formatPrice } from "../currency";
import "./Checkout.css";

function Checkout(props) {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [payment, setPayment] = useState("Cash on Delivery");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, []);

  let totalPrice = 0;
  for (let i = 0; i < props.cartItems.length; i++) {
    totalPrice = totalPrice + props.cartItems[i].price * props.cartItems[i].quantity;
  }

  function placeOrder(e) {
    e.preventDefault();

    if (name.trim() === "") {
      setError("Please enter your name");
    } else if (address.trim() === "") {
      setError("Please enter your address");
    } else if (!/^[0-9]{10}$/.test(phone)) {
      setError("Phone number must be exactly 10 digits");
    } else {
      const order = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        name: name,
        address: address,
        phone: phone,
        paymentMethod: payment,
        items: props.cartItems,
        total: totalPrice,
      };

      let orders = [];
      const old = localStorage.getItem("orders");
      if (old) {
        orders = JSON.parse(old);
      }
      orders.push(order);
      localStorage.setItem("orders", JSON.stringify(orders));

      props.onClearCart();
      navigate("/order-success");
    }
  }

  if (!token) {
    return <p className="msg">Redirecting to login...</p>;
  }

  if (props.cartItems.length === 0) {
    return (
      <div className="empty">
        <span className="empty-icon">👜</span>
        <h2>Your bag is empty</h2>
        <Link to="/products" className="btn">
          Add Items
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout">
      <div className="steps">
        <span>BAG</span>
        <span className="dash">----------</span>
        <span className="active">ADDRESS</span>
        <span className="dash">----------</span>
        <span>PAYMENT</span>
      </div>

      <div className="checkout-wrapper">
        <form className="form-box" onSubmit={placeOrder}>
          <h4 className="form-title">CONTACT DETAILS</h4>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name*"
          />
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Mobile No*"
          />

          <h4 className="form-title">ADDRESS</h4>
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Address (House No, Building, Street, Area, City, Pincode)*"
            rows="3"
          />

          <h4 className="form-title">PAYMENT MODE</h4>
          <div className="payment">
            <label className="radio">
              <input
                type="radio"
                name="payment"
                value="Cash on Delivery"
                checked={payment === "Cash on Delivery"}
                onChange={(e) => setPayment(e.target.value)}
              />
              Cash on Delivery
            </label>
            <label className="radio">
              <input
                type="radio"
                name="payment"
                value="UPI"
                checked={payment === "UPI"}
                onChange={(e) => setPayment(e.target.value)}
              />
              UPI (Pay via any App)
            </label>
          </div>

          {error !== "" && <p className="error-text">{error}</p>}

          <button type="submit" className="btn">
            Confirm Order
          </button>
        </form>

        <div className="summary-box">
          <h4 className="summary-title">PRICE DETAILS ({props.cartItems.length} Items)</h4>
          {props.cartItems.map((item) => (
            <div className="summary-row item-row" key={item.id}>
              <span>
                {item.title} × {item.quantity}
              </span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="summary-row">
            <span>Delivery Fee</span>
            <span className="free">FREE</span>
          </div>
          <div className="summary-row total-row">
            <span>Total Amount</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
