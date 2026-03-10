import React, { useRef } from "react";
import "./BrowseByCategory.css";

import momBaby from "../images/mom-baby.webp";
import elderly from "../images/elderly.webp";
import selfCare from "../images/self-care.webp";
import homeCare from "../images/home-care.webp";
import personalCare from "../images/personal-care.webp";
import petSupplies from "../images/pet.webp";

const categories = [
  { title: "Mom & Baby", image: momBaby },
  { title: "Elderly Care", image: elderly },
  { title: "Self Care", image: selfCare },
  { title: "Home Care", image: homeCare },
  { title: "Personal Care", image: personalCare },
  { title: "Pet Supplies", image: petSupplies },
];

export default function BrowseByCategory() {
  const sliderRef = useRef(null);
  let interval = null;

  const startScroll = (direction) => {
    stopScroll();
    interval = setInterval(() => {
      sliderRef.current.scrollLeft += direction === "right" ? 4 : -4;
    }, 10);
  };

  const stopScroll = () => clearInterval(interval);

  return (
    <section className="browse-section">
      <h2 className="browse-title">Browse by category</h2>

      <div className="browse-wrapper">
        {/* Left hover area */}
        <div
          className="hover-zone left"
          onMouseEnter={() => startScroll("left")}
          onMouseLeave={stopScroll}
        />

        {/* Slider */}
        <div className="browse-slider" ref={sliderRef}>
          {categories.map((item, i) => (
            <div className="category-item" key={i}>
              <img src={item.image} alt={item.title} />
              <p>{item.title}</p>
            </div>
          ))}
        </div>

        {/* Right hover area */}
        <div
          className="hover-zone right"
          onMouseEnter={() => startScroll("right")}
          onMouseLeave={stopScroll}
        />
      </div>
    </section>
  );
}
