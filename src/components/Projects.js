import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "ramadanly - elite discipline for salah and focus",
      description: "in a world built to distract you, ramadanly acts like a digital accountability partner. when athan sounds, excuses end. your workflow hard-stops until you check: “i completed my salah and i'm returning with discipline”. Leverages geo-location and Aladhan API to get correct prayer times and athan times.",
      technologies: ["Next.js", "Typescript", "Codex", "TailwindCSS", "Rest API"],
      image: "/ramadanly.png",
      link: "https://skill-deploy-qksz95ccr3.vercel.app"
    },
    {
      title: "Agent402 - Agentic Commerce USDC to Fiat",
      description: "Agent 402 is a non-custodial platform for AI agent developers that abstracts away all of the complexities of crypto(smart contracts, token standards, delegation, onramp/offramp, gas fees - we sponsor those seamlessly) and provides an API standard to integrate us with your x402 stack in just one line of code",
      technologies: ["React", "Typescript", "Supabase", "PostgreSQL", "Cloudflare", "Privy", "Peer (zkp2p)"],
      image: "/agent402.png",
      link: "https://agent402-hackfax.pages.dev"
    },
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
                <a href={project.link} target='_blank' rel="noopener noreferrer" className="project-link">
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
