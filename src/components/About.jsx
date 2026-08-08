import React from 'react';
import { UserCheck, GraduationCap, Brain, Code, LineChart, Cpu, CheckCircle2, Sparkles } from 'lucide-react';
import './About.css';

const About = () => {
  const highlightPills = [
    { label: 'BCA Student', subtitle: 'De Paul Institute of Science and Technology', icon: GraduationCap },
    { label: 'AI & ML Enthusiast', subtitle: 'Core Algorithms & Foundational Models', icon: Brain },
    { label: 'Programming Learner', subtitle: 'Python, Java, C++, C, HTML', icon: Code },
    { label: 'Problem Solver', subtitle: 'Algorithmic Thinking & Logic', icon: Cpu },
    { label: 'Data Analytics Learner', subtitle: 'Data Handling & Insights', icon: LineChart },
    { label: 'Software Dev Aspirant', subtitle: 'Building Solid Foundations', icon: UserCheck },
  ];

  const focusAreas = [
    'Artificial Intelligence',
    'Machine Learning',
    'Programming (Python & Java)',
    'Data Analytics',
    'Software Development',
    'Problem Solving & Logic'
  ];

  return (
    <section id="about" className="about-section">
      <div className="section-container">
        
        <div className="section-header">
          <div className="section-badge-editorial">
            <Sparkles size={14} />
            <span>QUEM SOU EU? / ABOUT ME</span>
          </div>
          <h2 className="section-title-editorial">About Lena Benny</h2>
          <p className="section-subtitle-editorial">
            Passionate computer application student building a strong technical foundation for future innovations in AI & Software Engineering.
          </p>
        </div>

        <div className="about-grid">
          
          {/* Left Column: Warm Cream Editorial Card */}
          <div className="about-cream-card glass-card-cream">
            <div className="card-top-tag">
              <span>ACADEMIC PROFILE</span>
            </div>
            
            <h3 className="about-card-heading">
              Bachelor of Computer Applications
            </h3>
            
            <p className="about-paragraph-cream">
              I am currently pursuing my <strong>Bachelor of Computer Applications (BCA)</strong> at <strong>De Paul Institute of Science and Technology, Angamaly</strong> (affiliated with <strong>Mahatma Gandhi University</strong>), currently in my <strong>2nd Year (4th Semester)</strong>.
            </p>

            <p className="about-paragraph-cream">
              As an aspiring tech professional, I am driven by curiosity and a desire to understand how intelligent systems function. My primary academic focus lies in <strong>Artificial Intelligence, Machine Learning, programming logic, data analytics, and software development</strong>.
            </p>

            <div className="focus-areas-box-cream">
              <h4 className="focus-title-cream">Core Fields of Interest</h4>
              <div className="focus-grid-cream">
                {focusAreas.map((area, index) => (
                  <div key={index} className="focus-item-cream">
                    <CheckCircle2 size={16} className="check-icon-burgundy" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Burgundy Highlight Grid */}
          <div className="about-highlights-column">
            <div className="highlights-grid">
              {highlightPills.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div key={idx} className="highlight-card-burgundy glass-card-burgundy">
                    <div className="highlight-icon-box-gold">
                      <IconComponent size={22} />
                    </div>
                    <div className="highlight-info">
                      <h4 className="highlight-label-gold">{item.label}</h4>
                      <p className="highlight-sub-cream">{item.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
