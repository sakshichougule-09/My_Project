import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";
import Logo from "/images/Logo.png";

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">

        {/* Logo */}
        <div className="header-logo">
          <img src={Logo} alt="PharmaCare Logo" />
          <span>PharmaCare</span>
        </div>

        {/* Navigation */}
        <nav className="header-nav">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/products">Products</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        {/* Right Section */}
        <div className="header-right">
          <button className="order-btn">Order Now</button>
        </div>

      </div>
    </header>
  );
}