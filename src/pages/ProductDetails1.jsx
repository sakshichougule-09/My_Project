import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./ProductDetails1.css";
import FrequentlyBought from "../components/FrequentlyBought";

import { FaShareAlt, FaRegBookmark, FaClock } from "react-icons/fa";
import Trending1 from "../components/Trending1";

export default function ProductDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return <h3 className="no-product">No product found</h3>;

  // ✅ YOUR SLIDER IMAGES
  const images = [
    "/images/p1.jpg",
    "/images/lk1.webp",
    "/images/lk2.webp",
    "/images/lk3.webp"
  ];

  const [current, setCurrent] = useState(0);

  // 🔁 AUTO SLIDER
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="product-page">

      {/* 🔙 BACK BUTTON */}
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="product-container">

        {/* 🖼️ LEFT : IMAGE SLIDER */}
        <div className="product-image">

          {/* MAIN IMAGE */}
          <img src={images[current]} alt={state.title} />

          {/* DOTS */}
          <div className="dots">
            {images.map((_, index) => (
              <span
                key={index}
                className={current === index ? "dot active" : "dot"}
                onClick={() => setCurrent(index)}
              />
            ))}
          </div>

          
        </div>
       


        {/* 📄 RIGHT : PRODUCT INFO */}
        <div className="product-info">

          <div className="title-row">
            <h2>{state.title}</h2>
            <div className="icons">
              <FaRegBookmark />
              <FaShareAlt />
            </div>
          </div>

          <div className="price">
            <span className="new">₹{state.price}</span>
            <span className="old">₹{state.oldPrice}</span>
            <span className="discount">29% Off</span>
          </div>

          <p className="tax">Inclusive of all taxes</p>

          <h4>Medical Information</h4>
          <p className="medical-text">{state.medicalInfo}</p>

          <ul className="info-list">
            <li>For external use only</li>
            <li>Store in a cool & dry place</li>
            <li>Keep away from children</li>
          </ul>

          <div className="buy-section">
            <div className="delivery-info">
              <FaClock /> Delivery within <b>2 hrs</b>
            </div>

            <button className="cart-btn">Add to Cart</button>
          </div>

        </div>
      </div>
 <div className="thumbnails">
  {images.map((img, index) => (
    <img
      key={index}
      src={img}                // ✅ SAME PATH
      alt={`thumb-${index}`}
      className={`thumb ${current === index ? "active" : ""}`}
      onClick={() => setCurrent(index)}
      onError={(e) => {
        e.target.style.display = "none"; // safety
      }}
    />
  ))}
</div>
      <div className="frequently-section">
        <FrequentlyBought />
        <Trending1></Trending1>
      </div>

    </div>
    
  );
}
