import React, { useState } from "react";
import API from "../services/api";
import "../App.css";

import {
  Link,
  useNavigate
} from "react-router-dom";

function Login() {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {

    e.preventDefault();

    // 🔥 VALIDATE EMAIL
    if (!email.includes("@")) {
      alert("Please enter a valid email");
      return;
    }

    // 🔥 VALIDATE PASSWORD
    if (password.length < 6) {
      alert(
        "Password must be at least 6 characters"
      );
      return;
    }

    try {

      const res = await API.post(
        "/api/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      // 🔥 CHUYỂN TRANG
      navigate("/dashboard");

    } catch (err) {

      alert("Login failed!");

    }

  };

  return (

    <div className="login-card">

      <h2>Welcome Back</h2>

      <p>Login to your account</p>

      <form onSubmit={handleLogin}>

        <input
          className="input"
          type="email"
          placeholder="Email"
          value={email}
          required
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          value={password}
          required
          minLength={6}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button className="button">
          Login
        </button>

      </form>

      {/* 🔥 REGISTER LINK */}

      <p style={{ marginTop: "20px" }}>

        Don't have an account?

        <Link
          to="/register"
          style={{
            marginLeft: "5px",
            color: "blue",
          }}
        >
          Register
        </Link>

      </p>

    </div>

  );

}

export default Login;