import React, { useState, useEffect } from 'react';
import ParticlesBackground from '../components/ParticlesBackground';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Certifications from '../components/Certifications';
import Education from '../components/Education';
import Achievements from '../components/Achievements';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import '../styles/portfolio.css';

const Portfolio = () => {
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px -20px 0px' }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio">
      <ParticlesBackground />
      <Header />
      <Hero isVisible={isVisible.hero} />
      <About isVisible={isVisible.about} />
      <Skills isVisible={isVisible.skills} />
      <Projects isVisible={isVisible.projects} />
      <Experience isVisible={isVisible.experience} />
      <Certifications isVisible={isVisible.certifications} />
      <Education isVisible={isVisible.education} />
      <Achievements isVisible={isVisible.achievements} />
      <Contact isVisible={isVisible.contact} />
      <Footer />
    </div>
  );
};

export default Portfolio;
