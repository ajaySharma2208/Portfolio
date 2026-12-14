import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { FaPlus, FaTrash, FaSave, FaTimes } from 'react-icons/fa';
import { usePortfolio } from '../../context/portfolioStore';
import { ABOUT_STAT_ICONS, renderAboutStatIcon } from '../../utils/iconRegistry';
import {
  SectionEditorHeader,
  IconSelectGrid,
  ItemActionButtons,
} from './AdminHelpers';
import { moveItem, inputCls, labelCls } from './adminUtils';

const AboutEditor = () => {
  const { portfolioData, updateSection, resetSection } = usePortfolio();
  const [aboutForm, setAboutForm] = useState(portfolioData.about);
  const [newSkillChip, setNewSkillChip] = useState('');

  // Stat card form
  const [editingStatId, setEditingStatId] = useState(null);
  const [statForm, setStatForm] = useState({ iconKey: 'code', label: '', value: '' });

  const handleSaveAbout = (e) => {
    e.preventDefault();
    updateSection('about', aboutForm);
    toast.success('About section updated!');
  };

  const handleParagraphChange = (idx, val) => {
    const updated = [...aboutForm.paragraphs];
    updated[idx] = val;
    setAboutForm({ ...aboutForm, paragraphs: updated });
  };

  const addParagraph = () => {
    setAboutForm({ ...aboutForm, paragraphs: [...aboutForm.paragraphs, ''] });
  };

  const removeParagraph = (idx) => {
    setAboutForm({
      ...aboutForm,
      paragraphs: aboutForm.paragraphs.filter((_, i) => i !== idx),
    });
  };

  const addSoftSkill = () => {
    const trimmed = newSkillChip.trim();
    if (!trimmed) return;
    if (aboutForm.softSkills.includes(trimmed)) {
      toast.error('Soft skill already exists');
      return;
    }
    setAboutForm({ ...aboutForm, softSkills: [...aboutForm.softSkills, trimmed] });
    setNewSkillChip('');
  };

  const removeSoftSkill = (idx) => {
    setAboutForm({
      ...aboutForm,
      softSkills: aboutForm.softSkills.filter((_, i) => i !== idx),
    });
  };

  const handleSaveStat = () => {
    if (!statForm.label.trim() || !statForm.value.trim()) {
      toast.error('Please fill both Stat Label and Value');
      return;
    }
    let nextStats;
    if (editingStatId) {
      nextStats = aboutForm.stats.map((s) =>
        s.id === editingStatId ? { ...s, ...statForm } : s
      );
      toast.success('Stat card updated (click Save About Changes to persist)');
    } else {
      nextStats = [...aboutForm.stats, { id: `stat-${Date.now()}`, ...statForm }];
      toast.success('Stat card added (click Save About Changes to persist)');
    }
    const updated = { ...aboutForm, stats: nextStats };
    setAboutForm(updated);
    updateSection('about', updated);
    setEditingStatId(null);
    setStatForm({ iconKey: 'code', label: '', value: '' });
  };

  const handleEditStat = (stat) => {
    setEditingStatId(stat.id);
    setStatForm({ iconKey: stat.iconKey, label: stat.label, value: stat.value });
  };

  const handleDeleteStat = (id) => {
    const updated = {
      ...aboutForm,
      stats: aboutForm.stats.filter((s) => s.id !== id),
    };
    setAboutForm(updated);
    updateSection('about', updated);
    toast.success('Stat card removed');
  };

  const handleReset = () => {
    if (window.confirm('Reset About section to defaults?')) {
      setAboutForm(resetSection('about'));
      setEditingStatId(null);
      setStatForm({ iconKey: 'code', label: '', value: '' });
      toast.success('About section reset');
    }
  };

  return (
    <div className="space-y-8">
      <SectionEditorHeader
        title="About Me & Soft Skills"
        subtitle="Edit your bio paragraphs, soft skill chips, and highlight stat cards."
        onReset={handleReset}
      />

      <form onSubmit={handleSaveAbout} className="space-y-6">
        {/* Heading + Paragraphs */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/5 space-y-4">
          <div>
            <label className={labelCls}>Section Sub-Heading</label>
            <input
              type="text"
              required
              className={inputCls}
              value={aboutForm.title}
              onChange={(e) => setAboutForm({ ...aboutForm, title: e.target.value })}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className={labelCls}>Bio Paragraphs</label>
              <button
                type="button"
                onClick={addParagraph}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold cursor-pointer"
              >
                <FaPlus size={10} /> Add Paragraph
              </button>
            </div>
            {aboutForm.paragraphs.map((p, idx) => (
              <div key={idx} className="flex gap-2 items-start">
                <textarea
                  rows={3}
                  className={inputCls}
                  value={p}
                  onChange={(e) => handleParagraphChange(idx, e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => removeParagraph(idx)}
                  className="p-2.5 rounded-xl bg-slate-950 border border-white/10 text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                  title="Remove paragraph"
                >
                  <FaTrash size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/5 space-y-4">
          <label className={labelCls}>Soft Skills Chips</label>
          <div className="flex gap-2">
            <input
              type="text"
              className={inputCls}
              value={newSkillChip}
              onChange={(e) => setNewSkillChip(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addSoftSkill();
                }
              }}
              placeholder="Add soft skill (e.g. Leadership)"
            />
            <button
              type="button"
              onClick={addSoftSkill}
              className="px-4 py-2 rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              <FaPlus className="inline mr-1" size={10} /> Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {aboutForm.softSkills.map((sk, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-xs text-slate-200"
              >
                {sk}
                <button
                  type="button"
                  onClick={() => removeSoftSkill(idx)}
                  className="text-rose-400 hover:text-rose-300 cursor-pointer"
                >
                  <FaTimes size={10} />
                </button>
              </span>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white font-bold py-3 px-6 rounded-xl shadow-glow cursor-pointer text-sm uppercase tracking-wider"
        >
          <FaSave size={14} />
          Save About Text &amp; Soft Skills
        </button>
      </form>

      {/* Developer Stats Cards */}
      <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/5 space-y-5">
        <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">
          Developer Highlight Stat Cards
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {aboutForm.stats.map((stat, idx) => (
            <div
              key={stat.id || idx}
              className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-950/70 border border-white/5"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center flex-shrink-0">
                  {renderAboutStatIcon(stat.iconKey, 'w-5 h-5')}
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase text-slate-500">
                    {stat.label}
                  </div>
                  <div className="text-sm font-bold text-slate-200 truncate">{stat.value}</div>
                </div>
              </div>
              <ItemActionButtons
                index={idx}
                total={aboutForm.stats.length}
                onMoveUp={() => {
                  const next = { ...aboutForm, stats: moveItem(aboutForm.stats, idx, idx - 1) };
                  setAboutForm(next);
                  updateSection('about', next);
                }}
                onMoveDown={() => {
                  const next = { ...aboutForm, stats: moveItem(aboutForm.stats, idx, idx + 1) };
                  setAboutForm(next);
                  updateSection('about', next);
                }}
                onEdit={() => handleEditStat(stat)}
                onDelete={() => handleDeleteStat(stat.id)}
              />
            </div>
          ))}
        </div>

        {/* Add / Edit Stat Form */}
        <div className="p-4 rounded-xl bg-slate-950/60 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              {editingStatId ? 'Edit Stat Card' : 'Add New Stat Card'}
            </span>
            {editingStatId && (
              <button
                type="button"
                onClick={() => {
                  setEditingStatId(null);
                  setStatForm({ iconKey: 'code', label: '', value: '' });
                }}
                className="text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                Cancel Edit
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              className={inputCls}
              placeholder="Label (e.g. Experience)"
              value={statForm.label}
              onChange={(e) => setStatForm({ ...statForm, label: e.target.value })}
            />
            <input
              type="text"
              className={inputCls}
              placeholder="Value (e.g. 150+ LeetCode)"
              value={statForm.value}
              onChange={(e) => setStatForm({ ...statForm, value: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Select Icon</label>
            <IconSelectGrid
              iconsMap={ABOUT_STAT_ICONS}
              value={statForm.iconKey}
              onChange={(key) => setStatForm({ ...statForm, iconKey: key })}
            />
          </div>
          <button
            type="button"
            onClick={handleSaveStat}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-cyan-300 text-xs font-bold cursor-pointer"
          >
            <FaPlus size={10} />
            {editingStatId ? 'Update Stat Card' : 'Add Stat Card'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutEditor;
