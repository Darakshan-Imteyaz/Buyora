import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import OrderSuccess from "./pages/OrderSuccess";
import NotFound from "./pages/NotFound";
import "./App.css";

function loadData(key) {
  const data = localStorage.getItem(key);
  if (data) {
    return JSON.parse(data);
  } else {
    return [];
  }
}

function loadUser() {
  const user = localStorage.getItem("username");
  if (user) {
    return user;
  } else {
    return "";
  }
}

function App() {
  const [cartItems, setCartItems] = useState(loadData("cart"));
  const [wishlist, setWishlist] = useState(loadData("wishlist"));
  const [username, setUsername] = useState(loadUser());

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  function handleAddToCart(product, quantity) {
    const exists = cartItems.filter((item) => item.id === product.id);

    if (exists.length > 0) {
      const newCart = cartItems.map((item) => {
        if (item.id === product.id) {
          return { ...item, quantity: item.quantity + quantity };
        } else {
          return item;
        }
      });
      setCartItems(newCart);
    } else {
      const newItem = {
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: quantity,
      };
      setCartItems([...cartItems, newItem]);
    }

    toast.success("Added to bag");
  }

  function increaseQty(id) {
    const newCart = cartItems.map((item) => {
      if (item.id === id) {
        return { ...item, quantity: item.quantity + 1 };
      } else {
        return item;
      }
    });
    setCartItems(newCart);
  }

  function decreaseQty(id) {
    const newCart = cartItems.map((item) => {
      if (item.id === id && item.quantity > 1) {
        return { ...item, quantity: item.quantity - 1 };
      } else {
        return item;
      }
    });
    setCartItems(newCart);
  }

  function removeItem(id) {
    const newCart = cartItems.filter((item) => item.id !== id);
    setCartItems(newCart);
  }

  function clearCart() {
    setCartItems([]);
  }

  function addToWishlist(product) {
    const exists = wishlist.filter((item) => item.id === product.id);

    if (exists.length > 0) {
      toast.info("Already in your wishlist");
    } else {
      setWishlist([...wishlist, product]);
      toast.success("Added to wishlist");
    }
  }

  function removeFromWishlist(id) {
    const newList = wishlist.filter((item) => item.id !== id);
    setWishlist(newList);
  }

  function moveToCart(product) {
    handleAddToCart(product, 1);
    removeFromWishlist(product.id);
  }

  function login(name, token) {
    localStorage.setItem("token", token);
    localStorage.setItem("username", name);
    setUsername(name);
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setUsername("");
  }

  let cartCount = 0;
  for (let i = 0; i < cartItems.length; i++) {
    cartCount = cartCount + cartItems[i].quantity;
  }

  return (
    <div className="app">
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        username={username}
        onLogout={logout}
      />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
          <Route path="/products" element={<Products onAddToCart={handleAddToCart} />} />
          <Route
            path="/category/:categoryName"
            element={<Products onAddToCart={handleAddToCart} />}
          />
          <Route
            path="/product/:id"
            element={
              <ProductDetails
                onAddToCart={handleAddToCart}
                onAddToWishlist={addToWishlist}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <Cart
                cartItems={cartItems}
                onIncrease={increaseQty}
                onDecrease={decreaseQty}
                onRemove={removeItem}
              />
            }
          />
          <Route
            path="/wishlist"
            element={
              <Wishlist
                wishlist={wishlist}
                onRemove={removeFromWishlist}
                onMoveToCart={moveToCart}
              />
            }
          />
          <Route path="/login" element={<Login username={username} onLogin={login} />} />
          <Route
            path="/checkout"
            element={<Checkout cartItems={cartItems} onClearCart={clearCart} />}
          />
          <Route path="/orders" element={<Orders />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />

      <ToastContainer position="bottom-center" autoClose={2000} theme="dark" hideProgressBar />
    </div>
  );
}

export default App;
