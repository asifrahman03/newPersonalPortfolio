import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>
          Hello, my name is <span className="highlight">Asif</span>.
        </h1>
        <p>I am a recent CS Graduate from Virginia Tech.</p>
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
