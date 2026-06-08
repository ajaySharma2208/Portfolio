import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineAcademicCap } from 'react-icons/hi';

const EducationSection = forwardRef((props, ref) => {
  const educationData = [
    {
      degree: 'Bachelor of Technology (Computer Science & Engineering)',
      school: 'Bansal College of Engineering, Mandideep (RGPV)',
      duration: '2023 - 2027',
      score: 'CGPA: 7.44 / 10 (Current)',
      description: 'Gaining a solid foundation in Computer Science core topics including Data Structures & Algorithms, OOP, Database Management Systems, and Web Application Development.'
    },
    {
      degree: 'Higher Secondary School (Class 12)',
      school: 'Madhya Pradesh State Board',
      duration: '2022 - 2023',
      score: 'Percentage: 74.8%',
      description: 'Focused studies in Physics, Chemistry, and Mathematics (PCM).'
    },
    {
      degree: 'High School (Class 10)',
      school: 'Madhya Pradesh State Board',
      duration: '2020 - 2021',
      score: 'Percentage: 68.2%',
      description: 'Studied General Science, Mathematics, Social Sciences, and languages.'
    }
  ];

  return (
    <section ref={ref} id="education" className="py-20 bg-bg-dark border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Academic <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">History</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-sky-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Timeline container */}
        <div className="relative border-l border-white/10 ml-4 md:ml-8 space-y-12">
          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Glowing node point on timeline */}
              <span className="absolute -left-[17px] top-1.5 flex h-8 h-8 w-8 items-center justify-center rounded-full bg-slate-900 border-2 border-cyan-400 shadow-glow">
                <HiOutlineAcademicCap className="text-cyan-400 w-4 h-4" />
              </span>

              {/* Card content */}
              <div className="p-6 rounded-2xl bg-card-dark border border-white/5 hover:border-cyan-400/20 hover:shadow-glow transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-200">
                    {edu.degree}
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider w-fit">
                    {edu.duration}
                  </span>
                </div>
                
                <h4 className="text-sm font-semibold text-slate-400 mb-2">
                  {edu.school}
                </h4>

                <div className="text-sm text-cyan-400 font-mono font-semibold mb-3">
                  {edu.score}
                </div>

                <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                  {edu.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
});

EducationSection.displayName = 'EducationSection';

export default EducationSection;
