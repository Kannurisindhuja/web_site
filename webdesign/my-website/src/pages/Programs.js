import React from "react";
import "../App.css";

function Programs() {
  return (
    <div className="programs-page">
      {/* Programs Hero Section */}
      <section className="programs-hero">
        <div className="programs-hero-content">
          <h1>Our Programs</h1>
          <p>Explore the various programs we offer to enhance your career and skills.</p>
        </div>
      </section>

      {/* Programs List Section */}
      <section className="programs-list">
        <div className="container">
          <h2>Our Programs</h2>
          <div className="programs">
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

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h2>Our Services</h2>
          <div className="service-list">
            <div className="service">
              <h3>Career Counseling</h3>
              <p>Our expert counselors provide career guidance and help you choose the right path based on your skills and interests.</p>
            </div>
            <div className="service">
              <h3>Job Placement Assistance</h3>
              <p>We help our students with job placement, providing internships, resume building, and interview preparation.</p>
            </div>
            <div className="service">
              <h3>Mentorship Programs</h3>
              <p>Receive one-on-one mentoring from industry professionals to improve your skills and network.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Programs;
