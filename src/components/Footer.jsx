import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-cols">
        <div className="footer-col">
          <h4>ONLINE SHOPPING</h4>
          <Link to="/category/men's clothing">Men</Link>
          <Link to="/category/women's clothing">Women</Link>
          <Link to="/category/electronics">Electronics</Link>
          <Link to="/category/jewelery">Jewellery</Link>
          <Link to="/products">All Products</Link>
        </div>

        <div className="footer-col">
          <h4>CUSTOMER POLICIES</h4>
          <p>Contact Us</p>
          <p>FAQ</p>
          <p>T&amp;C</p>
          <p>Terms Of Use</p>
          <p>Shipping</p>
          <p>Cancellation</p>
          <p>Returns</p>
          <p>Privacy Policy</p>
        </div>

        <div className="footer-col">
          <h4>MY ACCOUNT</h4>
          <Link to="/login">Login</Link>
          <Link to="/cart">My Bag</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/orders">Orders</Link>
        </div>

        <div className="footer-col">
          <div className="promise">
            <span className="promise-icon">✅</span>
            <p>
              <b>100% ORIGINAL</b> guarantee for all products at buyora.com
            </p>
          </div>
          <div className="promise">
            <span className="promise-icon">🔄</span>
            <p>
              <b>Return within 14 days</b> of receiving your order
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          In case of any concern, <span className="pink">Contact Us</span>
        </p>
        <p>© 2026 www.buyora.com. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
