import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { FaCertificate, FaRegCheckCircle, FaAward, FaCode } from 'react-icons/fa';
import { SiCisco, SiHackerrank } from 'react-icons/si';

const CertificationsSection = forwardRef((props, ref) => {
  const certifications = [
    {
      title: 'Introduction to IoT (Internet of Things)',
      issuer: 'Cisco Networking Academy',
      badge: <SiCisco className="text-cyan-400 w-7 h-7" />,
      detail: 'Foundational concepts on connection networks, data analytics, and IoT architectures.'
    },
    {
      title: 'NASSCOM Foundation Skillup',
      issuer: 'NASSCOM Foundation',
      badge: <FaCertificate className="text-cyan-400 w-6 h-6" />,
      detail: 'Core professional development and technological foundations training.'
    },
    {
      title: 'Generative AI Courses',
      issuer: 'Simplilearn SkillUp',
      badge: <FaRegCheckCircle className="text-cyan-400 w-6 h-6" />,
      detail: 'Practical introduction to Large Language Models, prompt engineering, and generative application concepts.'
    },
    {
      title: 'Technology Job Simulation',
      issuer: 'Deloitte / Forage',
      badge: <FaCertificate className="text-cyan-400 w-6 h-6" />,
      detail: 'Hands-on project tasks mirroring real-world developer roles, system testing, and business communication.'
    },
    {
      title: 'Java (Basic) Certification',
      issuer: 'HackerRank',
      badge: <SiHackerrank className="text-emerald-500 w-6 h-6" />,
      detail: 'Verified proficiency in core Java programming concepts, object-oriented parameters, and control flow.'
    }
  ];

  const achievements = [
    {
      title: '150+ Coding Problems Solved',
      category: 'Algorithmic Practice',
      description: 'Solved coding challenges on platforms like LeetCode and HackerRank, focusing on standard patterns like Two Pointers, Sliding Window, and Tree traversals.',
      icon: <FaCode className="text-cyan-400 w-6 h-6" />
    },
    {
      title: 'Strong Focus on DSA',
      category: 'Analytical Skillset',
      description: 'Daily practice of complex data structures and algorithms to build a rigorous problem-solving mindset and optimize computation speed/memory efficiency.',
      icon: <FaCertificate className="text-cyan-400 w-6 h-6" />
    },
    {
      title: '1st Prize in Volleyball Tournament',
      category: 'Sports & Team Dynamics',
      description: 'Won the first-place trophy in our college sports competition. Gained key leadership, discipline, and collaborative strategies under pressure.',
      icon: <FaAward className="text-cyan-400 w-6 h-6" />
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section ref={ref} id="certifications" className="py-20 bg-bg-dark border-t border-white/5 space-y-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">Credentials</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-sky-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="p-6 rounded-2xl bg-card-dark border border-white/5 hover:border-cyan-400/20 transition-all duration-300 flex flex-col justify-between hover:shadow-glow hover:-translate-y-0.5"
            >
              <div className="space-y-4">
                
                {/* Badge Icon Header */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center">
                    {cert.badge}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-200 text-sm sm:text-base leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                {/* Detail text */}
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {cert.detail}
                </p>

              </div>

              {/* Verified Badge Icon Footer */}
              <div className="flex justify-end pt-4 mt-2 border-t border-white/5">
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-cyan-400">
                  <FaRegCheckCircle className="w-3.5 h-3.5" />
                  Verified Credential
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Achievements Sub-Section */}
        <div className="pt-12">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-200">
              Key Achievements & Milestones
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-sky-500 mx-auto mt-3 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((ach, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-card-dark border border-white/5 hover:border-cyan-400/20 hover:shadow-glow transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-white/5 flex items-center justify-center mb-6 group-hover:bg-cyan-400/10 group-hover:border-cyan-400/20 transition-all duration-300">
                    {ach.icon}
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

      </div>
    </section>
  );
});

CertificationsSection.displayName = 'CertificationsSection';

export default CertificationsSection;
