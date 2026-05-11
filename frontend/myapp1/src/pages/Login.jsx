import React, { useState } from "react";

import axios from "axios";

import { Link, useNavigate } from "react-router-dom";

import loginImage from "../assets/crud.png";

import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  // input change
  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  // login submit
  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("http://127.0.0.1:8000/api/login/", loginData)

      .then((res) => {
        if (res.data.message === "Login Success") {
          localStorage.setItem("isLoggedIn", true);

          navigate("/home");
        } else {
          alert("Invalid Credentials");
        }
      })

      .catch((err) => console.log(err));
  };

  return (
    <div className="login-wrapper">
      {/* IMAGE */}

      <div className="login-image-container">
        <img src={loginImage} alt="login" className="login-image" />
      </div>

      {/* CARD */}

      <div className="login-card">
        <h1 className="login-title">Login</h1>

        <p className="login-subtitle">Welcome back! Please login to continue</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="login-input"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="login-input"
            onChange={handleChange}
          />

          <button className="login-btn">Login</button>
        </form>

        <p className="register-text">
          Don't have an account?
          <Link to="/" className="register-link">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
