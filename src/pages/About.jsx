import "./About.css";

export default function About() {
  return (
    <div className="about-page">
      <h2>About PharmaCare</h2>

      <p className="intro">
        PharmaCare is a trusted pharmaceutical platform committed to delivering
        high-quality medicines and healthcare products to customers with safety,
        reliability, and care.
      </p>

      <div className="about-sections">
        <div className="about-card">
          <h3>💊 Our Mission</h3>
          <p>
            To make healthcare accessible and affordable by providing genuine
            medicines and healthcare products through a secure and easy-to-use
            digital platform.
          </p>
        </div>

        <div className="about-card">
          <h3>🔬 Our Vision</h3>
          <p>
            To become a leading digital pharmacy by combining innovation,
            technology, and healthcare expertise to improve lives globally.
          </p>
        </div>

        <div className="about-card">
          <h3>🏥 Why Choose Us?</h3>
          <ul>
            <li>✔ 100% genuine medicines</li>
            <li>✔ Licensed & verified suppliers</li>
            <li>✔ Fast and safe delivery</li>
            <li>✔ Expert healthcare support</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
