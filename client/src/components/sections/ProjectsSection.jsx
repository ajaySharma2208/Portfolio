import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { usePortfolio } from '../../context/portfolioStore';

const ProjectsSection = forwardRef((props, ref) => {
  const { portfolioData } = usePortfolio();
  const projects = portfolioData.projects || [];

  return (
    <section ref={ref} id="projects" className="py-20 bg-bg-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Featured{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">
              Projects
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-sky-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: (idx % 2) * 0.1 }}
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
                  <div>
                    {project.category && (
                      <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-400/80 block mb-1">
                        {project.category}
                      </span>
                    )}
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-200 group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-2">
                    {(project.tech || []).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 text-xs rounded-md bg-slate-900 border border-white/5 text-cyan-400 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Subpage View & Action Links */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/5">
                  <Link
                    to={project.link || `/projects/${project.id}`}
                    className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-bold transition-colors text-sm group-hover:underline cursor-pointer pt-2"
                  >
                    View Project Details
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <div className="flex items-center gap-3 pt-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-cyan-400 transition-colors"
                      >
                        <FaGithub size={14} />
                        Code
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 hover:bg-cyan-500/20 text-xs font-semibold transition-all"
                      >
                        <FaExternalLinkAlt size={10} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

ProjectsSection.displayName = 'ProjectsSection';

export default ProjectsSection;
