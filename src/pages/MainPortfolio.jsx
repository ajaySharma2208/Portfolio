import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import SkillsSection from '../components/SkillsSection';
import ProjectsSection from '../components/ProjectsSection';
import EducationSection from '../components/EducationSection';
import CertificationsSection from '../components/CertificationsSection';
import ContactSection from '../components/ContactSection';

const MainPortfolio = () => {
  const location = useLocation();

  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);
  const projectsRef = useRef(null);
  const educationRef = useRef(null);
  const certificationsRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    const pathToRef = {
      '/': heroRef,
      '/about': aboutRef,
      '/skills': skillsRef,
      '/projects': projectsRef,
      '/education': educationRef,
      '/certifications': certificationsRef,
      '/contact': contactRef,
    };

    const targetRef = pathToRef[location.pathname];
    if (targetRef && targetRef.current) {
      // Use setTimeout to ensure DOM calculation has fully finished on initial load or page switch
      const timer = setTimeout(() => {
        targetRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

  return (
    <div className="w-full">
      <HeroSection ref={heroRef} />
      <AboutSection ref={aboutRef} />
      <SkillsSection ref={skillsRef} />
      <ProjectsSection ref={projectsRef} />
      <EducationSection ref={educationRef} />
      <CertificationsSection ref={certificationsRef} />
      <ContactSection ref={contactRef} />
    </div>
  );
};

export default MainPortfolio;
