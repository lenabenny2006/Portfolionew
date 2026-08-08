import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import AcademicExperience from './components/AcademicExperience';
import Certificates from './components/Certificates';
import Languages from './components/Languages';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="portfolio-app">
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Education />
        <AcademicExperience />
        <Certificates />
        <Languages />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
