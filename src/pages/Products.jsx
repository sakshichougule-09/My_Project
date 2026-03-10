import { Link } from "react-router-dom";
import "./Products.css";

const productList = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    category: "Pain Relief",
    price: "₹50",
    image: "https://cdn-icons-png.flaticon.com/512/2966/2966488.png",
    description: "Used to treat pain and fever.",
  },
  {
    id: 2,
    name: "Vitamin C 1000mg",
    category: "Vitamins",
    price: "₹120",
    image: "https://cdn-icons-png.flaticon.com/512/822/822143.png",
    description: "Boosts immunity and overall health.",
  },
  {
    id: 3,
    name: "Cough Syrup",
    category: "Cold & Flu",
    price: "₹80",
    image: "https://cdn-icons-png.flaticon.com/512/3050/3050525.png",
    description: "Relieves cough and sore throat.",
  },
  {
    id: 4,
    name: "Insulin Injection",
    category: "Diabetes",
    price: "₹500",
    image: "https://cdn-icons-png.flaticon.com/512/822/822070.png",
    description: "Controls blood sugar levels.",
  },
  {
    id: 5,
    name: "Amoxicillin Capsules",
    category: "Antibiotics",
    price: "₹180",
    image: "https://cdn-icons-png.flaticon.com/512/2966/2966496.png",
    description: "Treats bacterial infections.",
  },
  {
    id: 6,
    name: "Blood Pressure Monitor",
    category: "Medical Devices",
    price: "₹1,999",
    image: "https://cdn-icons-png.flaticon.com/512/2966/2966469.png",
    description: "Digital BP monitoring device.",
  },
  {
    id: 7,
    name: "Hand Sanitizer",
    category: "Hygiene",
    price: "₹90",
    image: "https://cdn-icons-png.flaticon.com/512/2913/2913461.png",
    description: "Kills 99.9% germs.",
  },
  {
    id: 8,
    name: "Thermometer",
    category: "Medical Devices",
    price: "₹250",
    image: "https://cdn-icons-png.flaticon.com/512/2966/2966475.png",
    description: "Measures body temperature accurately.",
  },

];

export default function Products() {
  return (
    <div className="products-page">
      <h2>Our Products</h2>

      <div className="products-grid">
        {productList.map((product) => (
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            state={{ selectedProduct: product, allProducts: productList }} // ✅
            className="product-link"
          >
            <div className="product-card">
              <div className="product-img">
                <img src={product.image} alt={product.name} />
              </div>

              <h3>{product.name}</h3>
              <p className="category">{product.category}</p>
              <p className="price">{product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
