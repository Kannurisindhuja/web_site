import React, { useState } from 'react';
import "../App.css";

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true); // Simulating form submission
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-content">
          <h1>Contact Us</h1>
          <p>We’d love to hear from you. Fill out the form below to reach out to us.</p>
        </div>
      </section>

      <section className="contact-form-section">
        <div className="contact-form-container">
          {submitted ? (
            <p className="submitted-message">Thank you for reaching out! We'll get back to you soon.</p>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <label>
                Name:
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                Email:
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                Message:
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                />
              </label>
              <button type="submit">Send Message</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

export default Contact;
