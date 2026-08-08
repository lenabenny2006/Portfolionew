import React from 'react';
import { Award, Sparkles, Palette, Users, BookOpen, CheckCircle } from 'lucide-react';
import './Certificates.css';

const Certificates = () => {
  const items = [
    {
      title: 'Generative AI Workshop',
      organization: 'IBM SkillsBuild',
      type: 'Technical Workshop & Certification',
      description: 'Completed hands-on Generative AI workshop covering core prompt engineering, foundation models, and AI applications.',
      icon: Sparkles,
      tag: 'AI Certificate',
    },
    {
      title: 'AI in the Creative Era',
      organization: 'Ants Clan Picture Company',
      type: 'Creative Technology Workshop',
      description: 'Participated in the "AI in the Creative Era" workshop exploring how artificial intelligence is transforming media and digital content creation.',
      icon: Palette,
      tag: 'Workshop',
    },
    {
      title: 'Leadership & Enrichment Programme',
      organization: 'Academic Institution',
      type: 'Leadership & Skill Development',
      description: 'Attended comprehensive Leadership and Enrichment Programme focusing on personal growth, team building, and professional development.',
      icon: Users,
      tag: 'Leadership',
    },
    {
      title: 'CSA Library Digitization',
      organization: 'Community / Institution',
      type: 'Volunteer Service',
      description: 'Volunteered for the Digitization of the CSA Library, contributing to digital archiving, data entry, and resource accessibility.',
      icon: BookOpen,
      tag: 'Volunteering',
    },
  ];

  return (
    <section id="certificates" className="certificates-section">
      <div className="section-container">
        
        <div className="section-header">
          <div className="section-badge-editorial">
            <Sparkles size={14} />
            <span>LEARNING & CONTRIBUTIONS</span>
          </div>
          <h2 className="section-title-editorial">Courses, Certificates & Activities</h2>
          <p className="section-subtitle-editorial">
            Workshops, specialized training programs, leadership initiatives, and community volunteer contributions.
          </p>
        </div>

        <div className="certificates-grid">
          {items.map((item, idx) => {
            const IconComponent = item.icon;
            const isCream = idx % 2 === 1;
            return (
              <div key={idx} className={`cert-card ${isCream ? 'glass-card-cream' : 'glass-card-burgundy'}`}>
                
                <div className="cert-card-top">
                  <div className={`cert-icon-wrapper-editorial ${isCream ? 'icon-burgundy' : 'icon-gold'}`}>
                    <IconComponent size={22} />
                  </div>
                  <span className={`cert-tag-editorial ${isCream ? 'tag-burgundy' : 'tag-gold'}`}>{item.tag}</span>
                </div>

                <div className="cert-card-body">
                  <h3 className={`cert-title-editorial ${isCream ? 'text-burgundy' : 'text-gold'}`}>{item.title}</h3>
                  <p className={`cert-org-editorial ${isCream ? 'text-dark-muted' : 'text-gold-sub'}`}>{item.organization}</p>
                  <span className={`cert-type-editorial ${isCream ? 'text-dark-muted' : 'text-cream-muted'}`}>{item.type}</span>
                  <p className={`cert-desc-editorial ${isCream ? 'text-dark-burgundy' : 'text-cream'}`}>{item.description}</p>
                </div>

                <div className="cert-card-footer">
                  <span className={`cert-verified-editorial ${isCream ? 'text-dark-muted' : 'text-gold-muted'}`}>
                    <CheckCircle size={14} /> Resume Verified
                  </span>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Certificates;
