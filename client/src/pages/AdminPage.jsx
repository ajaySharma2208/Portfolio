import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Toaster, toast } from 'react-hot-toast';
import {
  FaTachometerAlt,
  FaHome,
  FaUserAlt,
  FaTools,
  FaBriefcase,
  FaFolderOpen,
  FaGraduationCap,
  FaCertificate,
  FaEnvelope,
  FaInbox,
  FaSignOutAlt,
  FaExternalLinkAlt,
  FaBars,
  FaTimes,
  FaExclamationTriangle,
  FaDatabase,
} from 'react-icons/fa';
import { usePortfolio } from '../context/portfolioStore';
import {
  api,
  getAuthToken,
  setAuthSession,
  clearAuthSession,
  getAuthUsername,
} from '../services/api';
import AdminLogin from '../components/admin/AdminLogin';
import AdminOverview from '../components/admin/AdminOverview';
import HeroEditor from '../components/admin/HeroEditor';
import AboutEditor from '../components/admin/AboutEditor';
import SkillsEditor from '../components/admin/SkillsEditor';
import ExperienceEditor from '../components/admin/ExperienceEditor';
import ProjectsEditor from '../components/admin/ProjectsEditor';
import EducationEditor from '../components/admin/EducationEditor';
import CredentialsEditor from '../components/admin/CredentialsEditor';
import ContactFooterEditor from '../components/admin/ContactFooterEditor';
import MessagesEditor from '../components/admin/MessagesEditor';

