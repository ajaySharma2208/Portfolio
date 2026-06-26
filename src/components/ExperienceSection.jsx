import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineBriefcase } from 'react-icons/hi';

const ExperienceSection = forwardRef((props, ref) => {
  const experiences = [
    {
      role: 'Software Developer Intern',
      company: 'Technovani',
      type: 'Paid Internship',
      duration: 'Present',
      description: 'Contributing to production-grade live projects as part of a professional developer program. Developing responsive user interfaces and dashboards, integrating RESTful APIs with database systems, and collaborating with cross-functional teams using Git-based workflows.'
    }
  ];

  return (
    <section ref={ref} id="experience" className="py-20 bg-primary/10 border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">Experience</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-sky-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Timeline container */}
        <div className="relative border-l border-white/10 ml-4 md:ml-8 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Glowing node point on timeline */}
              <span className="absolute -left-[17px] top-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 border-2 border-cyan-400 shadow-glow">
                <HiOutlineBriefcase className="text-cyan-400 w-4 h-4" />
              </span>

              {/* Card content */}
              <div className="p-6 sm:p-8 rounded-2xl bg-card-dark border border-white/5 hover:border-cyan-400/20 hover:shadow-glow transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-200">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider w-fit">
                      {exp.type}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-slate-950 border border-white/5 text-slate-400 text-xs font-semibold uppercase tracking-wider w-fit">
                      {exp.duration}
                    </span>
                  </div>
                </div>
                
                <h4 className="text-base font-semibold text-cyan-400/90 mb-4">
                  {exp.company}
                </h4>

                <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
});

ExperienceSection.displayName = 'ExperienceSection';

export default ExperienceSection;
