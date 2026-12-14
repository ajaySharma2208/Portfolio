import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import { motion } from 'framer-motion';
import resumePdf from '../../assets/Ajay_Sharma_Resume.pdf';
import { usePortfolio } from '../../context/portfolioStore';

const HeroSection = forwardRef((props, ref) => {
  const { portfolioData } = usePortfolio();
  const { hero } = portfolioData;

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = hero.resumeDataUrl || resumePdf;
    link.download = hero.resumeFileName || 'Ajay_Sharma_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-[85vh] flex items-center justify-center pt-8 overflow-hidden bg-bg-dark"
    >
      {/* Background glowing circles */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-primary/10 rounded-full filter blur-[80px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-secondary/15 rounded-full filter blur-[100px] pointer-events-none"></div>

      {/* Background grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Text & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 text-left space-y-6"
          >
            {hero.badgeText && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-cyan-400 text-xs font-semibold uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                {hero.badgeText}
              </div>
            )}

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
              <span className="block text-slate-300 text-2xl sm:text-3xl font-medium mb-1">
                {hero.greeting}
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400 text-glow">
                {hero.name}
              </span>
            </h1>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-300">
              {hero.headline}
            </h2>

            <p className="text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed">
              {hero.description}
            </p>

            {/* Social Icons */}
            <div className="flex flex-wrap gap-4 items-center pt-2">
              {hero.githubUrl && (
                <a
                  href={hero.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-lg bg-card-dark border border-white/5 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-all hover:-translate-y-1"
                  aria-label="GitHub Profile"
                >
                  <FaGithub size={20} />
                </a>
              )}
              {hero.linkedinUrl && (
                <a
                  href={hero.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-lg bg-card-dark border border-white/5 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-all hover:-translate-y-1"
                  aria-label="LinkedIn Profile"
                >
                  <FaLinkedin size={20} />
                </a>
              )}
              {hero.email && (
                <a
                  href={`mailto:${hero.email}`}
                  className="w-11 h-11 rounded-lg bg-card-dark border border-white/5 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-all hover:-translate-y-1"
                  aria-label="Email"
                >
                  <FaEnvelope size={20} />
                </a>
              )}
              {hero.phone && (
                <a
                  href={`tel:${hero.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 px-3.5 h-11 rounded-lg bg-card-dark border border-white/5 text-xs text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 font-mono transition-all hover:-translate-y-1"
                >
                  <FaPhoneAlt size={12} className="text-cyan-400" />
                  {hero.phone}
                </a>
              )}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/projects"
                className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white px-6 py-3 rounded-xl font-bold shadow-glow hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-0.5 group cursor-pointer"
              >
                View Projects
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/contact"
                className="flex items-center gap-2 bg-card-dark hover:bg-slate-800 text-white border border-white/10 hover:border-cyan-400/30 px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                Contact Me
              </Link>

              <button
                onClick={handleDownloadResume}
                className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 px-4 py-3 rounded-xl font-bold transition-colors text-sm hover:underline cursor-pointer"
              >
                <FiDownload />
                Download Resume
              </button>
            </div>
          </motion.div>

          {/* Right Column: Premium Code Graphic (Mock IDE) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 w-full max-w-lg mx-auto"
          >
            <div className="w-full rounded-2xl bg-card-dark border border-white/10 shadow-2xl overflow-hidden glassmorphism shadow-cyan-950/20">
              {/* Window Header */}
              <div className="bg-slate-900/60 px-4 py-3 flex items-center justify-between border-b border-white/5">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                </div>
                <div className="text-xs font-mono text-slate-400">developer_dna.json</div>
                <div className="w-12"></div>
              </div>

              {/* Code Area */}
              <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto text-slate-300 select-none">
                <pre className="text-xs sm:text-sm">
                  <code className="block">
                    <span className="text-pink-400">const</span>{' '}
                    <span className="text-sky-300">developer</span>{' '}
                    <span className="text-pink-400">=</span>{' '}
                    <span className="text-yellow-300">{hero.codeSnippet}</span>
                    <span className="text-slate-400">;</span>
                  </code>
                </pre>
              </div>

              {/* Status bar */}
              <div className="bg-slate-950/40 px-4 py-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>UTF-8</span>
                <span>JSON</span>
                <span>Ln 8, Col 2</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
});

HeroSection.displayName = 'HeroSection';

export default HeroSection;
