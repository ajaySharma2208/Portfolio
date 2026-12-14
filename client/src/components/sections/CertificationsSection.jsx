import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { FaRegCheckCircle } from 'react-icons/fa';
import { usePortfolio } from '../../context/portfolioStore';
import { renderCertIcon } from '../../utils/iconRegistry';

const CertificationsSection = forwardRef((props, ref) => {
  const { portfolioData } = usePortfolio();
  const certifications = portfolioData.certifications || [];
  const achievements = portfolioData.achievements || [];

  return (
    <section
      ref={ref}
      id="certifications"
      className="py-20 bg-bg-dark border-t border-white/5 space-y-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Professional{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">
              Credentials
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-sky-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Certifications Grid */}
        <div
          className={`grid grid-cols-1 gap-6 ${
            certifications.length === 4
              ? 'md:grid-cols-2 max-w-5xl mx-auto'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id || index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
              className="p-6 rounded-2xl bg-card-dark border border-white/5 hover:border-cyan-400/20 transition-all duration-300 flex flex-col justify-between hover:shadow-glow hover:-translate-y-0.5"
            >
              <div className="space-y-4">
                {/* Badge Icon Header */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center flex-shrink-0">
                    {renderCertIcon(cert.iconKey)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-200 text-sm sm:text-base leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">{cert.issuer}</p>
                  </div>
                </div>

                {/* Detail text */}
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{cert.detail}</p>
              </div>

              {/* Verified Badge Icon Footer */}
              <div className="flex items-center justify-between pt-4 mt-2 border-t border-white/5">
                <span className="text-[11px] font-mono text-slate-500">
                  {cert.date || ''}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-cyan-400">
                  <FaRegCheckCircle className="w-3.5 h-3.5" />
                  {cert.verifiedLabel || 'Verified Credential'}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievements Sub-Section */}
        {achievements.length > 0 && (
          <div className="pt-12">
            <div className="text-center mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-200">
                Key Achievements &amp; Milestones
              </h2>
              <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-sky-500 mx-auto mt-3 rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {achievements.map((ach, index) => (
                <motion.div
                  key={ach.id || index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  className="p-8 rounded-2xl bg-card-dark border border-white/5 hover:border-cyan-400/20 hover:shadow-glow transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-white/5 flex items-center justify-center mb-6 group-hover:bg-cyan-400/10 group-hover:border-cyan-400/20 transition-all duration-300">
                      {renderCertIcon(ach.iconKey, 'w-6 h-6')}
                    </div>

                    <span className="text-xs font-mono font-semibold text-slate-500 uppercase tracking-widest block mb-2">
                      {ach.category}
                    </span>

                    <h3 className="text-lg font-bold text-slate-200 mb-4 group-hover:text-cyan-400 transition-colors">
                      {ach.title}
                    </h3>

                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                      {ach.description}
                    </p>
                  </div>

                  <div className="w-full h-1 bg-slate-900 mt-8 group-hover:bg-cyan-400 transition-colors duration-300 rounded-full"></div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
});

CertificationsSection.displayName = 'CertificationsSection';

export default CertificationsSection;
