import React from 'react';
import { Download, ArrowRight, Sparkles, Terminal, Cpu, Database } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-accent"></div>
      
      <div className="hero-container">
        
        {/* Left Editorial Content */}
        <div className="hero-content">
          <div className="hero-badge-pill">
            <Sparkles size={14} className="sparkle-gold" />
            <span>Aspiring AI & Machine Learning Developer</span>
          </div>

          <h1 className="hero-title-editorial">
            Hi, I'm <span className="gradient-text-gold">Lena Benny</span>
          </h1>

          <h2 className="hero-subtitle">
            BCA Student <span className="subtitle-sep">✦</span> Aspiring AI & ML Enthusiast
          </h2>

          <p className="hero-bio">
            I am an enthusiastic BCA student with a keen interest in Artificial Intelligence and Machine Learning, eager to gain hands-on experience while applying programming, data analysis, and problem-solving skills to real-world projects.
          </p>

          <div className="hero-actions-row">
            <button 
              onClick={() => handleScrollTo('skills')} 
              className="btn-gold"
            >
              View My Skills <ArrowRight size={18} />
            </button>
            
            <button 
              onClick={() => handleScrollTo('contact')} 
              className="btn-burgundy-outline"
            >
              Contact Me
            </button>

            <a 
              href="/resume/Lena_Benny_Resume.pdf" 
              download="Lena_Benny_Resume.pdf"
              className="btn-burgundy-outline btn-resume"
              aria-label="Download Lena Benny Resume PDF"
            >
              <Download size={18} /> Download Resume
            </a>
          </div>

          {/* Quick Highlight Stats Row */}
          <div className="hero-stats-strip">
            <div className="stat-pill">
              <span className="stat-value">BCA</span>
              <span className="stat-label">2nd Yr | 4th Sem</span>
            </div>
            <div className="stat-divider">✦</div>
            <div className="stat-pill">
              <span className="stat-value">DIST</span>
              <span className="stat-label">MG University</span>
            </div>
            <div className="stat-divider">✦</div>
            <div className="stat-pill">
              <span className="stat-value">AI / ML</span>
              <span className="stat-label">Python & Java</span>
            </div>
          </div>
        </div>

        {/* Right Photo Column with Arch Frame */}
        <div className="hero-photo-wrapper">
          <div className="arch-photo-container">
            <div className="arch-frame">
              <img 
                src="/lena_photo.jpg" 
                alt="Lena Benny - BCA Student & AI/ML Enthusiast" 
                className="arch-image"
              />
            </div>

            {/* Floating Editorial Badges */}
            <div className="editorial-floating-badge badge-top">
              <Cpu size={15} className="gold-icon" />
              <span>AI & ML Focus</span>
            </div>

            <div className="editorial-floating-badge badge-bottom">
              <Terminal size={15} className="gold-icon" />
              <span>Python & Java Learner</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
