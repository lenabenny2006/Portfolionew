import React from 'react';
import { Terminal, Code2, Cpu, CheckCircle2, FileCode, Sparkles } from 'lucide-react';
import './AcademicExperience.css';

const AcademicExperience = () => {
  const experiences = [
    {
      title: 'Python Programming',
      category: 'Academic Experience / Lab Work',
      subtitle: 'Hands-on Computer Lab Coursework & Practical Exercises',
      icon: Terminal,
      theme: 'burgundy',
      topics: [
        { label: 'Control Flow & Loops', desc: 'Implementing conditional logic, for loops, and while loops for iterative algorithms.' },
        { label: 'Modular Functions', desc: 'Writing reusable Python functions with param handling and scope management.' },
        { label: 'Basic Data Structures', desc: 'Working with Python lists, tuples, dictionaries, and sets for data manipulation.' },
        { label: 'Practical Lab Exercises', desc: 'Solving real-time programming logic problems and algorithmic challenges.' },
        { label: 'Debugging & Validation', desc: 'Tracing syntax errors, logical errors, and practicing defensive programming.' },
        { label: 'Problem Solving', desc: 'Applying structured computational thinking to solve academic exercises.' },
      ],
      codeSnippet: `# Python Lab Practical Exercise
def calculate_grades(scores):
    average = sum(scores) / len(scores)
    status = "Pass" if average >= 50 else "Review Required"
    return {"avg": average, "status": status}

results = calculate_grades([85, 90, 78, 92])
print(f"Academic Result: {results}")`
    },
    {
      title: 'Java Programming',
      category: 'Academic Experience / Lab Work',
      subtitle: 'Object-Oriented Programming Lab & Structural Assignments',
      icon: Code2,
      theme: 'cream',
      topics: [
        { label: 'Object-Oriented Concepts', desc: 'Mastering core OOP paradigms including Encapsulation, Inheritance & Polymorphism.' },
        { label: 'Classes & Objects', desc: 'Designing custom class blueprints, constructors, and instantiating runtime objects.' },
        { label: 'Method Implementation', desc: 'Structuring class methods, static utilities, and method overloading.' },
        { label: 'Practical Lab Assignments', desc: 'Executing structured laboratory programs under university curriculum guidelines.' },
        { label: 'Mini Practical Exercises', desc: 'Building mini Java console programs for inventory, student systems, and calculations.' },
      ],
      codeSnippet: `// Java Lab Practical Assignment
public class StudentProfile {
    private String name = "Lena Benny";
    private String course = "BCA";

    public void displayProfile() {
        System.out.println("Student: " + name + " | Course: " + course);
    }
}`
    }
  ];

  return (
    <section id="academic-experience" className="academic-experience-section">
      <div className="section-container">
        
        <div className="section-header">
          <div className="section-badge-editorial">
            <Sparkles size={14} />
            <span>PRACTICAL LEARNING</span>
          </div>
          <h2 className="section-title-editorial">Academic Experience & Lab Work</h2>
          <p className="section-subtitle-editorial">
            Practical programming experience gained through university computer laboratory assignments, coding exercises, and coursework.
          </p>
        </div>

        <div className="experience-cards-grid">
          {experiences.map((exp, idx) => {
            const IconComponent = exp.icon;
            const isCream = exp.theme === 'cream';
            return (
              <div key={idx} className={`experience-card ${isCream ? 'glass-card-cream' : 'glass-card-burgundy'}`}>
                
                <div className="exp-card-header-editorial">
                  <div className={`exp-icon-box-editorial ${isCream ? 'icon-burgundy' : 'icon-gold'}`}>
                    <IconComponent size={24} />
                  </div>
                  <div className="exp-title-meta">
                    <span className={`exp-category-tag-editorial ${isCream ? 'tag-burgundy' : 'tag-gold'}`}>
                      {exp.category}
                    </span>
                    <h3 className={`exp-title-editorial ${isCream ? 'text-burgundy' : 'text-gold'}`}>
                      {exp.title}
                    </h3>
                    <p className={`exp-subtitle-editorial ${isCream ? 'text-dark-sub' : 'text-cream-sub'}`}>
                      {exp.subtitle}
                    </p>
                  </div>
                </div>

                <div className="exp-body">
                  <h4 className={`topics-heading-editorial ${isCream ? 'text-dark-sub' : 'text-gold'}`}>
                    Key Laboratory Focus Areas
                  </h4>
                  <div className="topics-grid">
                    {exp.topics.map((topic, tIdx) => (
                      <div key={tIdx} className={`topic-item-editorial ${isCream ? 'topic-cream' : 'topic-burgundy'}`}>
                        <CheckCircle2 size={16} className={`topic-check ${isCream ? 'check-burgundy' : 'check-gold'}`} />
                        <div>
                          <strong className="topic-label">{topic.label}</strong>
                          <p className="topic-desc">{topic.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="snippet-box-editorial">
                    <div className="snippet-header-editorial">
                      <FileCode size={14} className="snippet-icon-gold" />
                      <span>Lab Example Code Snippet</span>
                    </div>
                    <pre className="snippet-content">
                      <code>{exp.codeSnippet}</code>
                    </pre>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default AcademicExperience;
