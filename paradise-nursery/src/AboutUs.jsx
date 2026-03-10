import React from "react";
import "./App.css";

const AboutUs = () => {
  return (
    <div className="about-us-container">
      <div className="about-hero">
        <div className="about-badge">Est. 2010</div>
        <h1 className="about-title">About Paradise Nursery</h1>
        <p className="about-subtitle">
          Where every plant finds its perfect home — and every home finds its
          perfect plant.
        </p>
      </div>

      <div className="about-content">
        <section className="about-section">
          <div className="about-icon">🌿</div>
          <h2>Our Story</h2>
          <p>
            Paradise Nursery was founded in 2010 by a group of passionate
            botanists and plant enthusiasts who believed that bringing nature
            indoors transforms not just spaces, but lives. What began as a small
            greenhouse in Portland, Oregon has grown into one of the most
            beloved online plant shops in the country.
          </p>
          <p>
            We source our plants from sustainable, family-run farms across the
            Pacific Northwest, Central America, and Southeast Asia — building
            long-term relationships with growers who share our commitment to
            ethical and eco-conscious cultivation.
          </p>
        </section>

        <section className="about-section">
          <div className="about-icon">🌱</div>
          <h2>Our Mission</h2>
          <p>
            We believe everyone deserves a little piece of paradise in their
            everyday environment. Our mission is to make plant ownership
            accessible, joyful, and sustainable — offering expertly curated
            selections for beginners and seasoned collectors alike.
          </p>
          <p>
            Every plant we sell is hand-inspected for health and vitality, and
            we back each purchase with our 30-day happiness guarantee. If your
            plant doesn't thrive, we make it right.
          </p>
        </section>

        <section className="about-section">
          <div className="about-icon">🌍</div>
          <h2>Our Commitment to Sustainability</h2>
          <p>
            Sustainability isn't just a buzzword for us — it's the foundation of
            everything we do. We use 100% compostable packaging, ship with
            carbon-neutral partners, and donate 1% of every sale to global
            reforestation initiatives through our partnership with One Tree
            Planted.
          </p>
        </section>

        <div className="about-stats">
          <div className="stat-card">
            <span className="stat-number">50,000+</span>
            <span className="stat-label">Happy Plant Parents</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">200+</span>
            <span className="stat-label">Plant Varieties</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">15+</span>
            <span className="stat-label">Years of Expertise</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">100%</span>
            <span className="stat-label">Eco-Friendly Packaging</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
