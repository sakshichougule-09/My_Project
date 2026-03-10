import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Trending.css";
import { FaRegBookmark, FaShoppingCart, FaClock } from "react-icons/fa";

import p1 from "../images/p1.jpg";
import p2 from "../images/p2.webp";
import p3 from "../images/p3.webp";
import p4 from "../images/p4.jpg";
import p5 from "../images/p5.jpg";

const products = [
  {
    id: 1,
    off: "29% Off",
    img: p1,
    title: "Lakme Blush & Glow Strawberry Freshness Gel Face Wash Combo",
    oldPrice: 269,
    price: 191,
    medicalInfo:
      "For external use only. Avoid contact with eyes. Suitable for normal skin.",
  },
  {
    id: 2,
    off: "15% Off",
    img: p2,
    title: "Plum Rice Water & Niacinamide 2% Clear Bright Gel Cream",
    oldPrice: 525,
    price: 446,
    medicalInfo:
      "Dermatologically tested. Helps brighten skin tone.",
  },
  {
    id: 3,
    off: "10% Off",
    img: p3,
    title: "Perfora Whitening Serum Purple Magic 30ml",
    oldPrice: 444,
    price: 400,
    medicalInfo:
      "Improves oral hygiene. Do not swallow.",
  },
  {
    id: 4,
    off: "33% Off",
    img: p4,
    title: "Lakme Blush & Glow Lemon Sheet Mask 25ml",
    oldPrice: 100,
    price: 67,
    medicalInfo:
      "Use once a week. Discontinue if irritation occurs.",
  },
  {
    id: 5,
    off: "29% Off",
    img: p5,
    title: "Vaseline Gluta-Hya Flawless Glow 200ml",
    oldPrice: 350,
    price: 249,
    medicalInfo:
      "Provides deep moisturization. Suitable for daily use.",
  },
  
  
  
];

export default function Trending() {
  const [toast, setToast] = useState("");
  const navigate = useNavigate();

  const handleAddToCart = async (product) => {
    try {
      await fetch("http://localhost:5000/api/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });

      setToast(`✔ ${product.title} added to cart`);
      setTimeout(() => setToast(""), 2500);
    } catch {
      setToast("❌ Failed to add product");
      setTimeout(() => setToast(""), 2500);
    }
  };

  return (
    <section className="trending-container">
      <h2 className="trending-title">Trending</h2>

      {toast && <div className="toast-message">{toast}</div>}

      <div className="trending-scroll">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <span className="offer-tag">{item.off}</span>
            <FaRegBookmark className="wishlist-icon" />

            {/* ✅ IMAGE CLICK → NEW PAGE */}
            <div
              className="product-img"
              onClick={() =>
                navigate("/product-details", { state: item })
              }
            >
              <img src={item.img} alt={item.title} />
            </div>

            <h4 className="product-title">{item.title}</h4>

            <div className="price-row">
              <span className="old-price">₹{item.oldPrice}</span>
              <span className="new-price">₹{item.price}</span>
            </div>

            <div className="delivery">
              <FaClock /> Delivery within <b>2 hrs</b>
            </div>

            <button
              className="add-cart-btn"
              onClick={() => handleAddToCart(item)}
            >
              Add to cart <FaShoppingCart />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
