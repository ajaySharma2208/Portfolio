import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaEnvelope, FaUserShield } from 'react-icons/fa';
import { usePortfolio } from '../../context/portfolioStore';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { portfolioData } = usePortfolio();
  const { brand, hero, footer } = portfolioData;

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
              {brand.footerFirst}
              <span className="text-cyan-400">{brand.footerSecond}</span>
            </Link>
            <p className="text-xs text-slate-500 mt-1 font-mono">
              {footer.roleSubtitle}
            </p>
          </div>

          {/* Center Info */}
          <div className="text-center">
            <p className="text-sm text-slate-400">
              &copy; {currentYear} {footer.copyrightName}. All Rights Reserved.
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {footer.builtWithText}
            </p>
          </div>

          {/* Socials & Admin Link */}
          <div className="flex items-center gap-3">
            {hero.githubUrl && (
              <a
                href={hero.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-cyan-400 transition-colors p-2 rounded-lg bg-card-dark border border-white/5 hover:border-cyan-400/20"
                aria-label="GitHub"
              >
                <FaGithub size={18} />
              </a>
            )}
            {hero.linkedinUrl && (
              <a
                href={hero.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-cyan-400 transition-colors p-2 rounded-lg bg-card-dark border border-white/5 hover:border-cyan-400/20"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
            )}
            {hero.email && (
              <a
                href={`mailto:${hero.email}`}
                className="text-slate-400 hover:text-cyan-400 transition-colors p-2 rounded-lg bg-card-dark border border-white/5 hover:border-cyan-400/20"
                aria-label="Email"
              >
                <FaEnvelope size={18} />
              </a>
            )}
            <Link
              to="/admin"
              className="text-slate-500 hover:text-cyan-400 transition-colors p-2 rounded-lg bg-card-dark border border-white/5 hover:border-cyan-400/20 flex items-center gap-1.5 text-xs font-mono"
              title="Open Admin Dashboard"
              aria-label="Admin Dashboard"
            >
              <FaUserShield size={16} />
              <span className="hidden sm:inline">Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
