import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

export default function Header() {
  return (
    <header className="pharma-header">
      <div className="container header-flex">
        {/* Logo */}
        <div className="logo">
          <span className="logo-icon">💊</span>
          <h1>PharmaCare</h1>
        </div>

        {/* Navigation */}
        <nav className="nav-menu">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/products">Products</Link>
          <Link to="/categories">Categories</Link>
          
          <Link to="/contact">Contact</Link>
        </nav>

        {/* CTA Button */}
        <button className="header-btn">Order Now</button>
      </div>
    </header>
  );
}
