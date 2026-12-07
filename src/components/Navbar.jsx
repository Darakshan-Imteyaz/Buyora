import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar(props) {
  const navigate = useNavigate();

  function doLogout() {
    props.onLogout();
    navigate("/");
  }

  let loginPart;
  if (props.username !== "") {
    loginPart = (
      <button className="nav-icon" onClick={doLogout} title={"Logged in as " + props.username}>
        <span className="icon">👤</span>
        <span>Logout</span>
      </button>
    );
  } else {
    loginPart = (
      <Link to="/login" className="nav-icon">
        <span className="icon">👤</span>
        <span>Login</span>
      </Link>
    );
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <span className="logo-icon">B</span>
        Buyora
      </Link>

      <div className="nav-links">
        <Link to="/">HOME</Link>
        <Link to="/products">ALL</Link>
        <Link to="/category/men's clothing">MEN</Link>
        <Link to="/category/women's clothing">WOMEN</Link>
        <Link to="/category/electronics">ELECTRONICS</Link>
        <Link to="/category/jewelery">JEWELLERY</Link>
      </div>

      <div className="nav-icons">
        {loginPart}

        <Link to="/orders" className="nav-icon">
          <span className="icon">📦</span>
          <span>Orders</span>
        </Link>

        <Link to="/wishlist" className="nav-icon">
          <span className="icon">♡</span>
          <span>Wishlist</span>
          {props.wishlistCount > 0 && <span className="badge">{props.wishlistCount}</span>}
        </Link>

        <Link to="/cart" className="nav-icon">
          <span className="icon">👜</span>
          <span>Bag</span>
          {props.cartCount > 0 && <span className="badge">{props.cartCount}</span>}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
