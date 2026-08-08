import React from 'react';
import { ArrowUp } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const targetEl = document.getElementById(id);
    if (targetEl) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = targetEl.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="footer-section-editorial">
      <div className="footer-container">
        
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="footer-logo">
              <div className="brand-badge-gold">
                <span>LB</span>
              </div>
              <span className="brand-name-editorial">LENA BENNY</span>
            </a>
            <p className="footer-tagline-gold">
              BCA Student | Aspiring AI & Machine Learning Enthusiast
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer Navigation">
            <ul className="footer-links-editorial">
              <li><a href="#home" onClick={(e) => handleNavClick(e, 'home')}>Home</a></li>
              <li><a href="#about" onClick={(e) => handleNavClick(e, 'about')}>About</a></li>
              <li><a href="#skills" onClick={(e) => handleNavClick(e, 'skills')}>Skills</a></li>
              <li><a href="#education" onClick={(e) => handleNavClick(e, 'education')}>Education</a></li>
              <li><a href="#academic-experience" onClick={(e) => handleNavClick(e, 'academic-experience')}>Academic Experience</a></li>
              <li><a href="#certificates" onClick={(e) => handleNavClick(e, 'certificates')}>Courses & Certificates</a></li>
              <li><a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>Contact</a></li>
            </ul>
          </nav>

          <button 
            onClick={scrollToTop} 
            className="scroll-top-btn-gold" 
            aria-label="Scroll back to top of page"
          >
            <ArrowUp size={18} />
          </button>
        </div>

        <div className="footer-bottom">
          <p className="copyright-text-gold">
            © 2026 Lena Benny. All Rights Reserved.
          </p>
          <p className="footer-note-cream">
            Built with React & Editorial Design strictly based on verified resume credentials.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
