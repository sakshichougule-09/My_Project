import React from "react";
import "./Footer.css";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaCcVisa,
  FaCcMastercard,
  FaRupeeSign
} from "react-icons/fa";

import paytm from "../images/payments/paytm.webp";
import gpay from "../images/payments/gpay.png";
import phonepe from "../images/payments/phonepe.png";
import amazonpay from "../images/payments/amazonpay.avif";
import rupay from "../images/payments/rupay.png";

export default function Footer() {
  return (
    <footer className="pe-footer">

      {/* Top Section */}
      <div className="pe-footer-top">
        <div className="pe-footer-grid">

          <div>
            <h4>Company</h4>
            <ul>
              <li>About Us</li>
              <li>Careers</li>
              <li>Blog</li>
              <li>Partner with Us</li>
            </ul>
          </div>

          <div>
            <h4>Our Services</h4>
            <ul>
              <li>Order Medicines</li>
              <li>Healthcare Products</li>
              <li>Lab Tests</li>
              <li>Find Nearest Store</li>
            </ul>
          </div>

          <div>
            <h4>Featured Categories</h4>
            <ul>
              <li>Personal Care</li>
              <li>Medical Supplies</li>
              <li>Health Supplements</li>
              <li>Diabetes Care</li>
            </ul>
          </div>

          <div>
            <h4>Need Help</h4>
            <ul>
              <li>Browse Medicines</li>
              <li>FAQs</li>
              <li>Contact Us</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>

          <div>
            <h4>Follow Us</h4>
            <div className="pe-social">
              <FaFacebookF />
              <FaInstagram />
              <FaTwitter />
              <FaLinkedinIn />
            </div>
          </div>

        </div>
      </div>

      {/* Payment Section */}
      <div className="pe-payments">
        <p>Our Payment Partners</p>

        <div className="pe-payment-icons">
          <img src={paytm} alt="Paytm" />
          <img src={gpay} alt="Google Pay" />
          <img src={phonepe} alt="PhonePe" />
          <img src={amazonpay} alt="Amazon Pay" />
          <img src={rupay} alt="Rupay" />

          <FaCcVisa />
          <FaCcMastercard />
          <FaRupeeSign />
        </div>
      </div>

      {/* Bottom */}
      <div className="pe-footer-bottom">
        © {new Date().getFullYear()} PharmaCare. All Rights Reserved.
      </div>

    </footer>
  );
}
