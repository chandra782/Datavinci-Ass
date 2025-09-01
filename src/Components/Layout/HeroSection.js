import React from "react";
import "./HeroSection.css";

function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Welcome to DataVinci</h1>
        <p>Building responsive UI and nested components with React.</p>
        <button className="cta">Get Started</button>
      </div>
    </section>
  );
}

export default HeroSection;
