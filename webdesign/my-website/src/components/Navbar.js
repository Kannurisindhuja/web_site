import React, { useState } from "react";
import "../App.css"; // Import the CSS file

export default function Navbar({ setCurrentPage }) {
  const [hovered, setHovered] = useState(null); // track hovered button

  const navItems = [
    { label: "Home", page: "home" },
    { label: "About", page: "about" },
    { label: "Contact", page: "contact" }, 
    { label: "Programs", page: "Programs" },
  ];

  return (
    <div>
      {/* Marquee container */}
      <div className="marquee-container">
        <div className="marquee-text">
          Welcome to My Institute! We're dedicated to providing high-quality skill and knowledge development programs. 
          Join us in learning, growing, and achieving your career goals.
        </div>
      </div>

      {/* Navbar buttons */}
      <nav className="navbar">
        {navItems.map((item, index) => (
          <button
            key={item.page}
            onClick={() => setCurrentPage(item.page)}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
            className={hovered === index ? "button-hovered" : "button"}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
