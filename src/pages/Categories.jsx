import "./Categories.css";

const categories = [
  {
    id: 1,
    name: "Pain Relief",
    icon: "💊",
    description: "Medicines for pain, fever, and inflammation",
  },
  {
    id: 2,
    name: "Vitamins & Supplements",
    icon: "🧴",
    description: "Daily nutrition and immunity boosters",
  },
  {
    id: 3,
    name: "Cold & Flu",
    icon: "🤧",
    description: "Relief from cough, cold, and flu symptoms",
  },
  {
    id: 4,
    name: "Diabetes Care",
    icon: "🩸",
    description: "Insulin and diabetes management products",
  },
  {
    id: 5,
    name: "Skin Care",
    icon: "🧴",
    description: "Medicines and creams for skin health",
  },
  {
    id: 6,
    name: "Heart Care",
    icon: "❤️",
    description: "Medicines for heart health and BP control",
  },
];

export default function Categories() {
  return (
    <div className="categories-page">
      <h2>Product Categories</h2>

      <div className="categories-grid">
        {categories.map((cat) => (
          <div className="category-card" key={cat.id}>
            <span className="category-icon">{cat.icon}</span>
            <h3>{cat.name}</h3>
            <p>{cat.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
