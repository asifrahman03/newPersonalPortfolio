import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "InstaPC",
      description: "InstaPC is a cutting-edge platform that lets you instantly run multiple virtual PCs in your browser. With support for Windows, macOS, and Linux, you can effortlessly switch between operating systems from a single, user-friendly interface. Our integrated AI chatbot assists with VM configuration, ensuring you can easily set up the perfect environment for any task.",
      technologies: ["Next.js", "Docker", "TailwindCSS", "Express", "Groq"],
      image: "/instapc.png",
      link: "https://github.com/MovementGH/InstaPC"
    },
    {
      title: "MARCO: Multi-Agent Code Optimization with Real-Time Knowledge Integration for High-Performance Computing",
      description: "We present MARCO (Multi-Agent Reactive Code Optimizer), a framework that enhances LLM-generated code for high-performance computing (HPC) through a specialized multi-agent architecture.",
      technologies: ["Python", "LangChain", "Streamlit", "MySQL"],
      image: "/marco-poster.png",
      link: "https://arxiv.org/abs/2505.03906"
    },
    {
      title: "InterWork.ai",
      description: "AI Chatbot app designed to help with interview preparation and learn more about different companies interview processes. Gives in-depth explanations and has multi-language support through mentioning of language desired.",
      technologies: ["Next.js", "Groq", "Axios", "Fuse.js"],
      image: "/interwork-ai.png",
      link: "https://interview-prep-ai-nu.vercel.app/"
    }
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <h2 className="section-title">Projects</h2>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <a href={project.link} className="project-link">
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
