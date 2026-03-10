import "./ShopByConcern.css";
import { useNavigate } from "react-router-dom";

import bone from "../images/bone.webp";
import diabetes from "../images/diabetes.webp";
import eye from "../images/eye.webp";
import fever from "../images/fever.webp";
import hair from "../images/hair.webp";
import kidney from "../images/kidney.webp";

const concerns = [
  { title: "Bone Joint Muscle Care", image: bone, bg: "#FFFED1" },
  { title: "Diabetes Care", image: diabetes, bg: "#C9F5E8" },
  { title: "Eye Care", image: eye, bg: "#87CEFA" },
  { title: "Fever Cough Cold", image: fever, bg: "#C7D3E3" },
  { title: "Hair Care", image: hair, bg: "#8FE0EC" },
  { title: "Kidney Care", image: kidney, bg: "#FFE6D9" },
];

export default function ShopByConcern() {
  const navigate = useNavigate();

  return (
    <section className="shop-concern">
      <h2 className="section-title">Shop by concern</h2>

      <div className="concern-grid">
        {concerns.map((item, index) => (
          <div
            key={index}
            className="concern-card"
            style={{ backgroundColor: item.bg }}
            onClick={() => navigate("/productlisting")}
          >
            <div className="icon-box">
              <img src={item.image} alt={item.title} />
            </div>
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
