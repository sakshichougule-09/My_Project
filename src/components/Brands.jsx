import React, { useRef } from "react";
import "./Brands.css";

import cadbury from "../images/cadbury.webp";
import ferrero from "../images/ferrero.webp";
import pg from "../images/pg.webp";
import horlicks from "../images/horlicks.webp";
import zandu from "../images/zandu.webp";

const brands = [
  { name: "Cadbury", image: cadbury },
  { name: "Ferrero Rocher", image: ferrero },
  { name: "P&G", image: pg },
  { name: "Horlicks", image: horlicks },
   { name: "Zandu", image: zandu },
];

export default function Brands() {
  const sliderRef = useRef(null);
  let interval = null;

  const startScroll = (direction) => {
    stopScroll();
    interval = setInterval(() => {
      if (sliderRef.current) {
        sliderRef.current.scrollLeft += direction === "right" ? 3 : -3;
      }
    }, 10);
  };

  const stopScroll = () => {
    if (interval) clearInterval(interval);
  };

  return (
    <section className="brands-section">
      <h2 className="brands-title">Brands</h2>

      <div className="brands-wrapper">
        {/* Left hover zone */}
        <div
          className="hover-zone left"
          onMouseEnter={() => startScroll("left")}
          onMouseLeave={stopScroll}
        />

        {/* Slider */}
        <div className="brands-slider" ref={sliderRef}>
          {brands.map((item, i) => (
            <div className="brand-card" key={i}>
              <img src={item.image} alt={item.name} />
            </div>
          ))}
        </div>

        {/* Right hover zone */}
        <div
          className="hover-zone right"
          onMouseEnter={() => startScroll("right")}
          onMouseLeave={stopScroll}
        />
      </div>
    </section>
  );
}
