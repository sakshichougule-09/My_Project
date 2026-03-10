import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import ProductDetails from "./pages/ProductDetails"; // ✅ ADD THIS
import About from "./pages/About";
import Contact from "./pages/Contact";

import Footer from "./components/Footer";
import ProductDetails1 from "./pages/ProductDetails1";

import ShopByConcern from "./components/ShopByConcern";
import ProductListing from "./pages/ProductListing";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About></About>} />
        <Route path="/products" element={<Products />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/product/:id" element={<ProductDetails />} /> {/* ✅ */}
        
        <Route path="/contact" element={<Contact></Contact>} />
          <Route path="/product-details" element={<ProductDetails1 />} />
           <Route path="/" element={<ShopByConcern />} />
        <Route path="/productlisting" element={<ProductListing />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
