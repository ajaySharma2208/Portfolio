import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { FaPlus, FaSave, FaTimes } from 'react-icons/fa';
import { usePortfolio } from '../../context/portfolioStore';
import { SectionEditorHeader, ItemActionButtons } from './AdminHelpers';
import { moveItem, inputCls, labelCls } from './adminUtils';

const EMPTY_EDU = {
  degree: '',
  school: '',
  duration: '',
  score: '',
  description: '',
};

const EducationEditor = () => {
  const { portfolioData, updateSection, resetSection } = usePortfolio();
  const educationList = portfolioData.education;

  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_EDU);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.degree.trim() || !form.school.trim()) {
      toast.error('Degree and School/Institution are required');
      return;
    }

    if (editingId) {
      updateSection(
        'education',
        educationList.map((item) => (item.id === editingId ? { ...item, ...form } : item))
      );
      toast.success('Education entry updated!');
    } else {
      updateSection('education', [
        ...educationList,
        { id: `edu-${Date.now()}`, ...form },
      ]);
      toast.success('Education entry added!');
    }

    setEditingId(null);
    setForm(EMPTY_EDU);
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      degree: item.degree || '',
      school: item.school || '',
      duration: item.duration || '',
      score: item.score || '',
      description: item.description || '',
    });
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this education entry?')) return;
    updateSection(
      'education',
      educationList.filter((e) => e.id !== id)
    );
    if (editingId === id) {
      setEditingId(null);
      setForm(EMPTY_EDU);
    }
    toast.success('Education entry deleted');
  };

  const handleReset = () => {
    if (window.confirm('Reset Education timeline to defaults?')) {
      resetSection('education');
      setEditingId(null);
      setForm(EMPTY_EDU);
      toast.success('Education reset to defaults');
    }
  };

  return (
    <div className="space-y-8">
      <SectionEditorHeader
        title="Education & Academic History"
        subtitle="Edit B.Tech CGPA, School percentages, degrees, or add/reorder academic milestones."
        onReset={handleReset}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 p-6 rounded-2xl bg-slate-900/50 border border-white/10 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <h3 className="text-base font-bold text-cyan-400">
              {editingId ? 'Edit Education Entry' : 'Add Education Entry'}
            </h3>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(EMPTY_EDU);
                }}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                <FaTimes size={11} /> Cancel
              </button>
            )}
          </div>

          <div>
            <label className={labelCls}>Degree / Qualification</label>
            <input
              type="text"
              required
              className={inputCls}
              placeholder="e.g. Bachelor of Technology (CSE)"
              value={form.degree}
              onChange={(e) => setForm({ ...form, degree: e.target.value })}
            />
          </div>

          <div>
            <label className={labelCls}>College / School / Board</label>
            <input
              type="text"
              required
              className={inputCls}
              placeholder="e.g. Bansal College of Engineering"
              value={form.school}
              onChange={(e) => setForm({ ...form, school: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Duration / Year</label>
              <input
                type="text"
                className={inputCls}
                placeholder="e.g. 2023 - 2027"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>CGPA / Percentage</label>
              <input
                type="text"
                className={inputCls}
                placeholder="e.g. CGPA: 7.44 / 10"
                value={form.score}
                onChange={(e) => setForm({ ...form, score: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Description / Coursework</label>
            <textarea
              rows={3}
              className={inputCls}
              placeholder="Key subjects, coursework, or highlights..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white font-bold py-3 px-6 rounded-xl shadow-glow cursor-pointer text-sm uppercase tracking-wider"
          >
            {editingId ? <FaSave size={14} /> : <FaPlus size={12} />}
            {editingId ? 'Save Education Changes' : 'Add Education Entry'}
          </button>
        </form>

        {/* Timeline Preview List */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-base font-bold text-slate-200">
            Academic Timeline ({educationList.length})
          </h3>
          {educationList.length === 0 ? (
            <p className="text-sm text-slate-500 p-6 rounded-2xl bg-slate-900/40 border border-white/5">
              No education entries yet.
            </p>
          ) : (
            educationList.map((edu, idx) => (
              <div
                key={edu.id}
                className={`p-5 rounded-2xl border transition-all space-y-2 ${
                  editingId === edu.id
                    ? 'bg-cyan-500/5 border-cyan-400/40'
                    : 'bg-slate-900/60 border-white/5'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-bold text-slate-100 text-base">{edu.degree}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">{edu.school}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {edu.duration && (
                        <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[11px] font-mono">
                          {edu.duration}
                        </span>
                      )}
                      {edu.score && (
                        <span className="px-2.5 py-0.5 rounded-full bg-slate-950 border border-white/10 text-emerald-400 text-[11px] font-mono">
                          {edu.score}
                        </span>
                      )}
                    </div>
                  </div>

                  <ItemActionButtons
                    index={idx}
                    total={educationList.length}
                    onMoveUp={() =>
                      updateSection('education', moveItem(educationList, idx, idx - 1))
                    }
                    onMoveDown={() =>
                      updateSection('education', moveItem(educationList, idx, idx + 1))
                    }
                    onEdit={() => handleEdit(edu)}
                    onDelete={() => handleDelete(edu.id)}
                  />
                </div>
                {edu.description && (
                  <p className="text-xs text-slate-400 leading-relaxed pt-1">{edu.description}</p>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default EducationEditor;
