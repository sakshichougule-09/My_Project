import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MiddleSlider.css";


// Slider images
import img1 from "../images/m1.webp";
import img2 from "../images/m2.webp";
import img3 from "../images/m3.webp";
// import img4 from "../images/4.webp";

export default function Home() {
  const navigate = useNavigate();
  const images = [img1, img2, img3,img1, img2, img3]; // repeat for smooth loop
  const [currentIndex, setCurrentIndex] = useState(0);
  const [search, setSearch] = useState("");

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) =>
        prev + 1 >= images.length - 2 ? 0 : prev + 1
      );
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  const handleSearch = () => {
    if (search.trim()) {
      navigate("/products", { state: { search } });
    }
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 3 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev + 1 >= images.length - 2 ? 0 : prev + 1
    );
  };

  return (
    <div className="home">
      {/* Search Bar */}
      

      {/* Carousel Slider */}
      <div className="carousel-wrapper">
        {/* <button className="arrow left" onClick={prevSlide}>
          &lt;
        </button> */}

        <div className="carousel-container">
          <div
            className="carousel-track"
            style={{ transform: `translateX(-${currentIndex * 33.3333}%)` }}
          >
            {images.map((img, index) => (
              <div className="carousel-slide" key={index}>
                <img src={img} alt={`slide-${index}`} />
              </div>
            ))}
          </div>
        </div>

        {/* <button className="arrow right" onClick={nextSlide}>
          &gt;
        </button> */}
      </div>
      
    </div>
  );
}
