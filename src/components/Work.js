import React from 'react';
import './Work.css';

const Work = () => {
  const workExperience = [
    {
      company: "IBM",
      position: "Software Engineer Intern",
      duration: "May 2025 - August 2025",
      description: "Co-led development of AI Assistant for Apptio's Data Science Team.",
      technologies: ["Python", "SQL", "pandas", "AWS Bedrock", "Snowflake", "LangChain"],
      achievements: [
        "Improved data accuracy assessment across 1000+ documents by 25% by developing high-performance Python scripts with pandas to analyze cross-contamination patterns in large-scale enterprise AI datasets",
        "Enhanced AI assistant performance by 12% by collaborating with engineering team to design and implement RAG optimization solutions with optimized chunk sizing and URL metadata traceability",
        "Increased retrieval precision by 13.4% for production AI assistants by architecting and implementing scalable contextual retrieval backend using Anthropic techniques, AWS Bedrock, and optimized embedding strategies",
        "Reduced query processing time by 14% by implementing intelligent prompt caching solutions for production AI assistants",
        "Utilized SQL and Snowflake for large-scale data extraction and processing, enabling comprehensive analysis of document source integrity across enterprise platforms"
      ]
    },
    {
      company: "PEARL - Performance Engineering for Emerging Architectures Laboratory",
      position: "Undergraduate Researcher",
      duration: "September 2024 - May 2025",
      description: "Develop AI Agent to auto-generate HPC Code underneath Dr. Dimitrios Nikolopolous.",
      technologies: ["Python", "SQLite", "Anthropic", "OpenAI", "LangChain"],
      achievements: [
        "Achieved 14.6% average runtime reduction and 51.9% improvement on complex optimization problems by developing MARCO multi-agent framework with systematic testing, debugging, and code optimization using Python, Langchain, and Huggingface",
        "Improved system performance by 30.9% by building scalable web integration system that retrieves optimization techniques from IEEE, ACM, and arXiv APIs through collaborative development and code reviews",
        "Achieved publication (arXiv:2505.03906) by designing automated testing pipeline with benchmarking on AMD EPYC systems for robust performance validation"
      ]
    },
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
