import React from "react";

import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  // logout
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");

    navigate("/login");
  };

  return (
    <nav className="navbar sticky-top bg-dark px-3">
      <span className="navbar-brand text-white fw-bold">Sports Hub</span>

      <div className="d-flex gap-2">
        <Link to="/create" className="btn btn-success">
          Create
        </Link>

        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
