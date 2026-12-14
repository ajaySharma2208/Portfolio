import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolio } from '../../context/portfolioStore';

const Navbar = () => {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { portfolioData } = usePortfolio();
  const { brand, sectionVisibility } = portfolioData;

  const allNavLinks = [
    { name: 'Home', target: '/', key: 'hero' },
    { name: 'About', target: '/about', key: 'about' },
    { name: 'Skills', target: '/skills', key: 'skills' },
    { name: 'Experience', target: '/experience', key: 'experience' },
    { name: 'Projects', target: '/projects', key: 'projects' },
    { name: 'Education', target: '/education', key: 'education' },
    { name: 'Certifications', target: '/certifications', key: 'certifications' },
    { name: 'Contact', target: '/contact', key: 'contact' },
  ];

  const navLinks = allNavLinks.filter((item) => sectionVisibility[item.key] !== false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'glassmorphism-nav py-3 shadow-lg' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex-shrink-0"
        >
          <Link
            to="/"
            className="font-bold text-xl md:text-2xl tracking-wider text-white hover:text-cyan-400 transition-colors"
          >
            {brand.logoFirst}
            <span className="text-cyan-400">{brand.logoSecond}</span>
          </Link>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-6">
          {navLinks.map((link, index) => (
            <motion.div
              key={link.target}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <NavLink
                to={link.target}
                className={({ isActive }) =>
                  `px-1 py-2 text-sm font-medium transition-all duration-200 uppercase tracking-wider hover:text-cyan-400 ${
                    isActive
                      ? 'text-cyan-400 font-semibold border-b-2 border-cyan-400 text-glow'
                      : 'text-slate-300'
                  }`
                }
              >
                {link.name}
              </NavLink>
            </motion.div>
          ))}
        </div>

        {/* Mobile menu button */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setNavOpen(!navOpen)}
            className="inline-flex items-center justify-center p-2 rounded-md text-slate-300 hover:text-cyan-400 focus:outline-none transition-colors"
            aria-label="Toggle menu"
          >
            {navOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Slidedown */}
      <AnimatePresence>
        {navOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-bg-dark border-b border-white/5 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-3 sm:px-6 flex flex-col items-center">
              {navLinks.map((link) => (
                <NavLink
                  key={link.target}
                  to={link.target}
                  onClick={() => setNavOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-md text-base font-medium uppercase tracking-wider w-full text-center transition-all ${
                      isActive
                        ? 'text-cyan-400 font-bold border-b-2 border-cyan-400'
                        : 'text-slate-300 hover:text-cyan-400'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
