import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import API from "../services/api";


function Register() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");


  const handleRegister = async () => {

    // 🔥 CHECK EMPTY
    if (!email || !password) {

      alert("Please enter email and password");

      return;

    }

    // 🔥 CHECK EMAIL FORMAT
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {

      alert("Invalid email format");

      return;

    }

    try {

      await API.post(
        "/api/auth/register",
        {
          email,
          password,
        }
      );

      alert("Register success");

      navigate("/");

    } catch (err) {

      console.log(err);

      alert("Register failed");

    }

  };


  return (

    <div className="auth-container">

      <div className="auth-card">

        <h1>Create Account</h1>

        <p>Register your account</p>


        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />


        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />


        <button onClick={handleRegister}>
          Register
        </button>

        <p style={{ marginTop: "20px" }}>
          Already have an account?{" "}

          <span
            onClick={() => navigate("/")}
            style={{
              color: "blue",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Login
          </span>
        </p>

      </div>

    </div>

  );

}

export default Register;