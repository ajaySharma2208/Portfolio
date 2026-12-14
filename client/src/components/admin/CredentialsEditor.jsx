import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { FaPlus, FaSave, FaTimes } from 'react-icons/fa';
import { usePortfolio } from '../../context/portfolioStore';
import { CERT_ICONS, renderCertIcon } from '../../utils/iconRegistry';
import {
  SectionEditorHeader,
  IconSelectGrid,
  ItemActionButtons,
} from './AdminHelpers';
import { moveItem, inputCls, labelCls } from './adminUtils';

const EMPTY_CERT = {
  title: '',
  issuer: '',
  date: '',
  iconKey: 'certificate',
  detail: '',
  verifiedLabel: 'Verified Credential',
};

const EMPTY_ACH = {
  title: '',
  category: '',
  description: '',
  iconKey: 'award',
};

const CredentialsEditor = () => {
  const { portfolioData, updateSection, resetSection } = usePortfolio();
  const { certifications, achievements } = portfolioData;

  const [editingCertId, setEditingCertId] = useState(null);
  const [certForm, setCertForm] = useState(EMPTY_CERT);

  const [editingAchId, setEditingAchId] = useState(null);
  const [achForm, setAchForm] = useState(EMPTY_ACH);

  // Certifications CRUD
  const handleCertSubmit = (e) => {
    e.preventDefault();
    if (!certForm.title.trim() || !certForm.issuer.trim()) {
      toast.error('Certification Title and Issuer are required');
      return;
    }

    if (editingCertId) {
      updateSection(
        'certifications',
        certifications.map((c) => (c.id === editingCertId ? { ...c, ...certForm } : c))
      );
      toast.success('Certification updated!');
    } else {
      updateSection('certifications', [
        ...certifications,
        { id: `cert-${Date.now()}`, ...certForm },
      ]);
      toast.success('Certification added!');
    }
    setEditingCertId(null);
    setCertForm(EMPTY_CERT);
  };

  const handleEditCert = (cert) => {
    setEditingCertId(cert.id);
    setCertForm({
      title: cert.title || '',
      issuer: cert.issuer || '',
      date: cert.date || '',
      iconKey: cert.iconKey || 'certificate',
      detail: cert.detail || '',
      verifiedLabel: cert.verifiedLabel || 'Verified Credential',
    });
  };

  const handleDeleteCert = (id) => {
    if (!window.confirm('Delete this certification?')) return;
    updateSection(
      'certifications',
      certifications.filter((c) => c.id !== id)
    );
    if (editingCertId === id) {
      setEditingCertId(null);
      setCertForm(EMPTY_CERT);
    }
    toast.success('Certification deleted');
  };

  // Achievements CRUD
  const handleAchSubmit = (e) => {
    e.preventDefault();
    if (!achForm.title.trim() || !achForm.category.trim()) {
      toast.error('Achievement Title and Category are required');
      return;
    }

    if (editingAchId) {
      updateSection(
        'achievements',
        achievements.map((a) => (a.id === editingAchId ? { ...a, ...achForm } : a))
      );
      toast.success('Achievement updated!');
    } else {
      updateSection('achievements', [
        ...achievements,
        { id: `ach-${Date.now()}`, ...achForm },
      ]);
      toast.success('Achievement added!');
    }
    setEditingAchId(null);
    setAchForm(EMPTY_ACH);
  };

  const handleEditAch = (ach) => {
    setEditingAchId(ach.id);
    setAchForm({
      title: ach.title || '',
      category: ach.category || '',
      description: ach.description || '',
      iconKey: ach.iconKey || 'award',
    });
  };

  const handleDeleteAch = (id) => {
    if (!window.confirm('Delete this achievement?')) return;
    updateSection(
      'achievements',
      achievements.filter((a) => a.id !== id)
    );
    if (editingAchId === id) {
      setEditingAchId(null);
      setAchForm(EMPTY_ACH);
    }
    toast.success('Achievement deleted');
  };

  const handleReset = () => {
    if (window.confirm('Reset Certifications & Achievements to defaults?')) {
      resetSection('certifications');
      resetSection('achievements');
      setEditingCertId(null);
      setCertForm(EMPTY_CERT);
      setEditingAchId(null);
      setAchForm(EMPTY_ACH);
      toast.success('Credentials reset to defaults');
    }
  };

  return (
    <div className="space-y-12">
      <SectionEditorHeader
        title="Certifications & Achievements"
        subtitle="Manage your professional certificates, badges, coding milestones, and awards."
        onReset={handleReset}
      />

      {/* Part 1: Certifications */}
      <div className="space-y-6">
        <h3 className="text-lg font-bold text-slate-100 border-l-4 border-cyan-400 pl-3">
          Certifications ({certifications.length})
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleCertSubmit}
            className="lg:col-span-5 p-5 rounded-2xl bg-slate-900/50 border border-white/10 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-cyan-400">
                {editingCertId ? 'Edit Certification' : 'Add Certification'}
              </span>
              {editingCertId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingCertId(null);
                    setCertForm(EMPTY_CERT);
                  }}
                  className="text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  <FaTimes className="inline mr-1" size={10} /> Cancel
                </button>
              )}
            </div>

            <div>
              <label className={labelCls}>Title</label>
              <input
                type="text"
                required
                className={inputCls}
                placeholder="e.g. AWS Cloud Practitioner"
                value={certForm.title}
                onChange={(e) => setCertForm({ ...certForm, title: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className={labelCls}>Issuer</label>
                <input
                  type="text"
                  required
                  className={inputCls}
                  placeholder="e.g. Cisco | NASSCOM"
                  value={certForm.issuer}
                  onChange={(e) => setCertForm({ ...certForm, issuer: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Date (Optional)</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="e.g. September 2025"
                  value={certForm.date}
                  onChange={(e) => setCertForm({ ...certForm, date: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Badge Label</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="Verified Credential"
                  value={certForm.verifiedLabel}
                  onChange={(e) => setCertForm({ ...certForm, verifiedLabel: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Details</label>
              <textarea
                rows={3}
                className={inputCls}
                placeholder="Skills or topics covered..."
                value={certForm.detail}
                onChange={(e) => setCertForm({ ...certForm, detail: e.target.value })}
              />
            </div>

            <div>
              <label className={labelCls}>Badge Icon</label>
              <IconSelectGrid
                iconsMap={CERT_ICONS}
                value={certForm.iconKey}
                onChange={(key) => setCertForm({ ...certForm, iconKey: key })}
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white font-bold py-2.5 px-5 rounded-xl shadow-glow cursor-pointer text-xs uppercase tracking-wider"
            >
              {editingCertId ? <FaSave size={12} /> : <FaPlus size={11} />}
              {editingCertId ? 'Save Certification' : 'Add Certification'}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {certifications.map((cert, idx) => (
              <div
                key={cert.id}
                className={`p-4 rounded-2xl border flex items-start justify-between gap-3 ${
                  editingCertId === cert.id
                    ? 'bg-cyan-500/5 border-cyan-400/40'
                    : 'bg-slate-900/60 border-white/5'
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-slate-950 border border-white/5 flex items-center justify-center flex-shrink-0">
                    {renderCertIcon(cert.iconKey, 'w-5 h-5')}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-slate-100 text-sm">{cert.title}</h4>
                    <p className="text-xs text-cyan-400">{cert.issuer}</p>
                    <p className="text-xs text-slate-400 mt-1">{cert.detail}</p>
                  </div>
                </div>
                <ItemActionButtons
                  index={idx}
                  total={certifications.length}
                  onMoveUp={() =>
                    updateSection('certifications', moveItem(certifications, idx, idx - 1))
                  }
                  onMoveDown={() =>
                    updateSection('certifications', moveItem(certifications, idx, idx + 1))
                  }
                  onEdit={() => handleEditCert(cert)}
                  onDelete={() => handleDeleteCert(cert.id)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Part 2: Achievements */}
      <div className="space-y-6 pt-6 border-t border-white/10">
        <h3 className="text-lg font-bold text-slate-100 border-l-4 border-sky-400 pl-3">
          Achievements &amp; Milestones ({achievements.length})
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleAchSubmit}
            className="lg:col-span-5 p-5 rounded-2xl bg-slate-900/50 border border-white/10 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-cyan-400">
                {editingAchId ? 'Edit Achievement' : 'Add Achievement'}
              </span>
              {editingAchId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingAchId(null);
                    setAchForm(EMPTY_ACH);
                  }}
                  className="text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  <FaTimes className="inline mr-1" size={10} /> Cancel
                </button>
              )}
            </div>

            <div>
              <label className={labelCls}>Achievement Title</label>
              <input
                type="text"
                required
                className={inputCls}
                placeholder="e.g. 200+ LeetCode Problems Solved"
                value={achForm.title}
                onChange={(e) => setAchForm({ ...achForm, title: e.target.value })}
              />
            </div>

            <div>
              <label className={labelCls}>Category Tag</label>
              <input
                type="text"
                required
                className={inputCls}
                placeholder="e.g. Algorithmic Practice"
                value={achForm.category}
                onChange={(e) => setAchForm({ ...achForm, category: e.target.value })}
              />
            </div>

            <div>
              <label className={labelCls}>Description</label>
              <textarea
                rows={3}
                className={inputCls}
                placeholder="Short narrative about this milestone..."
                value={achForm.description}
                onChange={(e) => setAchForm({ ...achForm, description: e.target.value })}
              />
            </div>

            <div>
              <label className={labelCls}>Icon</label>
              <IconSelectGrid
                iconsMap={CERT_ICONS}
                value={achForm.iconKey}
                onChange={(key) => setAchForm({ ...achForm, iconKey: key })}
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white font-bold py-2.5 px-5 rounded-xl shadow-glow cursor-pointer text-xs uppercase tracking-wider"
            >
              {editingAchId ? <FaSave size={12} /> : <FaPlus size={11} />}
              {editingAchId ? 'Save Achievement' : 'Add Achievement'}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {achievements.map((ach, idx) => (
              <div
                key={ach.id}
                className={`p-4 rounded-2xl border flex items-start justify-between gap-3 ${
                  editingAchId === ach.id
                    ? 'bg-cyan-500/5 border-cyan-400/40'
                    : 'bg-slate-900/60 border-white/5'
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-slate-950 border border-white/5 flex items-center justify-center flex-shrink-0">
                    {renderCertIcon(ach.iconKey, 'w-5 h-5')}
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase text-slate-500">
                      {ach.category}
                    </span>
                    <h4 className="font-bold text-slate-100 text-sm">{ach.title}</h4>
                    <p className="text-xs text-slate-400 mt-1">{ach.description}</p>
                  </div>
                </div>
                <ItemActionButtons
                  index={idx}
                  total={achievements.length}
                  onMoveUp={() =>
                    updateSection('achievements', moveItem(achievements, idx, idx - 1))
                  }
                  onMoveDown={() =>
                    updateSection('achievements', moveItem(achievements, idx, idx + 1))
                  }
                  onEdit={() => handleEditAch(ach)}
                  onDelete={() => handleDeleteAch(ach.id)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CredentialsEditor;
