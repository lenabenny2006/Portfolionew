import React from 'react';
import { GraduationCap, Calendar, MapPin, Building2, CheckCircle2, Award, Sparkles } from 'lucide-react';
import './Education.css';

const Education = () => {
  return (
    <section id="education" className="education-section">
      <div className="section-container">
        
        <div className="section-header">
          <div className="section-badge-editorial">
            <Sparkles size={14} />
            <span>ACADEMIC JOURNEY</span>
          </div>
          <h2 className="section-title-editorial">Education & Qualifications</h2>
          <p className="section-subtitle-editorial">
            Formal computer applications degree and academic background.
          </p>
        </div>

        <div className="education-timeline-container">
          <div className="timeline-line-gold"></div>

          <div className="timeline-item-editorial">
            
            <div className="timeline-marker-gold">
              <GraduationCap size={20} />
            </div>

            <div className="timeline-content-editorial glass-card-cream">
              
              <div className="edu-card-header-editorial">
                <div>
                  <span className="edu-tag-gold">CURRENT ENROLLMENT</span>
                  <h3 className="edu-degree-editorial">Bachelor of Computer Applications (BCA)</h3>
                </div>
                <div className="edu-date-badge-gold">
                  <Calendar size={15} />
                  <span>2024 – Present</span>
                </div>
              </div>

              <div className="edu-meta-grid-editorial">
                <div className="edu-meta-item">
                  <Building2 size={16} className="meta-icon-burgundy" />
                  <div>
                    <span className="meta-label-burgundy">INSTITUTION</span>
                    <p className="meta-value-burgundy">De Paul Institute of Science and Technology (DIST)</p>
                  </div>
                </div>

                <div className="edu-meta-item">
                  <Award size={16} className="meta-icon-burgundy" />
                  <div>
                    <span className="meta-label-burgundy">AFFILIATED UNIVERSITY</span>
                    <p className="meta-value-burgundy">Mahatma Gandhi University (MG University)</p>
                  </div>
                </div>

                <div className="edu-meta-item">
                  <MapPin size={16} className="meta-icon-burgundy" />
                  <div>
                    <span className="meta-label-burgundy">LOCATION</span>
                    <p className="meta-value-burgundy">Angamaly, Kerala, India</p>
                  </div>
                </div>
              </div>

              <div className="edu-status-box-burgundy">
                <div className="status-indicator">
                  <span className="pulse-dot-gold"></span>
                  <span className="status-text-burgundy"><strong>Current Academic Status:</strong> 2nd Year | 4th Semester</span>
                </div>
              </div>

              <div className="edu-highlights-editorial">
                <h4 className="highlights-title-burgundy">Key Academic Focus:</h4>
                <ul className="highlights-list-burgundy">
                  <li><CheckCircle2 size={15} className="check-burgundy" /> Fundamentals of Programming & Data Structures</li>
                  <li><CheckCircle2 size={15} className="check-burgundy" /> Artificial Intelligence & Machine Learning Concepts</li>
                  <li><CheckCircle2 size={15} className="check-burgundy" /> Object-Oriented Software Engineering (Java / C++)</li>
                  <li><CheckCircle2 size={15} className="check-burgundy" /> Database Systems & Information Technology</li>
                </ul>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;
