import React from "react";
import "../App.css"; // Import the CSS for styling

function Home() {
  return (
    <div className="home-page">
      {/* Home Hero Section */}
      <section className="home-hero">
        <div className="home-hero-content">
          <h1>Welcome to My Institute</h1>
          <p>Your path to knowledge, growth, and success begins here.</p>
          <a href="#programs" className="cta-btn">Explore Programs</a>
        </div>
      </section>

      {/* About Us Section */}
      <section className="about-us">
        <div className="container">
          <h2>About Us</h2>
          <p>At My Institute, we offer top-tier educational programs designed to provide you with real-world skills. Whether you're looking to upskill, change careers, or start your own business, we're here to help.</p>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="programs">
        <div className="container">
          <h2>Our Programs</h2>
          <div className="programs-list">
            <div className="program">
              <h3>Web Development</h3>
              <p>Learn the latest web technologies and build your own websites and web applications.</p>
            </div>
            <div className="program">
              <h3>Digital Marketing</h3>
              <p>Master digital marketing to grow businesses and optimize online campaigns.</p>
            </div>
            <div className="program">
              <h3>Cyber Security</h3>
              <p>Learn ethical hacking and network security to protect against cyber threats.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2>Get In Touch</h2>
          <p>Have any questions? Reach out to us and we'll get back to you shortly.</p>
          <a href="#contact-form" className="cta-btn">Contact Us</a>
        </div>
      </section>
    </div>
  );
}

export default Home;
