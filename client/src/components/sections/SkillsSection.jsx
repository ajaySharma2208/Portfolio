import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/portfolioStore';
import { renderSkillIcon } from '../../utils/iconRegistry';

const SkillsSection = forwardRef((props, ref) => {
  const { portfolioData } = usePortfolio();
  const categories = portfolioData.skills || [];

  return (
    <section ref={ref} id="skills" className="py-20 bg-bg-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Technical{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">
              Skills
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            Technologies, frameworks, databases, and engineering tools I use to build scalable production applications.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-sky-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Balanced Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, idx) => {
            const skillList = category.skills || [];
            return (
              <motion.div
                key={category.id || idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.08 }}
                className="p-6 rounded-2xl bg-card-dark border border-white/5 hover:border-cyan-400/25 hover:shadow-glow transition-all duration-300 flex flex-col"
              >
                {/* Card Header */}
                <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-3.5 mb-5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 flex-shrink-0"></span>
                    <h3 className="text-base sm:text-lg font-bold text-slate-100 tracking-wide truncate">
                      {category.title}
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 bg-slate-900/80 border border-white/5 px-2 py-0.5 rounded-full flex-shrink-0">
                    {skillList.length}
                  </span>
                </div>

                {/* Compact Uniform Skill Pills (prevents tall stretched boxes & orphan gaps) */}
                <div className="flex flex-wrap gap-2.5 content-start">
                  {skillList.map((skill, sIdx) => (
                    <div
                      key={skill.id || sIdx}
                      className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-900/70 border border-white/5 hover:bg-slate-900 hover:border-cyan-400/30 hover:-translate-y-0.5 transition-all duration-200 group"
                    >
                      <span className="flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                        {renderSkillIcon(skill.iconKey, 'w-5 h-5')}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-slate-200 whitespace-nowrap">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
});

SkillsSection.displayName = 'SkillsSection';

export default SkillsSection;
