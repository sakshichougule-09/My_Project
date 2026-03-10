import { useLocation, useNavigate } from "react-router-dom";
import "./ProductDetails.css";

export default function ProductDetails() {
  const navigate = useNavigate();
  const { state } = useLocation();

  // ❌ जर state नसेल
  if (!state) {
    return <h2 style={{ textAlign: "center" }}>Product not found</h2>;
  }

  const { selectedProduct, allProducts } = state;

  // ✅ Related products (same category)
  const relatedProducts = allProducts.filter(
    (item) =>
      item.category === selectedProduct.category &&
      item.id !== selectedProduct.id
  );

  // 🛒 ADD TO CART FUNCTION
  const addToCart = async () => {
    try {
      const cartData = {
        product_id: selectedProduct.id,
        product_name: selectedProduct.name,
        price: selectedProduct.price,
        image: selectedProduct.image,
      };

      const res = await fetch("http://localhost:5000/api/cart/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(cartData),
      });

      const data = await res.json();
      alert(data.message); // ✅ Success message
    } catch (error) {
      alert("Failed to add product to cart");
    }
  };

  return (
    <div className="product-details">
      {/* 🔙 Back Button */}
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      {/* 🧾 Selected Product Details */}
      <div className="details-card">
        <img
          src={selectedProduct.image}
          alt={selectedProduct.name}
          className="details-img"
        />

        <div className="details-info">
          <h2>{selectedProduct.name}</h2>
          <p className="category">{selectedProduct.category}</p>
          <p className="price">{selectedProduct.price}</p>
          <p className="desc">{selectedProduct.description}</p>

          <button className="cart-btn" onClick={addToCart}>
            Add to Cart
          </button>
        </div>
      </div>

      {/* 🔗 Related Products */}
      <h3 className="related-title">Related Products</h3>

      <div className="related-grid">
        {relatedProducts.length === 0 ? (
          <p>No related products found</p>
        ) : (
          relatedProducts.map((item) => (
            <div className="related-card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <h4>{item.name}</h4>
              <p>{item.price}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
