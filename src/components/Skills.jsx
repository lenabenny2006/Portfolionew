import React from 'react';
import { Code, Brain, Cpu, Wrench, Users, Sparkles } from 'lucide-react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code,
      skills: [
        { name: 'Python', tag: 'Core Language' },
        { name: 'Java', tag: 'OOP Focus' },
        { name: 'C++', tag: 'System / Logic' },
        { name: 'C', tag: 'Fundamentals' },
        { name: 'HTML', tag: 'Web Markup' },
      ],
    },
    {
      title: 'AI & Machine Learning',
      icon: Brain,
      skills: [
        { name: 'Basic AI Concepts', tag: 'Foundational Theory' },
        { name: 'Machine Learning Fundamentals', tag: 'Core Concepts' },
      ],
    },
    {
      title: 'Core Concepts & Analytical Skills',
      icon: Cpu,
      skills: [
        { name: 'Programming Logic', tag: 'Algorithmic Thinking' },
        { name: 'Data Structures', tag: 'Data Organization' },
        { name: 'Data Handling', tag: 'Processing Data' },
        { name: 'Problem Solving', tag: 'Analytical Logic' },
        { name: 'Information Technology', tag: 'IT Fundamentals' },
        { name: 'Data Analytics', tag: 'Exploration' },
        { name: 'Software Development', tag: 'SDLC Basics' },
      ],
    },
    {
      title: 'Tools & Software',
      icon: Wrench,
      skills: [
        { name: 'Microsoft Excel', tag: 'Spreadsheet & Data' },
      ],
    },
    {
      title: 'Soft Skills & Attributes',
      icon: Users,
      skills: [
        { name: 'Willingness to Learn', tag: 'Adaptable' },
        { name: 'Communication Skills', tag: 'Effective & Clear' },
        { name: 'Time Management', tag: 'Organized' },
        { name: 'Teamwork', tag: 'Collaborative' },
      ],
    },
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        
        <div className="section-header">
          <div className="section-badge-editorial">
            <Sparkles size={14} />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="section-title-editorial">Skills & Proficiencies</h2>
          <p className="section-subtitle-editorial">
            A structured breakdown of my programming languages, AI/ML concepts, core technical principles, and soft skills.
          </p>
        </div>

        <div className="skills-categories-grid">
          {skillCategories.map((category, idx) => {
            const CategoryIcon = category.icon;
            const isCream = idx % 2 === 1; // Alternate cream card aesthetic
            return (
              <div key={idx} className={`skill-category-card ${isCream ? 'glass-card-cream' : 'glass-card-burgundy'}`}>
                
                <div className="category-header-editorial">
                  <div className={`category-icon-box-editorial ${isCream ? 'icon-burgundy' : 'icon-gold'}`}>
                    <CategoryIcon size={22} />
                  </div>
                  <h3 className={`category-title-editorial ${isCream ? 'text-burgundy' : 'text-gold'}`}>
                    {category.title}
                  </h3>
                </div>

                <div className="skills-badges-wrapper">
                  {category.skills.map((skill, sIdx) => (
                    <div key={sIdx} className={`skill-badge-editorial ${isCream ? 'badge-cream-theme' : 'badge-burgundy-theme'}`}>
                      <span className="badge-sparkle">✦</span>
                      <div className="skill-text-editorial">
                        <span className="skill-name-editorial">{skill.name}</span>
                        {skill.tag && <span className="skill-tag-editorial">{skill.tag}</span>}
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;
