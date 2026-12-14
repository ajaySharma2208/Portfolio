import { useState } from 'react';
import { toast } from 'react-hot-toast';
import {
  FaFolderOpen,
  FaGraduationCap,
  FaCertificate,
  FaBriefcase,
  FaTools,
  FaDownload,
  FaUpload,
  FaRedo,
  FaEye,
  FaEyeSlash,
  FaEdit,
  FaKey,
} from 'react-icons/fa';
import { usePortfolio } from '../../context/portfolioStore';
import { api, getAuthToken } from '../../services/api';
import { SectionEditorHeader } from './AdminHelpers';
import { inputCls, labelCls } from './adminUtils';

const SECTION_LABELS = [
  { key: 'hero', label: 'Hero & Profile', tab: 'hero' },
  { key: 'about', label: 'About & Soft Skills', tab: 'about' },
  { key: 'skills', label: 'Technical Skills', tab: 'skills' },
  { key: 'experience', label: 'Work Experience', tab: 'experience' },
  { key: 'projects', label: 'Featured Projects', tab: 'projects' },
  { key: 'education', label: 'Academic History', tab: 'education' },
  { key: 'certifications', label: 'Certifications & Achievements', tab: 'credentials' },
  { key: 'contact', label: 'Contact Section', tab: 'contact' },
];

const AdminOverview = ({ onSelectTab }) => {
  const { portfolioData, updateSection, resetAll, importPortfolioData, dbStatus } =
    usePortfolio();
  const { sectionVisibility } = portfolioData;

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [changingPass, setChangingPass] = useState(false);

  const totalSkills = portfolioData.skills.reduce(
    (sum, cat) => sum + (cat.skills ? cat.skills.length : 0),
    0
  );

  const statCards = [
    {
      label: 'Projects',
      count: portfolioData.projects.length,
      icon: <FaFolderOpen className="text-cyan-400 w-5 h-5" />,
      tab: 'projects',
    },
    {
      label: 'Skills',
      count: totalSkills,
      icon: <FaTools className="text-sky-400 w-5 h-5" />,
      tab: 'skills',
    },
    {
      label: 'Education',
      count: portfolioData.education.length,
      icon: <FaGraduationCap className="text-emerald-400 w-5 h-5" />,
      tab: 'education',
    },
    {
      label: 'Experience',
      count: portfolioData.experience.length,
      icon: <FaBriefcase className="text-amber-400 w-5 h-5" />,
      tab: 'experience',
    },
    {
      label: 'Credentials',
      count: portfolioData.certifications.length + portfolioData.achievements.length,
      icon: <FaCertificate className="text-purple-400 w-5 h-5" />,
      tab: 'credentials',
    },
  ];

  const toggleVisibility = (key) => {
    const next = { ...sectionVisibility, [key]: !(sectionVisibility[key] !== false) };
    updateSection('sectionVisibility', next);
    toast.success('Section visibility updated');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(portfolioData, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Portfolio JSON backup downloaded!');
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        importPortfolioData(parsed);
        toast.success('Portfolio data imported successfully!');
      } catch {
        toast.error('Invalid JSON backup file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetAll = () => {
    if (
      window.confirm(
        'Are you sure you want to reset ALL portfolio sections back to default? All custom edits will be erased.'
      )
    ) {
      resetAll();
      toast.success('Entire portfolio reset to defaults');
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!getAuthToken() || dbStatus !== 'connected') {
      toast.error('Backend MongoDB server must be connected to change password');
      return;
    }
    setChangingPass(true);
    try {
      await api.changePassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      toast.success('Admin password updated in MongoDB!');
    } catch (err) {
      toast.error(err.message || 'Failed to update password');
    } finally {
      setChangingPass(false);
    }
  };

  return (
    <div className="space-y-8">
      <SectionEditorHeader
        title="Dashboard Overview"
        subtitle="Quick summary, section visibility controls, MongoDB backup, and account security."
      />

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {statCards.map((card) => (
          <button
            key={card.label}
            type="button"
            onClick={() => onSelectTab(card.tab)}
            className="p-4 rounded-2xl bg-slate-900/70 border border-white/5 hover:border-cyan-400/30 transition-all text-left group cursor-pointer"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-slate-950 border border-white/5 flex items-center justify-center group-hover:scale-105 transition-transform">
                {card.icon}
              </div>
              <span className="text-2xl font-extrabold text-white">{card.count}</span>
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400 group-hover:text-cyan-400 transition-colors">
              {card.label}
            </div>
          </button>
        ))}
      </div>

      {/* Section Visibility & Quick Jump */}
      <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/5 space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-200">
            Portfolio Sections &amp; Visibility Control
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Show/hide any section on the live website or jump straight into editing it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {SECTION_LABELS.map((sec) => {
            const visible = sectionVisibility[sec.key] !== false;
            return (
              <div
                key={sec.key}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/70 border border-white/5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                      visible ? 'bg-emerald-400 shadow-glow' : 'bg-slate-600'
                    }`}
                  />
                  <span className="text-sm font-semibold text-slate-200 truncate">
                    {sec.label}
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleVisibility(sec.key)}
                    title={visible ? 'Hide section' : 'Show section'}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono border transition-all cursor-pointer ${
                      visible
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
                        : 'bg-slate-900 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    {visible ? <FaEye size={11} /> : <FaEyeSlash size={11} />}
                    {visible ? 'Visible' : 'Hidden'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectTab(sec.tab)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 hover:bg-cyan-500/20 transition-all cursor-pointer"
                  >
                    <FaEdit size={11} />
                    Edit
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Backup & Restore */}
      <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/5 space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-200">Backup, Restore &amp; Reset</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Edits sync automatically to MongoDB when connected (with local cache fallback). Export or import JSON backups anytime.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 text-xs font-bold transition-all cursor-pointer"
          >
            <FaDownload size={12} />
            Export JSON Backup
          </button>

          <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-white/10 text-slate-200 text-xs font-bold transition-all cursor-pointer">
            <FaUpload size={12} />
            Import JSON Backup
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleImportJson}
              className="hidden"
            />
          </label>

          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 text-xs font-bold transition-all cursor-pointer ml-auto"
          >
            <FaRedo size={12} />
            Reset Entire Portfolio
          </button>
        </div>
      </div>

      {/* Change Admin Password (MongoDB) */}
      <form
        onSubmit={handleChangePassword}
        className="p-6 rounded-2xl bg-slate-900/50 border border-white/5 space-y-4"
      >
        <div className="flex items-center gap-2">
          <FaKey className="text-cyan-400" size={14} />
          <h3 className="text-base font-bold text-slate-200">Change Admin Password</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Current Password</label>
            <input
              type="password"
              required
              className={inputCls}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
            />
          </div>
          <div>
            <label className={labelCls}>New Password (min 6 chars)</label>
            <input
              type="password"
              required
              minLength={6}
              className={inputCls}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={changingPass}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-white/10 hover:border-cyan-400/30 text-slate-200 text-xs font-bold transition-all cursor-pointer disabled:opacity-50"
        >
          <FaKey size={11} />
          {changingPass ? 'Updating...' : 'Update Password'}
        </button>
      </form>
    </div>
  );
};

export default AdminOverview;
