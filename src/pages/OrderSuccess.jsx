import { Link } from "react-router-dom";
import { formatPrice } from "../currency";
import "./OrderSuccess.css";

function getLatestOrder() {
  const data = localStorage.getItem("orders");
  if (data) {
    const list = JSON.parse(data);
    return list[list.length - 1];
  } else {
    return null;
  }
}

function OrderSuccess() {
  const order = getLatestOrder();

  if (!order) {
    return (
      <div className="success-box">
        <h2>No recent order found</h2>
        <Link to="/products" className="btn">
          Go to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="success-box">
      <div className="tick">✔</div>
      <h1>Order Placed Successfully!</h1>
      <p>Thank you, {order.name}. Your order is on the way.</p>
      <p>
        <b>Order ID:</b> {order.id}
      </p>
      <p>
        <b>Total Paid:</b> {formatPrice(order.total)} ({order.paymentMethod})
      </p>

      <div className="success-btns">
        <Link to="/orders" className="btn">
          View My Orders
        </Link>
        <Link to="/products" className="btn btn-outline">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default OrderSuccess;
