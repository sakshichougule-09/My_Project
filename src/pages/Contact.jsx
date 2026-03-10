import "./Contact.css";

export default function Contact() {
  return (
    <div className="contact-page">
      <h2>Contact Us</h2>
      <p className="subtitle">
        We’re here to help you with medicines, orders, and healthcare support.
      </p>

      <div className="contact-container">
        {/* Contact Info */}
        <div className="contact-info">
          <div className="info-box">
            <span className="icon">📍</span>
            <div>
              <h4>Our Location</h4>
              <p>Pune, Maharashtra, India</p>
            </div>
          </div>

          <div className="info-box">
            <span className="icon">📞</span>
            <div>
              <h4>Call Us</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="info-box">
            <span className="icon">📧</span>
            <div>
              <h4>Email</h4>
              <p>support@pharmacare.com</p>
            </div>
          </div>

          <div className="info-box">
            <span className="icon">⏰</span>
            <div>
              <h4>Working Hours</h4>
              <p>Mon – Sat : 9:00 AM – 8:00 PM</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form className="contact-form">
          <h3>Send Us a Message</h3>

          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="tel" placeholder="Your Phone" />
          <textarea placeholder="Your Message" rows="4" required />

          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}
