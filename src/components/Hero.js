import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Hello, my name is <span className="highlight">Asif</span>.
        </h1>
        <p>I am a student at Virginia Tech studying Computer Science.</p>
        <button className="cta-button" onClick={() => {
          document.getElementById('about').scrollIntoView({ 
            behavior: 'smooth' 
          });
        }}>
          View my work ↓
        </button>
      </div>
    </section>
  );
};

export default Hero;