const AdminPage = () => {
  const {
    portfolioData,
    storageError,
    syncError,
    dbStatus,
    isSyncing,
    syncVersion,
    refreshFromBackend,
  } = usePortfolio();
  const [isAuthenticated, setIsAuthenticated] = useState(
    () =>
      Boolean(getAuthToken()) ||
      sessionStorage.getItem('isAdminAuthenticated') === 'true'
  );
  const [loggingIn, setLoggingIn] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogin = async (username, password) => {
    setLoggingIn(true);
    try {
      const res = await api.login(username, password);
      setAuthSession(res.token, res.username);
      sessionStorage.setItem('isAdminAuthenticated', 'true');
      setIsAuthenticated(true);
      await refreshFromBackend();
      toast.success(`Welcome back, ${res.username}! (MongoDB Connected)`);
    } catch (err) {
      // Fallback if backend server isn't running yet (status undefined = network error)
      if (!err.status && username === 'ajay_sharma' && password === 'Ajay@6232') {
        sessionStorage.setItem('isAdminAuthenticated', 'true');
        setIsAuthenticated(true);
        toast('Backend server offline — running in local cache mode', { icon: '⚠️' });
      } else {
        toast.error(err.message || 'Invalid Username or Password');
      }
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    clearAuthSession();
    setIsAuthenticated(false);
    toast.success('Logged out successfully');
  };

  const totalSkills = portfolioData.skills.reduce(
    (sum, cat) => sum + (cat.skills ? cat.skills.length : 0),
    0
  );

  const navTabs = [
    { id: 'overview', label: 'Overview', icon: <FaTachometerAlt size={15} /> },
    { id: 'messages', label: 'Messages Inbox', icon: <FaInbox size={14} /> },
    { id: 'hero', label: 'Hero & Resume', icon: <FaHome size={15} /> },
    { id: 'about', label: 'About & Soft Skills', icon: <FaUserAlt size={14} /> },
    { id: 'skills', label: 'Skills', icon: <FaTools size={14} />, badge: totalSkills },
    {
      id: 'experience',
      label: 'Experience',
      icon: <FaBriefcase size={14} />,
      badge: portfolioData.experience.length,
    },
    {
      id: 'projects',
      label: 'Projects',
      icon: <FaFolderOpen size={14} />,
      badge: portfolioData.projects.length,
    },
    {
      id: 'education',
      label: 'Education',
      icon: <FaGraduationCap size={15} />,
      badge: portfolioData.education.length,
    },
    {
      id: 'credentials',
      label: 'Certs & Awards',
      icon: <FaCertificate size={14} />,
      badge: portfolioData.certifications.length + portfolioData.achievements.length,
    },
    { id: 'contact', label: 'Contact & Footer', icon: <FaEnvelope size={14} /> },
  ];

  const renderActiveEditor = () => {
    switch (activeTab) {
      case 'overview':
        return <AdminOverview key={`overview-${syncVersion}`} onSelectTab={setActiveTab} />;
      case 'messages':
        return <MessagesEditor key={`messages-${syncVersion}`} />;
      case 'hero':
        return <HeroEditor key={`hero-${syncVersion}`} />;
      case 'about':
        return <AboutEditor key={`about-${syncVersion}`} />;
      case 'skills':
        return <SkillsEditor key={`skills-${syncVersion}`} />;
      case 'experience':
        return <ExperienceEditor key={`exp-${syncVersion}`} />;
      case 'projects':
        return <ProjectsEditor key={`proj-${syncVersion}`} />;
      case 'education':
        return <EducationEditor key={`edu-${syncVersion}`} />;
      case 'credentials':
        return <CredentialsEditor key={`cred-${syncVersion}`} />;
      case 'contact':
        return <ContactFooterEditor key={`contact-${syncVersion}`} />;
      default:
        return <AdminOverview key={`overview-${syncVersion}`} onSelectTab={setActiveTab} />;
    }
  };

  if (!isAuthenticated) {
    return (
      <>
        <Toaster position="top-right" />
        <AdminLogin onLogin={handleLogin} isLoading={loggingIn} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-bg-dark text-white flex flex-col lg:flex-row">
      <Toaster position="top-right" />

      {/* Mobile Top Header */}
      <div className="lg:hidden sticky top-0 z-40 bg-[#0b1120] border-b border-white/10 px-4 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg bg-slate-900 border border-white/10 text-slate-300 hover:text-cyan-400"
            aria-label="Toggle Sidebar"
          >
            {sidebarOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
          </button>
          <span className="font-bold text-base tracking-wide">
            Portfolio <span className="text-cyan-400">Admin</span>
          </span>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold"
        >
          Live Site <FaExternalLinkAlt size={10} />
        </Link>
      </div>

      {/* Sidebar Overlay on Mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-68 flex-shrink-0 bg-[#0b1120] border-r border-white/10 flex flex-col justify-between transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 space-y-6 overflow-y-auto">
          {/* Admin Brand + DB Status */}
          <div className="border-b border-white/10 pb-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-lg font-extrabold tracking-wide">
                  Portfolio <span className="text-cyan-400">CMS</span>
                </h1>
                <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                  Signed in as {getAuthUsername()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden text-slate-400 hover:text-white"
              >
                <FaTimes size={18} />
              </button>
            </div>

            <div
              className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-lg text-[11px] font-mono border w-full ${
                dbStatus === 'connected'
                  ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400'
                  : dbStatus === 'connecting'
                    ? 'bg-sky-500/10 border-sky-500/25 text-sky-400'
                    : 'bg-amber-500/10 border-amber-500/25 text-amber-300'
              }`}
            >
              <FaDatabase size={10} />
              <span>
                {isSyncing
                  ? 'Syncing to MongoDB...'
                  : dbStatus === 'connected'
                    ? 'MongoDB Connected'
                    : dbStatus === 'connecting'
                      ? 'Connecting Backend...'
                      : 'Offline (Local Cache)'}
              </span>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="space-y-1.5">
            {navTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSidebarOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-sky-500/10 text-cyan-300 border border-cyan-400/30 shadow-glow'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className={isActive ? 'text-cyan-400' : 'text-slate-500'}>
                      {tab.icon}
                    </span>
                    {tab.label}
                  </span>
                  {typeof tab.badge === 'number' && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                        isActive
                          ? 'bg-cyan-400/20 text-cyan-300'
                          : 'bg-slate-900 text-slate-500'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-white/10 space-y-2.5">
          <Link
            to="/"
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-wider transition-all"
          >
            <FaExternalLinkAlt size={11} />
            View Live Portfolio
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-rose-500/10 border border-white/10 hover:border-rose-500/30 text-slate-300 hover:text-rose-400 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
          >
            <FaSignOutAlt size={13} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow min-w-0 p-4 sm:p-8 lg:p-10">
        <div className="max-w-6xl mx-auto space-y-6">
          {syncError && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-400/30 text-rose-300 flex items-center gap-3 text-sm">
              <FaExclamationTriangle className="flex-shrink-0" />
              <span>MongoDB Sync Error: {syncError}</span>
            </div>
          )}

          {storageError && (
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-300 flex items-center gap-3 text-sm">
              <FaExclamationTriangle className="flex-shrink-0" />
              <span>{storageError}</span>
            </div>
          )}

          {dbStatus === 'connected' && !getAuthToken() && (
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-300 flex flex-wrap items-center justify-between gap-3 text-sm">
              <div className="flex items-center gap-3">
                <FaExclamationTriangle className="flex-shrink-0" />
                <span>
                  Local session active without JWT token — Logout and Sign In again to save edits to MongoDB.
                </span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 text-amber-200 text-xs font-bold cursor-pointer"
              >
                Re-Login Now
              </button>
            </div>
          )}

          <div className="p-5 sm:p-8 rounded-3xl bg-card-dark/70 border border-white/5 shadow-2xl">
            {renderActiveEditor()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminPage;
