import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/portfolioStore';
import { renderAboutStatIcon } from '../../utils/iconRegistry';

const AboutSection = forwardRef((props, ref) => {
  const { portfolioData } = usePortfolio();
  const { about } = portfolioData;

  return (
    <section ref={ref} id="about" className="py-20 bg-bg-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            About{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">
              Me
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-sky-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Block: Narrative text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="text-2xl font-bold text-slate-200">{about.title}</h3>

            {about.paragraphs.map((para, idx) => (
              <p key={idx} className="text-slate-400 leading-relaxed text-base sm:text-lg">
                {para}
              </p>
            ))}

            {/* Soft Skills Subsection */}
            {about.softSkills && about.softSkills.length > 0 && (
              <div className="pt-4">
                <h4 className="text-lg font-semibold text-slate-300 mb-3">Soft Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {about.softSkills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-2.5 py-1.5 text-xs font-medium rounded-lg bg-card-dark border border-white/5 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/30 transition-all select-none whitespace-nowrap"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Block: Developer stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {about.stats.map((stat, index) => (
              <div
                key={stat.id || index}
                className="p-6 rounded-2xl bg-card-dark border border-white/5 hover:border-cyan-400/30 transition-all duration-300 group shadow-lg"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center mb-4 group-hover:bg-cyan-400/10 group-hover:border-cyan-400/20 transition-all">
                  {renderAboutStatIcon(stat.iconKey, 'w-6 h-6')}
                </div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest font-mono">
                  {stat.label}
                </div>
                <div className="text-base font-bold text-slate-200 mt-1">{stat.value}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
});

AboutSection.displayName = 'AboutSection';

export default AboutSection;
