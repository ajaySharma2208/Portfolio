import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { FaPlus, FaSave, FaTimes } from 'react-icons/fa';
import { usePortfolio } from '../../context/portfolioStore';
import { SectionEditorHeader, ItemActionButtons } from './AdminHelpers';
import { moveItem, inputCls, labelCls } from './adminUtils';

const EMPTY_EXP = {
  role: '',
  company: '',
  type: '',
  duration: '',
  description: '',
};

const ExperienceEditor = () => {
  const { portfolioData, updateSection, resetSection } = usePortfolio();
  const experiences = portfolioData.experience;

  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_EXP);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.role.trim() || !form.company.trim()) {
      toast.error('Role and Company are required');
      return;
    }

    if (editingId) {
      updateSection(
        'experience',
        experiences.map((item) => (item.id === editingId ? { ...item, ...form } : item))
      );
      toast.success('Experience updated!');
    } else {
      updateSection('experience', [
        ...experiences,
        { id: `exp-${Date.now()}`, ...form },
      ]);
      toast.success('Experience added!');
    }

    setEditingId(null);
    setForm(EMPTY_EXP);
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      role: item.role,
      company: item.company,
      type: item.type || '',
      duration: item.duration || '',
      description: item.description || '',
    });
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this experience entry?')) return;
    updateSection(
      'experience',
      experiences.filter((e) => e.id !== id)
    );
    if (editingId === id) {
      setEditingId(null);
      setForm(EMPTY_EXP);
    }
    toast.success('Experience deleted');
  };

  const handleReset = () => {
    if (window.confirm('Reset Work Experience to defaults?')) {
      resetSection('experience');
      setEditingId(null);
      setForm(EMPTY_EXP);
      toast.success('Experience reset');
    }
  };

  return (
    <div className="space-y-8">
      <SectionEditorHeader
        title="Work Experience Manager"
        subtitle="Add, edit, reorder, or remove internships and professional experience."
        onReset={handleReset}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-6 p-6 rounded-2xl bg-slate-900/50 border border-white/10 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <h3 className="text-base font-bold text-cyan-400">
              {editingId ? 'Edit Experience' : 'Add New Experience'}
            </h3>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(EMPTY_EXP);
                }}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                <FaTimes size={11} /> Cancel
              </button>
            )}
          </div>

          <div>
            <label className={labelCls}>Job Role / Title</label>
            <input
              type="text"
              required
              className={inputCls}
              placeholder="e.g. Software Developer Intern"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            />
          </div>

          <div>
            <label className={labelCls}>Company / Organization</label>
            <input
              type="text"
              required
              className={inputCls}
              placeholder="e.g. Technovani"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Employment Type</label>
              <input
                type="text"
                className={inputCls}
                placeholder="e.g. Paid Internship"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Duration</label>
              <input
                type="text"
                className={inputCls}
                placeholder="e.g. Jan 2026 - Present"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Description &amp; Responsibilities</label>
            <textarea
              rows={4}
              className={inputCls}
              placeholder="Describe your work, tech used, and impact..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white font-bold py-3 px-6 rounded-xl shadow-glow cursor-pointer text-sm uppercase tracking-wider"
          >
            {editingId ? <FaSave size={14} /> : <FaPlus size={12} />}
            {editingId ? 'Save Changes' : 'Add Experience'}
          </button>
        </form>

        {/* List */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="text-base font-bold text-slate-200">
            Current Entries ({experiences.length})
          </h3>
          {experiences.length === 0 ? (
            <p className="text-sm text-slate-500 p-6 rounded-2xl bg-slate-900/40 border border-white/5">
              No work experience entries yet. Add one on the left!
            </p>
          ) : (
            experiences.map((exp, idx) => (
              <div
                key={exp.id}
                className={`p-5 rounded-2xl border transition-all space-y-2 ${
                  editingId === exp.id
                    ? 'bg-cyan-500/5 border-cyan-400/40'
                    : 'bg-slate-900/60 border-white/5'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-bold text-slate-100 text-base">{exp.role}</h4>
                    <p className="text-xs font-semibold text-cyan-400">{exp.company}</p>
                    <p className="text-[11px] font-mono text-slate-400 mt-1">
                      {[exp.type, exp.duration].filter(Boolean).join(' • ')}
                    </p>
                  </div>
                  <ItemActionButtons
                    index={idx}
                    total={experiences.length}
                    onMoveUp={() =>
                      updateSection('experience', moveItem(experiences, idx, idx - 1))
                    }
                    onMoveDown={() =>
                      updateSection('experience', moveItem(experiences, idx, idx + 1))
                    }
                    onEdit={() => handleEdit(exp)}
                    onDelete={() => handleDelete(exp.id)}
                  />
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{exp.description}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ExperienceEditor;
