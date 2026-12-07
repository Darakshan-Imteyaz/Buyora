import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login(props) {
  const navigate = useNavigate();

  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (user === "" || password === "") {
      setError("Please enter username and password");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("https://fakestoreapi.com/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: user,
          password: password,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        props.onLogin(user, data.token);
        navigate("/");
      } else {
        setError("Invalid username or password");
      }
    } catch (err) {
      console.log(err);
      setError("Something went wrong. Please try again.");
    }

    setLoading(false);
  }

  if (props.username !== "") {
    return (
      <div className="login">
        <div className="login-form">
          <div className="login-banner">
            <p>Welcome back</p>
            <h3>{props.username}</h3>
          </div>
          <div className="login-body">
            <h2>You are already logged in</h2>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="login">
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="login-banner">
          <p>Welcome to</p>
          <h3>Buyora</h3>
        </div>

        <div className="login-body">
          <h2>
            Login <span>to continue</span>
          </h2>

          <input
            type="text"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            placeholder="Username"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
          />

          {error !== "" && <p className="error-text">{error}</p>}

          <p className="terms">
            By continuing, I agree to the <b>Terms of Use</b> &amp; <b>Privacy Policy</b>
          </p>

          <button type="submit" className="btn" disabled={loading}>
            {loading ? "Please wait..." : "Continue"}
          </button>

          <p className="hint">
            Test account: <b>mor_2314</b> / <b>83r5^_</b>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Login;
