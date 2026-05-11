import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import signupImage from "../assets/crud.png";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("http://127.0.0.1:8000/api/register/", formData)

      .then((res) => {
        alert(res.data.message);

        navigate("/login");
      })

      .catch((err) => console.log(err));
  };

  return (
    <div className="signup-wrapper">
      {/* LEFT IMAGE */}

      <div className="signup-image-container">
        <img src={signupImage} alt="signup" className="signup-image" />
      </div>

      {/* RIGHT CARD */}

      <div className="signup-card">
        <h1 className="signup-title">Sign Up</h1>

        <p className="signup-subtitle">
          Let's get started with CRUD operations
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Name"
            className="signup-input"
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="signup-input"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="signup-input"
            onChange={handleChange}
          />

          <button className="signup-btn">Sign Up</button>
        </form>

        <p className="login-text">
          Already have an account?
          <Link to="/login" className="login-link">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
