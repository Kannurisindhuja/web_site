import React from "react";
import "../App.css";  // Import the CSS for styling

function About() {
  return (
    <div className="about-page">
      {/* About Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>About My Institute</h1>
          <p>Your pathway to knowledge, skills, and growth.</p>
        </div>
      </section>

      {/* About Content Section */}
      <section className="about-content">
        <h2>Who We Are</h2>
        <p>
          My Institute was founded in 2020 with the mission to provide high-quality education and practical skill development. Our aim is to nurture individuals who are ready to take on real-world challenges and excel in their careers.
        </p>
        <h3>Our Vision</h3>
        <p>
          To create a community of learners who thrive in the global job market through accessible education and hands-on training.
        </p>
        <h3>Our Mission</h3>
        <p>
          Our mission is to deliver the highest quality education through practical, real-world experiences, combined with expert mentorship and support for students and professionals alike.
        </p>
      </section>

      {/* Meet the Team Section */}
      <section className="meet-the-team">
        <h2>Meet Our Team</h2>
        <div className="team-members">
          <div className="team-member">
            <img src="team1.jpg" alt="Team Member" />
            <h4>John Doe</h4>
            <p>CEO & Founder</p>
          </div>
          <div className="team-member">
            <img src="team2.jpg" alt="Team Member" />
            <h4>Jane Smith</h4>
            <p>Lead Instructor</p>
          </div>
          <div className="team-member">
            <img src="team3.jpg" alt="Team Member" />
            <h4>David Johnson</h4>
            <p>Program Manager</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
