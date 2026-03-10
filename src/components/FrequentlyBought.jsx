import React, { useState } from "react";
import "./FrequentlyBought.css";
import { FaRegBookmark, FaClock, FaShoppingCart } from "react-icons/fa";

import p1 from "../images/f1.jpg";
import p2 from "../images/f2.avif";
import p3 from "../images/f3.jpg";
import p4 from "../images/f4.jpg";
import p5 from "../images/f5.jpg";
import p6 from "../images/f6.jpg";
import p7 from "../images/f7.jpg";
import p8 from "../images/f8.avif";
import p9 from "../images/f9.webp";
import p10 from "../images/f10.webp";

const products = [
  { id: 1, name: "Clean & Clear Morning Energy Face Wash", price: 235, image: p1 },
  { id: 2, name: "Himalaya Face Wash Orange Tan Removal", price: 220, image: p2 },
  { id: 3, name: "Lotus Herbals Safe Sun Sunblock Cream SPF 20", price: 225, image: p3 },
  { id: 4, name: "Mamaearth Tea Tree Natural Face Wash 100ml", price: 269, image: p4 },
  { id: 5, name: "Mamaearth Tea Tree Natural Face Wash 100ml", price: 369, image: p5 },
  { id: 6, name: "Mamaearth Tea Tree Natural Face Wash 100ml", price: 200, image: p6 },
  { id: 7, name: "Mamaearth Tea Tree Natural Face Wash 100ml", price: 359, image: p7 },
  { id: 8, name: "Mamaearth Tea Tree Natural Face Wash 100ml", price: 289, image: p8 },
  { id: 9, name: "Mamaearth Tea Tree Natural Face Wash 100ml", price: 399, image: p9 },
  { id: 10, name: "Mamaearth Tea Tree Natural Face Wash 100ml", price: 269, image: p10 },
  
  
];

export default function FrequentlyBought() {
  const [cart, setCart] = useState({});
  const [toast, setToast] = useState(""); // popup message

  const handleAddToCart = (productId) => {
    setCart((prevCart) => {
      const quantity = prevCart[productId] ? prevCart[productId] + 1 : 1;
      return { ...prevCart, [productId]: quantity };
    });

    // Show popup
    setToast("Product added successfully!");
    setTimeout(() => setToast(""), 2000);
  };

  const handleIncrement = (productId) => {
    setCart((prevCart) => ({
      ...prevCart,
      [productId]: prevCart[productId] + 1,
    }));
  };

  const handleDecrement = (productId) => {
    setCart((prevCart) => {
      const currentQty = prevCart[productId];
      if (currentQty === 1) {
        const { [productId]: _, ...rest } = prevCart;
        return rest; // remove from cart
      }
      return { ...prevCart, [productId]: currentQty - 1 };
    });
  };

  return (
    <div className="freq-container">
      <h2 className="freq-title">Frequently bought together</h2>

      {/* Popup message */}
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

              {/* Add to Cart / Counter in same row */}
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
