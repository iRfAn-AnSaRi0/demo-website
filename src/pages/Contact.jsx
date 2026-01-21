import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp
} from "react-icons/fa";

const Contact = () => {
  return (
    <main className="contact-page">

      {/* 1️⃣ HERO */}
      <section className="contact-hero">
        <h1>
          Contact <span className="text-demazong">Demazong News</span>
        </h1>
        <p>
          Have a story, advertisement enquiry, or feedback? We’d love to hear from you.
        </p>
      </section>

      {/* 2️⃣ CONTACT INFO */}
      <section className="contact-info">
        <div className="info-card">
          <FaPhoneAlt />
          <h4>Call Us</h4>
          <p>+91 9XXXXXXXXX</p>
        </div>

        <div className="info-card">
          <FaEnvelope />
          <h4>Email</h4>
          <p>contact@demazongnews.com</p>
        </div>

        <div className="info-card">
          <FaMapMarkerAlt />
          <h4>Office Address</h4>
          <p>Gangtok, Sikkim, India</p>
        </div>

        <div className="info-card">
          <FaWhatsapp />
          <h4>WhatsApp</h4>
          <p>Chat with our team</p>
        </div>
      </section>

      {/* 3️⃣ CONTACT FORM */}
      <section className="contact-form-section">
        <h2 className="section-title">Send Us a Message</h2>

        <form className="contact-form">
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="tel" placeholder="Phone Number" />
          <textarea placeholder="Your Message" required></textarea>

          <button className="btn-demazong">Send Message</button>
        </form>
      </section>

      {/* 4️⃣ MAP */}
      <section className="contact-map">
        <iframe
          title="location"
          src="https://www.google.com/maps?q=Gangtok,Sikkim&output=embed"
          loading="lazy"
        ></iframe>
      </section>

    </main>
  );
};

export default Contact;
