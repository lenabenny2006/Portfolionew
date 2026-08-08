import React from 'react';
import { Languages as LanguagesIcon, Sparkles } from 'lucide-react';
import './Languages.css';

const Languages = () => {
  const languagesList = [
    { name: 'English', tag: 'Proficient / Professional', flag: '🌐' },
    { name: 'Malayalam', tag: 'Native / Primary', flag: '🗣️' },
    { name: 'Hindi', tag: 'Conversational / Secondary', flag: '🇮🇳' },
  ];

  return (
    <section id="languages" className="languages-section">
      <div className="section-container">
        
        <div className="section-header">
          <div className="section-badge-editorial">
            <Sparkles size={14} />
            <span>COMMUNICATION</span>
          </div>
          <h2 className="section-title-editorial">Languages Spoken</h2>
          <p className="section-subtitle-editorial">
            Languages spoken and written for academic and professional communication.
          </p>
        </div>

        <div className="languages-grid">
          {languagesList.map((lang, idx) => (
            <div key={idx} className="language-card-editorial glass-card-burgundy">
              <div className="lang-flag-gold">{lang.flag}</div>
              <div className="lang-info">
                <h3 className="lang-name-gold">{lang.name}</h3>
                <span className="lang-tag-cream">{lang.tag}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Languages;
