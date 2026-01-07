import React from "react";
import "../App.css"; // Import the CSS for styling

function Footer() {
  return (
    <footer className="footer">
      {/* Container to center content */}
      <div className="footer-container">
        {/* Left Section - Institute Information */}
        <div className="footer-left">
          <h3>My Institute</h3>
          <p>Your path to growth and learning!</p>
        </div>

        {/* Right Section - Footer Links and Contact */}
        <div className="footer-right">
          {/* Quick Links Section */}
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#programs">Programs</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Contact Information Section */}
          <div className="footer-contact">
            <h4>Contact Us</h4>
            <ul>
              <li>Email: info@myinstitute.com</li>
              <li>Phone: +123-456-7890</li>
              <li>Address: 123 Learning Street, Education City</li>
            </ul>
          </div>

          {/* Social Media Section */}
          <div className="footer-social">
            <h4>Follow Us</h4>
            <ul>
              <li><a href="https://www.facebook.com" target="_blank" rel="noreferrer">Facebook</a></li>
              <li><a href="https://www.twitter.com" target="_blank" rel="noreferrer">Twitter</a></li>
              <li><a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href="https://www.instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Section */}
        <div className="footer-bottom">
          <p>&copy; 2026 My Institute. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
