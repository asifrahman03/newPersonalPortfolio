import React from 'react';
import './About.css';

const About = () => {
  const skills = [
    { name: 'Java', icon: 'https://cdn.jsdelivr.net/npm/programming-languages-logos@0.0.3/src/java/java.png' },
    { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/npm/programming-languages-logos@0.0.3/src/javascript/javascript.png' },
    { name: 'React', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png' },
    { name: 'CSS', icon: '/test.png' },
    { name: 'Node.js', icon: '/node-logo.png' },
    { name: 'Python', icon: 'https://cdn.jsdelivr.net/npm/programming-languages-logos@0.0.3/src/python/python.png' },
    { name: 'Git', icon: 'https://cdn3.iconfinder.com/data/icons/social-media-2169/24/social_media_social_media_logo_git-512.png' },
    { name: 'MongoDB', icon: '/mongodb.png' },
    { name: 'Express.js', icon: '/express-logo.png' },
    { name: 'Next.js', icon: '/nextjs.png' },
    { name: 'SQL', icon: '/sql-logo.png'},
    { name: 'LangChain', icon: '/langchain-logo.webp'},
    { name: 'Firebase', icon: '/firebase-logo.png'},
    { name: 'Snowflake', icon: '/snowflake-logo.png'}
  ];

  return (
    <section className="about" id="about">
      <div className="about-container">
        <h2 className="section-title">About</h2>
        
        <div className="about-content">
          <div className="about-text">
            <div className="profile-image">
              <img src="/profile-picture.jpg" alt="Asif Rahman" />
            </div>
            <p>
              During my time at Virginia Tech, I have been able to explore a wide range of methodologies in software 
              development, including web development, low-level system programming, graph theory, database management, 
              and machine learning and AI research. I also contributed as an undergraduate researcher, where I applied LLM code generation to optimize HPC (High Performance Computing) programs.
              <br />
              <br />
              Outside of school, I have had the opportunity to work on the development of an AI Assistant for Apptio products, an IBM Company.
            </p>
          </div>
          
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-item">
                <div className="skill-icon">
                  <img src={skill.icon} alt={skill.name} />
                </div>
                <span className="skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
