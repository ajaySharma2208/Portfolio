import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import SkillsSection from '../components/sections/SkillsSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import EducationSection from '../components/sections/EducationSection';
import CertificationsSection from '../components/sections/CertificationsSection';
import ContactSection from '../components/sections/ContactSection';
import { usePortfolio } from '../context/portfolioStore';

let initialPathHandled = false;

const MainPortfolio = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { portfolioData } = usePortfolio();
  const { sectionVisibility } = portfolioData;

  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);
  const experienceRef = useRef(null);
  const projectsRef = useRef(null);
  const educationRef = useRef(null);
  const certificationsRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    if (!initialPathHandled) {
      const timer = setTimeout(() => {
        initialPathHandled = true;
        if ('scrollRestoration' in window.history) {
          window.history.scrollRestoration = 'manual';
        }
        if (location.pathname !== '/') {
          window.scrollTo(0, 0);
          navigate('/', { replace: true });
        }
      }, 0);
      return () => clearTimeout(timer);
    }

    const pathToRef = {
      '/': heroRef,
      '/about': aboutRef,
      '/skills': skillsRef,
      '/experience': experienceRef,
      '/projects': projectsRef,
      '/education': educationRef,
      '/certifications': certificationsRef,
      '/contact': contactRef,
    };

    const targetRef = pathToRef[location.pathname];
    if (targetRef && targetRef.current) {
      const timer = setTimeout(() => {
        targetRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, navigate]);

  return (
    <div className="w-full">
      {sectionVisibility.hero !== false && <HeroSection ref={heroRef} />}
      {sectionVisibility.about !== false && <AboutSection ref={aboutRef} />}
      {sectionVisibility.skills !== false && <SkillsSection ref={skillsRef} />}
      {sectionVisibility.experience !== false && <ExperienceSection ref={experienceRef} />}
      {sectionVisibility.projects !== false && <ProjectsSection ref={projectsRef} />}
      {sectionVisibility.education !== false && <EducationSection ref={educationRef} />}
      {sectionVisibility.certifications !== false && (
        <CertificationsSection ref={certificationsRef} />
      )}
      {sectionVisibility.contact !== false && <ContactSection ref={contactRef} />}
    </div>
  );
};

export default MainPortfolio;
