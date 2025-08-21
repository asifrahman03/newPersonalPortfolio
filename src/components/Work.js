import React from 'react';
import './Work.css';

const Work = () => {
  const workExperience = [
    {
      company: "IBM",
      position: "Software Engineer Intern",
      duration: "May 2025 - August 2025",
      description: "Co-led development of AI Assistant for Apptio's Data Science Team.",
      technologies: ["Python", "pandas", "AWS Bedrock", "Snowflake", "LangChain"],
      achievements: [
        "Analyzed cross-contamination of document sources for an AI assistant, identifying data quality issues across enterprise platforms",
        "Utilized SQL and Snowflake to extract and process large-scale datasets, enabling comprehensive analysis of document source integrity",
        "Developed Python scripts using pandas to quantify cross-contamination levels between Cloudability and ApptioOne platforms, improving data accuracy assessment capabilities",
        "Analyzed chunk sizing configurations to optimize RAG performance while preserving URL metadata in chunks to maintain traceability to original content sources",
        "Enhanced data retrieval system with contextual retrieval by Anthropic techniques to improve chunk quality and semantic coherence for AI assistant responses, resulting in better context-aware information extraction",
        "Deployed prompt caching optimization to improve system eﬃciency, reducing query processing time by 14% and enhancing overall AI assistant performance through intelligent cache management"
      ]
    },
    {
      company: "BURGS - Broadening Undergraduate Research Groups",
      position: "Undergraduate Researcher",
      duration: "September 2024 - Present",
      description: "Develop AI Agent to auto-generate HPC Code underneath Dr. Dimitrios Nikolopolous.",
      technologies: ["Python", "MySQL", "Anthropic", "OpenAI", "LangChain"],
      achievements: [
        "Developing an LLM agent to generate eﬃcient parallel versions of critical code using Langchain and Huggingface, achieving a 30.9% improvement in matrix multiplication performance for torch.matmul and 14.6% improvement over Claude 3.5 Sonnet",
        "Implementing progressive optimizations including parallelization, vectorization, and other techniques for 40% greater speed",
        "Integrated agent system utilizing web search tool to automatically search through ACM, arXiv, and IEEE papers, implementing research-based optimizations that achieved 20% performance gains over baseline implementations"
      ]
    },
    {
      company: "PEARL - Performance Engineering for Emerging Architectures Laboratory",
      position: "Undergraduate Research Assistant",
      duration: "January 2024 - May 2024",
      description: "Analyzed various ONNX runtime models for scalability.",
      technologies: ["Python", "Juypter Notebook", "MySQL"],
      achievements: [
        "Measured neural network model eﬃciency utilizing ONNX runtime-optimized model for 10% greater scalability",
        "Designed increased scalability of neural network models for usage in ARM and RISC-V processors",
        "Optimized MySQL database queries, reducing page load times by 15% and enhancing application performance"
      ]
    }
  ];

  return (
    <section className="work" id="work">
      <div className="work-container">
        <h2 className="section-title">Work Experience</h2>
        
        <div className="timeline">
          {workExperience.map((job, index) => (
            <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="timeline-marker">
                <div className="marker-dot"></div>
                <div className="marker-line"></div>
              </div>
              
              <div className="timeline-content">
                <div className="job-header">
                  <h3 className="job-title">{job.position}</h3>
                  <h4 className="company-name">{job.company}</h4>
                  <span className="job-duration">{job.duration}</span>
                </div>
                
                <p className="job-description">{job.description}</p>
                
                <div className="job-technologies">
                  <h5>Technologies Used:</h5>
                  <div className="tech-tags">
                    {job.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
                
                <div className="job-achievements">
                  <h5>Key Achievements:</h5>
                  <ul className="achievements-list">
                    {job.achievements.map((achievement, achievementIndex) => (
                      <li key={achievementIndex} className="achievement-item">
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
