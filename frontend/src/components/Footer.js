import React from 'react';
import './Footer.css'; // We'll create this file next

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-column">
          <h4>About PetConnect</h4>
          <p>Your trusted partner for all pet care needs. We provide top-quality services to ensure your furry friends are happy and healthy.</p>
        </div>
        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Shop</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="#">Facebook</a>
            <a href="#">Twitter</a>
            <a href="#">Instagram</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 PetConnect. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;