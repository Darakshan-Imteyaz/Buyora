import { Link } from "react-router-dom";
import { formatPrice } from "../currency";
import "./Orders.css";

function getOrders() {
  const data = localStorage.getItem("orders");
  if (data) {
    return JSON.parse(data);
  } else {
    return [];
  }
}

function Orders() {
  const orders = getOrders();

  const list = [...orders].reverse();

  if (list.length === 0) {
    return (
      <div className="empty">
        <span className="empty-icon">📦</span>
        <h2>No orders yet</h2>
        <p>Looks like you have not placed any order.</p>
        <Link to="/products" className="btn">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="orders">
      <h1 className="heading">
        My Orders <span className="count">{list.length} orders</span>
      </h1>

      <div className="order-list">
        {list.map((order) => (
          <div className="order-card" key={order.id}>
            <div className="order-top">
              <span className="order-status">✔ Order Placed</span>
              <span className="order-date">On {order.date}</span>
            </div>

            <div className="order-products">
              {order.items.map((item) => (
                <div className="order-row" key={item.id}>
                  <img src={item.image} alt={item.title} className="order-img" />
                  <div className="order-name">
                    <p>{item.title}</p>
                    <p className="order-qty">Qty: {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="order-bottom">
              <span>
                Order ID: <b>{order.id}</b>
              </span>
              <span>{order.paymentMethod}</span>
              <span className="order-total">{formatPrice(order.total)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Orders;
