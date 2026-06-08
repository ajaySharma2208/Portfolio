import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { 
  FaJava, FaJs, FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaGithub, FaDatabase, FaCube, FaCodeBranch, FaLaptopCode, FaTerminal
} from 'react-icons/fa';
import { 
  SiTailwindcss, SiExpress, SiMongodb, SiMysql
} from 'react-icons/si';
import { DiVisualstudio } from 'react-icons/di';

const SkillsSection = forwardRef((props, ref) => {
  const categories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Java', icon: <FaJava className="text-amber-600 w-8 h-8" /> },
        { name: 'JavaScript', icon: <FaJs className="text-yellow-400 w-8 h-8" /> }
      ]
    },
    {
      title: 'Frontend Development',
      skills: [
        { name: 'React.js', icon: <FaReact className="text-cyan-400 w-8 h-8" /> },
        { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-sky-400 w-8 h-8" /> },
        { name: 'HTML5', icon: <FaHtml5 className="text-orange-500 w-8 h-8" /> },
        { name: 'CSS3', icon: <FaCss3Alt className="text-blue-500 w-8 h-8" /> }
      ]
    },
    {
      title: 'Backend Development',
      skills: [
        { name: 'Node.js', icon: <FaNodeJs className="text-emerald-500 w-8 h-8" /> },
        { name: 'Express.js', icon: <SiExpress className="text-slate-300 w-8 h-8" /> }
      ]
    },
    {
      title: 'Databases',
      skills: [
        { name: 'MongoDB', icon: <SiMongodb className="text-green-500 w-8 h-8" /> },
        { name: 'MySQL', icon: <SiMysql className="text-sky-600 w-8 h-8" /> }
      ]
    },
    {
      title: 'Core CS Concepts',
      skills: [
        { name: 'Data Structures & Algorithms', icon: <FaCodeBranch className="text-indigo-400 w-8 h-8" /> },
        { name: 'Object-Oriented Programming', icon: <FaCube className="text-rose-400 w-8 h-8" /> },
        { name: 'DBMS', icon: <FaDatabase className="text-blue-400 w-8 h-8" /> },
        { name: 'Operating Systems', icon: <FaLaptopCode className="text-teal-400 w-8 h-8" /> }
      ]
    },
    {
      title: 'Development Tools',
      skills: [
        { name: 'VS Code', icon: <DiVisualstudio className="text-blue-500 w-8 h-8" /> },
        { name: 'GitHub', icon: <FaGithub className="text-slate-300 w-8 h-8" /> },
        { name: 'Eclipse IDE', icon: <FaTerminal className="text-indigo-500 w-8 h-8" /> }
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section ref={ref} id="skills" className="py-20 bg-bg-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-sky-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {categories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="p-6 rounded-2xl bg-card-dark border border-white/5 hover:border-cyan-400/20 hover:shadow-glow transition-all duration-300 flex flex-col"
            >
              <h3 className="text-lg font-bold text-slate-200 border-b border-white/5 pb-3 mb-4 tracking-wide">
                {category.title}
              </h3>
              
              <div className="grid grid-cols-2 gap-4 flex-grow">
                {category.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-900/50 border border-white/5 hover:bg-slate-900 hover:border-cyan-500/20 hover:scale-[1.03] transition-all duration-200"
                  >
                    <div className="mb-2 p-1 bg-bg-dark/40 rounded-lg">
                      {skill.icon}
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-slate-300 text-center">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
});

SkillsSection.displayName = 'SkillsSection';

export default SkillsSection;
