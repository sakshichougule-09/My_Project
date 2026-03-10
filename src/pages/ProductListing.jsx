import "./ProductListing.css";
import { FaClock, FaShoppingCart } from "react-icons/fa";

import b1 from "../images/b1.webp";
import b2 from "../images/b2.webp";
import b3 from "../images/b3.avif";
import b4 from "../images/b4.jpg";

const products = [
  { id: 1, name: "Beconx 60K 4 Tablets", price: 93, image: b1 },
  { id: 2, name: "Duke Nano Oral Solution 5 ml", price: 83, image: b2 },
  { id: 3, name: "Triple-A-Cal 15 Tablets", price: 142, image: b3 },
  { id: 4, name: "Miogold 60K 4 Capsules", price: 135, image: b4 },
];

export default function ProductListing() {
  return (
    <div className="listing-container">
      
      {/* LEFT FILTERS */}
      <aside className="filters">
        <h3>FILTERS</h3>

        <div className="filter-section">
          <p className="filter-title">Category</p>
          <input
            type="text"
            placeholder="Search Categories"
            className="filter-search"
          />
        </div>

        <div className="filter-section">
          <p className="filter-title">Neutraceuticals</p>
          <p>Vitamins & Minerals</p>
          <p>Allopathic Medicine</p>
          <p>Multivitamins & Supplements</p>
          <p>Analgesics & Anti-inflammatory</p>
        </div>
      </aside>

      {/* RIGHT PRODUCTS */}
      <main className="products-section">
        
        {/* TOP BAR */}
        <div className="top-bar">
          <p className="breadcrumb">
            Home &gt; Concerns &gt; Bone-joint-muscle-care
          </p>

          <select className="sort">
            <option>Relevance</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>

        {/* PRODUCT GRID */}
        <div className="product-grid">
          {products.map((item) => (
            <div className="product-card" key={item.id}>
              <img src={item.image} alt={item.name} />

              <h4>{item.name}</h4>

              <p className="price">₹{item.price}</p>
              <p className="tax">Inclusive of all taxes</p>

              <p className="delivery">
                <FaClock /> Delivery 
                within <b>2 hrs</b>
              </p>

              <button className="cart-btn">
                Add to Cart <FaShoppingCart />
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
