import React from "react";
import {
  FaBullhorn,
  FaNewspaper,
  FaVideo,
  FaUsers,
  FaChartLine,
  FaHandshake
} from "react-icons/fa";

import banner1 from "../assets/banner1.jpg";
import banner2 from "../assets/banner2.webp";
import banner3 from "../assets/banner3.jpg";

const Advertise = () => {
  return (
    <main className="advertise-page">

      {/* 1️⃣ HERO */}
      <section className="adv-hero">
        <h1>
          Advertise with <span className="text-demazong">Demazong News</span>
        </h1>
        <p>
          Connect your brand with a trusted and engaged local news audience
        </p>
        <button className="btn-demazong">Request Media Kit</button>
      </section>

      {/* 2️⃣ STATS */}
      <section className="adv-stats">
        <div>
          <FaUsers size={36} className="icon" />
          <h2 className="text-demazong">50K+</h2>
          <p>Monthly Readers</p>
        </div>
        <div>
          <FaChartLine size={36} className="icon" />
          <h2 className="text-demazong">80%</h2>
          <p>Mobile Audience</p>
        </div>
        <div>
          <FaHandshake size={36} className="icon" />
          <h2 className="text-demazong">100+</h2>
          <p>Trusted Advertisers</p>
        </div>
      </section>

      {/* 3️⃣ ADVERTISEMENT OPTIONS */}
      <section className="adv-section">
        <h2 className="section-title">Advertisement Options</h2>

        <div className="adv-cards">
          <article className="adv-card">
            <img src={banner1} alt="Banner Ads" />
            <FaBullhorn className="card-icon" />
            <h4>Banner Ads</h4>
            <p>High-visibility banner placements across key pages.</p>
          </article>

          <article className="adv-card">
            <img src={banner2} alt="Sponsored News" />
            <FaNewspaper className="card-icon" />
            <h4>Sponsored News</h4>
            <p>Promotional articles blended with editorial content.</p>
          </article>

          <article className="adv-card">
            <img src={banner3} alt="Video Ads" />
            <FaVideo className="card-icon" />
            <h4>Video Ads</h4>
            <p>Engaging video promotions for higher recall.</p>
          </article>
        </div>
      </section>

      {/* 4️⃣ WHY CHOOSE US */}
      <section className="adv-section adv-light">
        <h2 className="section-title">Why Choose Us</h2>

        <div className="why-grid">
          <div>
            <FaNewspaper size={32} />
            <h5 className="text-demazong">Trusted News Brand</h5>
            <p>Credible journalism with loyal readership.</p>
          </div>

          <div>
            <FaUsers size={32} />
            <h5 className="text-demazong">Highly Engaged Audience</h5>
            <p>Readers spend more time on our platform.</p>
          </div>

          <div>
            <FaBullhorn size={32} />
            <h5 className="text-demazong">Targeted Advertising</h5>
            <p>Reach the right audience at the right time.</p>
          </div>
        </div>
      </section>

      {/* 5️⃣ ENQUIRY FORM */}
      <section className="adv-section">
        <h2 className="section-title">Advertisement Enquiry</h2>

        <form className="adv-form">
          <input type="text" placeholder="Business Name" required />
          <input type="text" placeholder="Contact Person" required />
          <input type="tel" placeholder="Phone Number" required />

          <select required>
            <option value="">Select Advertisement Type</option>
            <option>Banner Ad</option>
            <option>Sponsored News</option>
            <option>Video Ad</option>
            <option>Political Advertisement</option>
          </select>

          <textarea placeholder="Message"></textarea>

          <button className="btn-demazong">Submit Enquiry</button>
        </form>
      </section>

    </main>
  );
};

export default Advertise;
