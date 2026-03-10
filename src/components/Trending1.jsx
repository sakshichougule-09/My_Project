import React, { useState } from "react";
import "./FrequentlyBought.css";
import { FaRegBookmark, FaClock, FaShoppingCart } from "react-icons/fa";

import t1 from "/images/t1.jpg";
import t2 from "/images/t2.avif";
import t3 from "/images/t3.webp";
import t4 from "/images/t4.jpg";
import t5 from "/images/t5.jpg";
import t6 from "/images/t6.webp";
import t7 from "/images/t7.webp";
import t9 from "/images/t9.webp";
import t10 from "/images/t10.jpg";

const products = [
  { id: 1, name: "Lakme Blush & Glow Face Wash", price: 191, image: t1 },
  { id: 2, name: "Plum Rice Water Gel Cream", price: 446, image: t2 },
  { id: 3, name: "Perfora Whitening Serum", price: 400, image: t3 },
  { id: 4, name: "Vaseline Gluta-Hya Glow Lotion", price: 249, image: t4 },
  { id: 5, name: "Mamaearth Vitamin C Face Wash", price: 259, image: t5 },
  { id: 6, name: "Minimalist Salicylic Acid Cleanser", price: 299, image: t6 },
  { id: 7, name: "Cetaphil Bright healthy Radiance Toner", price: 349, image: t7 },
  { id: 8, name: "Nivea Soft Light Moisturizer", price: 219, image: t9 },
  { id: 9, name: "Cetaphil Gentle Skin Cleanser", price: 385, image: t10 },
];

export default function Trending() {
  const [cart, setCart] = useState({});
  const [toast, setToast] = useState("");

  const handleAddToCart = (productId) => {
    setCart((prev) => ({
      ...prev,
      [productId]: prev[productId] ? prev[productId] + 1 : 1,
    }));

    setToast("Product added successfully!");
    setTimeout(() => setToast(""), 2000);
  };

  const handleIncrement = (productId) => {
    setCart((prev) => ({
      ...prev,
      [productId]: prev[productId] + 1,
    }));
  };

  const handleDecrement = (productId) => {
    setCart((prev) => {
      if (prev[productId] === 1) {
        const { [productId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [productId]: prev[productId] - 1 };
    });
  };

  return (
    <div className="freq-container">
      <h2 className="freq-title">Trending</h2>

      {toast && <div className="toast-popup">{toast}</div>}

      <div className="freq-grid">
        {products.map((item) => {
          const quantity = cart[item.id] || 0;

          return (
            <div className="freq-card" key={item.id}>
              <FaRegBookmark className="wishlist-icon" />

              <img src={item.image} alt={item.name} />
              <h4>{item.name}</h4>
              <p className="price">₹{item.price}</p>

              <div className="delivery">
                <FaClock />
                <span>
                  Delivery within <b>2 hrs</b>
                </span>
              </div>

              {quantity === 0 ? (
                <button
                  className="add-btn"
                  onClick={() => handleAddToCart(item.id)}
                >
                  Add to cart <FaShoppingCart />
                </button>
              ) : (
                <div className="add-btn counter-inline">
                  <button onClick={() => handleDecrement(item.id)}>-</button>
                  <span className="quantity">{quantity}</span>
                  <button onClick={() => handleIncrement(item.id)}>+</button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
