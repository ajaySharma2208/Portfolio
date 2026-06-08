import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineLightBulb, HiOutlineAcademicCap, HiOutlineCode, HiOutlineGlobe } from 'react-icons/hi';

const AboutSection = forwardRef((props, ref) => {
  const stats = [
    { icon: <HiOutlineAcademicCap className="text-cyan-400 w-6 h-6" />, label: 'Education', value: 'B.Tech CSE Student' },
    { icon: <HiOutlineCode className="text-cyan-400 w-6 h-6" />, label: 'Core Focus', value: 'Full Stack Development' },
    { icon: <HiOutlineLightBulb className="text-cyan-400 w-6 h-6" />, label: 'Problem Solving', value: 'Data Structures & Algos' },
    { icon: <HiOutlineGlobe className="text-cyan-400 w-6 h-6" />, label: 'Ambition', value: 'Building Scalable Apps' },
  ];

  const softSkills = [
    'Problem Solving',
    'Teamwork',
    'Time Management',
    'Adaptability',
    'Communication',
    'Continuous Learning'
  ];

  return (
    <section ref={ref} id="about" className="py-20 bg-bg-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">Me</span>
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
            <h3 className="text-2xl font-bold text-slate-200">
              Aspiring Software Developer and MERN Stack Developer
            </h3>
            
            <p className="text-slate-400 leading-relaxed text-base sm:text-lg">
              I am a Computer Science Engineering student with a strong foundation in programming, web development, and problem-solving. I enjoy building scalable applications, learning modern technologies, and continuously improving my technical skills.
            </p>
            
            <p className="text-slate-400 leading-relaxed text-base sm:text-lg">
              My learning journey is focused on creating efficient, user-friendly solutions while growing as a full-stack developer. By integrating MERN stack technologies (MongoDB, Express, React, Node.js) with standard software engineering practices and data structures, I aim to write clean, reusable, and optimized code.
            </p>

            <p className="text-slate-400 leading-relaxed text-base sm:text-lg">
              Beyond engineering, I value teamwork, discipline, and adaptability—skills reinforced through my love for volleyball, where collaboration and quick execution are key to winning.
            </p>

            {/* Soft Skills Subsection */}
            <div className="pt-4">
              <h4 className="text-lg font-semibold text-slate-300 mb-3">Soft Skills</h4>
              <div className="flex flex-wrap gap-2.5">
                {softSkills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 text-sm rounded-lg bg-card-dark border border-white/5 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/30 transition-all select-none"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Block: Developer stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-card-dark border border-white/5 hover:border-cyan-400/30 transition-all duration-300 group shadow-lg"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center mb-4 group-hover:bg-cyan-400/10 group-hover:border-cyan-400/20 transition-all">
                  {stat.icon}
                </div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest font-mono">
                  {stat.label}
                </div>
                <div className="text-base font-bold text-slate-200 mt-1">
                  {stat.value}
                </div>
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
