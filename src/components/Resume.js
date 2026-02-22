import React from "react";
import "./Resume.css";

/* Modified Resume.js */
const Resume = () => {
    return (
      <section id="resume" className="resume-section">
        {/* The background glow is now handled by .resume-section::before */}
        <div className="resume-content">
          <h2 className="section-title">Resume</h2>
          <div className="resume-card">
            <iframe
              src="/resume.pdf"
              title="Resume Preview"
              className="resume-iframe"
            />
          </div>
          <a href="/resume.pdf" download className="resume-download-btn">
            Download Resume
          </a>
        </div>
      </section>
    );
  };

export default Resume;

