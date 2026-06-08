import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#090d16] border-t border-white/5 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand/Logo */}
          <div className="text-center md:text-left">
            <Link
              to="/"
              className="font-bold text-lg tracking-wider text-white hover:text-cyan-400 transition-colors uppercase"
            >
              Ajay<span className="text-cyan-400">Sharma</span>
            </Link>
            <p className="text-xs text-slate-500 mt-1 font-mono">
              Aspiring Software Developer
            </p>
          </div>

          {/* Center Info */}
          <div className="text-center">
            <p className="text-sm text-slate-400">
              &copy; {currentYear} Ajay Sharma. All Rights Reserved.
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Built with passion using React.js &amp; Tailwind CSS.
            </p>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/ajaySharma2208"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-cyan-400 transition-colors p-2 rounded-lg bg-card-dark border border-white/5 hover:border-cyan-400/20"
              aria-label="GitHub"
            >
              <FaGithub size={18} />
            </a>
            <a
              href="https://linkedin.com/in/ajay-sharma-15b5a7298"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-cyan-400 transition-colors p-2 rounded-lg bg-card-dark border border-white/5 hover:border-cyan-400/20"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={18} />
            </a>
            <a
              href="mailto:as97529066@gmail.com"
              className="text-slate-400 hover:text-cyan-400 transition-colors p-2 rounded-lg bg-card-dark border border-white/5 hover:border-cyan-400/20"
              aria-label="Email"
            >
              <FaEnvelope size={18} />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
