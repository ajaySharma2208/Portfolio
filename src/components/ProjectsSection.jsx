import React, { forwardRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import bankingImg from '../assets/banking_dashboard.png';
import weatherImg from '../assets/weather_dashboard.png';

const ProjectsSection = forwardRef((props, ref) => {
  const defaultProjects = [
    {
      id: 'banking-system',
      title: 'Banking System',
      image: bankingImg,
      description:
        'Developed a desktop-based banking system for managing user accounts and transactions. Implemented balance inquiry, fund transfer, transaction management, and an interactive GUI using Java Swing.',
      tech: ['Java', 'Java Swing', 'AWT', 'File Handling'],
      link: '/projects/banking-system'
    },
    {
      id: 'weather-app',
      title: 'Weather Forecast Application',
      image: weatherImg,
      description:
        'Built a responsive weather forecasting application that fetches real-time weather information using the OpenWeather API. Users can search cities and view weather conditions based on location.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'OpenWeather API'],
      link: '/projects/weather-app'
    }
  ];

  const [customProjects, setCustomProjects] = useState([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('portfolio_custom_projects');
      if (stored) {
        setCustomProjects(JSON.parse(stored));
      }
    } catch (err) {
      console.error('Failed to load custom projects', err);
    }
  }, []);

  const projects = [...defaultProjects, ...customProjects];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section ref={ref} id="projects" className="py-20 bg-bg-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-sky-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10"
        >
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              className="group rounded-2xl bg-card-dark border border-white/5 hover:border-cyan-400/20 overflow-hidden flex flex-col shadow-2xl transition-all duration-300 hover:shadow-glow hover:-translate-y-1"
            >
              
              {/* Project Image & Overlay */}
              <div className="relative aspect-video overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card-dark to-transparent opacity-60"></div>
              </div>

              {/* Card Details */}
              <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between space-y-6">
                <div className="space-y-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-200 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 text-xs rounded-md bg-slate-900 border border-white/5 text-cyan-400 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Subpage View Link */}
                <div className="pt-2">
                  <Link
                    to={project.link}
                    className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-bold transition-colors text-sm group-hover:underline cursor-pointer"
                  >
                    View Project Details
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
});

ProjectsSection.displayName = 'ProjectsSection';

export default ProjectsSection;
