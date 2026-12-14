import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import {
  FaPlus,
  FaSave,
  FaTimes,
  FaTrash,
  FaImage,
  FaGithub,
  FaGlobe,
  FaExternalLinkAlt,
} from 'react-icons/fa';
import { usePortfolio } from '../../context/portfolioStore';
import { SectionEditorHeader, ItemActionButtons } from './AdminHelpers';
import { moveItem, inputCls, labelCls } from './adminUtils';

const EMPTY_PROJECT = {
  id: '',
  title: '',
  category: '',
  shortDesc: '',
  fullOverview: '',
  techTags: '',
  image: '',
  imageCaption: '',
  github: '',
  demo: '',
  features: [],
  techStack: [],
};

const ProjectsEditor = () => {
  const { portfolioData, updateSection, resetSection } = usePortfolio();
  const projects = portfolioData.projects;

  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_PROJECT);

  // Sub-builders for Features and Tech Architecture
  const [featureTitle, setFeatureTitle] = useState('');
  const [featureDesc, setFeatureDesc] = useState('');
  const [archName, setArchName] = useState('');
  const [archDesc, setArchDesc] = useState('');

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_PROJECT);
    setFeatureTitle('');
    setFeatureDesc('');
    setArchName('');
    setArchDesc('');
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Image size must be less than 2MB');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({ ...prev, image: reader.result }));
      toast.success('Image loaded');
    };
    reader.readAsDataURL(file);
  };

  const addFeature = () => {
    if (!featureTitle.trim() || !featureDesc.trim()) {
      toast.error('Please fill both feature title and description');
      return;
    }
    setForm((prev) => ({
      ...prev,
      features: [...prev.features, { title: featureTitle.trim(), desc: featureDesc.trim() }],
    }));
    setFeatureTitle('');
    setFeatureDesc('');
  };

  const removeFeature = (idx) => {
    setForm((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== idx),
    }));
  };

  const addArchItem = () => {
    if (!archName.trim() || !archDesc.trim()) {
      toast.error('Please fill both layer name and explanation');
      return;
    }
    setForm((prev) => ({
      ...prev,
      techStack: [...prev.techStack, { name: archName.trim(), desc: archDesc.trim() }],
    }));
    setArchName('');
    setArchDesc('');
  };

  const removeArchItem = (idx) => {
    setForm((prev) => ({
      ...prev,
      techStack: prev.techStack.filter((_, i) => i !== idx),
    }));
  };

  const handleEdit = (proj) => {
    setEditingId(proj.id);
    setForm({
      id: proj.id,
      title: proj.title || '',
      category: proj.category || '',
      shortDesc: proj.description || '',
      fullOverview: proj.fullOverview || proj.description || '',
      techTags: (proj.tech || []).join(', '),
      image: proj.image || '',
      imageCaption: proj.imageCaption || '',
      github: proj.github || '',
      demo: proj.demo || '',
      features: proj.features || [],
      techStack: proj.techStack || [],
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.category.trim() || !form.shortDesc.trim()) {
      toast.error('Please fill Title, Category, and Short Description');
      return;
    }

    const parsedTech = form.techTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    if (editingId) {
      const updated = projects.map((p) => {
        if (p.id !== editingId) return p;
        return {
          ...p,
          title: form.title.trim(),
          category: form.category.trim(),
          description: form.shortDesc.trim(),
          fullOverview: form.fullOverview.trim() || form.shortDesc.trim(),
          tech: parsedTech,
          image:
            form.image.trim() ||
            p.image ||
            'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60',
          imageCaption: form.imageCaption.trim(),
          github: form.github.trim() || 'https://github.com/ajaySharma2208',
          demo: form.demo.trim(),
          features: form.features,
          techStack: form.techStack,
        };
      });
      updateSection('projects', updated);
      toast.success(`Updated "${form.title}"!`);
      resetForm();
    } else {
      let slug = form.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      if (!slug) slug = `project-${Date.now()}`;
      if (projects.some((p) => p.id === slug)) {
        slug = `${slug}-${Date.now().toString().slice(-4)}`;
      }

      const newProj = {
        id: slug,
        title: form.title.trim(),
        category: form.category.trim(),
        image:
          form.image.trim() ||
          'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60',
        imageCaption: form.imageCaption.trim(),
        description: form.shortDesc.trim(),
        fullOverview: form.fullOverview.trim() || form.shortDesc.trim(),
        tech: parsedTech,
        features: form.features,
        techStack: form.techStack,
        github: form.github.trim() || 'https://github.com/ajaySharma2208',
        demo: form.demo.trim(),
        link: `/projects/${slug}`,
      };

      updateSection('projects', [...projects, newProj]);
      toast.success(`Added "${newProj.title}"!`);
      resetForm();
    }
  };

  const handleDelete = (id, title) => {
    if (!window.confirm(`Delete project "${title}"?`)) return;
    updateSection(
      'projects',
      projects.filter((p) => p.id !== id)
    );
    if (editingId === id) resetForm();
    toast.success('Project deleted');
  };

  const handleReset = () => {
    if (window.confirm('Reset Projects list back to default projects?')) {
      resetSection('projects');
      resetForm();
      toast.success('Projects reset to defaults');
    }
  };

  return (
    <div className="space-y-8">
      <SectionEditorHeader
        title="Projects Manager"
        subtitle="Add new projects or edit existing ones (including Banking System & Weather App), features, tech stack, and images."
        onReset={handleReset}
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Left: Form */}
        <form
          onSubmit={handleSubmit}
          className="xl:col-span-7 p-6 rounded-2xl bg-slate-900/50 border border-white/10 space-y-5"
        >
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <h3 className="text-base font-bold text-cyan-400">
              {editingId ? `Editing: ${form.title}` : 'Add New Project'}
            </h3>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                <FaTimes size={11} /> Cancel Edit
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Project Title</label>
              <input
                type="text"
                required
                className={inputCls}
                placeholder="e.g. E-Commerce MERN App"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Category / Type</label>
              <input
                type="text"
                required
                className={inputCls}
                placeholder="e.g. Full Stack Web App"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Short Card Description</label>
            <textarea
              rows={2}
              required
              className={inputCls}
              placeholder="Short summary shown on the portfolio project card."
              value={form.shortDesc}
              onChange={(e) => setForm({ ...form, shortDesc: e.target.value })}
            />
          </div>

          <div>
            <label className={labelCls}>Full Project Overview (Detail Page)</label>
            <textarea
              rows={4}
              className={inputCls}
              placeholder="Detailed multi-paragraph overview for the project detail page."
              value={form.fullOverview}
              onChange={(e) => setForm({ ...form, fullOverview: e.target.value })}
            />
          </div>

          <div>
            <label className={labelCls}>Tech Stack Tags (Comma-separated)</label>
            <input
              type="text"
              className={inputCls}
              placeholder="React.js, Node.js, MongoDB, Tailwind CSS"
              value={form.techTags}
              onChange={(e) => setForm({ ...form, techTags: e.target.value })}
            />
          </div>

          {/* Image Upload or URL */}
          <div className="space-y-2">
            <label className={labelCls}>Project Image (Upload or Paste URL)</label>
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
              <label className="inline-flex items-center gap-2 bg-slate-950 border border-white/10 hover:border-cyan-400/30 px-4 py-2.5 rounded-xl cursor-pointer text-xs font-semibold text-slate-300 transition-colors whitespace-nowrap">
                <FaImage className="text-cyan-400" />
                <span>Upload Image (Max 2MB)</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
              <input
                type="text"
                className={inputCls}
                placeholder="Or paste image URL (https://...)"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
              />
              {form.image && (
                <div className="w-14 h-10 rounded-lg overflow-hidden border border-cyan-400/40 flex-shrink-0">
                  <img src={form.image} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
            <input
              type="text"
              className={inputCls}
              placeholder="Optional image caption (shown below screenshot)"
              value={form.imageCaption}
              onChange={(e) => setForm({ ...form, imageCaption: e.target.value })}
            />
          </div>

          {/* Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={`${labelCls} flex items-center gap-1.5`}>
                <FaGithub size={11} /> GitHub URL
              </label>
              <input
                type="url"
                className={inputCls}
                placeholder="https://github.com/..."
                value={form.github}
                onChange={(e) => setForm({ ...form, github: e.target.value })}
              />
            </div>
            <div>
              <label className={`${labelCls} flex items-center gap-1.5`}>
                <FaGlobe size={11} /> Live Demo URL
              </label>
              <input
                type="url"
                className={inputCls}
                placeholder="https://... (optional)"
                value={form.demo}
                onChange={(e) => setForm({ ...form, demo: e.target.value })}
              />
            </div>
          </div>

          {/* Key Features Sub-Builder */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Key Features ({form.features.length})
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                className={inputCls}
                placeholder="Feature Title"
                value={featureTitle}
                onChange={(e) => setFeatureTitle(e.target.value)}
              />
              <input
                type="text"
                className={inputCls}
                placeholder="Feature Description"
                value={featureDesc}
                onChange={(e) => setFeatureDesc(e.target.value)}
              />
            </div>
            <button
              type="button"
              onClick={addFeature}
              className="inline-flex items-center gap-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 font-semibold py-1.5 px-3.5 rounded-lg text-xs cursor-pointer"
            >
              <FaPlus size={10} /> Add Feature
            </button>
            {form.features.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-white/5 max-h-40 overflow-y-auto">
                {form.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center gap-2 bg-slate-900 p-2.5 rounded-lg border border-white/5 text-xs"
                  >
                    <div className="min-w-0">
                      <span className="font-bold text-cyan-400">{feat.title}: </span>
                      <span className="text-slate-400">{feat.desc}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFeature(idx)}
                      className="text-rose-400 hover:text-rose-300 p-1 cursor-pointer"
                    >
                      <FaTrash size={11} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Technical Architecture Sub-Builder */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Technical Architecture Layers ({form.techStack.length})
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                className={inputCls}
                placeholder="Layer Name (e.g. React.js)"
                value={archName}
                onChange={(e) => setArchName(e.target.value)}
              />
              <input
                type="text"
                className={inputCls}
                placeholder="Layer Explanation"
                value={archDesc}
                onChange={(e) => setArchDesc(e.target.value)}
              />
            </div>
            <button
              type="button"
              onClick={addArchItem}
              className="inline-flex items-center gap-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 font-semibold py-1.5 px-3.5 rounded-lg text-xs cursor-pointer"
            >
              <FaPlus size={10} /> Add Architecture Layer
            </button>
            {form.techStack.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-white/5 max-h-40 overflow-y-auto">
                {form.techStack.map((arch, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center gap-2 bg-slate-900 p-2.5 rounded-lg border border-white/5 text-xs"
                  >
                    <div className="min-w-0">
                      <span className="font-bold text-cyan-400">{arch.name}: </span>
                      <span className="text-slate-400">{arch.desc}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeArchItem(idx)}
                      className="text-rose-400 hover:text-rose-300 p-1 cursor-pointer"
                    >
                      <FaTrash size={11} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white font-bold py-3.5 px-6 rounded-xl shadow-glow cursor-pointer text-sm uppercase tracking-wider"
          >
            {editingId ? <FaSave size={14} /> : <FaPlus size={12} />}
            {editingId ? 'Save Project Changes' : 'Add Project to Portfolio'}
          </button>
        </form>

        {/* Right: Existing Projects List */}
        <div className="xl:col-span-5 space-y-4">
          <h3 className="text-base font-bold text-slate-200">
            All Portfolio Projects ({projects.length})
          </h3>

          {projects.length === 0 ? (
            <p className="text-sm text-slate-500 p-6 rounded-2xl bg-slate-900/40 border border-white/5">
              No projects found. Add a project using the form.
            </p>
          ) : (
            <div className="space-y-4">
              {projects.map((p, idx) => (
                <div
                  key={p.id}
                  className={`p-4 rounded-2xl border transition-all space-y-3 ${
                    editingId === p.id
                      ? 'bg-cyan-500/5 border-cyan-400/40'
                      : 'bg-slate-900/60 border-white/5'
                  }`}
                >
                  <div className="flex gap-3 items-start justify-between">
                    <div className="flex gap-3 items-center min-w-0">
                      <div className="w-16 h-12 rounded-lg bg-slate-950 border border-white/10 overflow-hidden flex-shrink-0">
                        <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-slate-100 text-sm truncate">{p.title}</h4>
                        <p className="text-[11px] font-mono text-cyan-400 truncate">
                          {p.category}
                        </p>
                      </div>
                    </div>

                    <ItemActionButtons
                      index={idx}
                      total={projects.length}
                      onMoveUp={() => updateSection('projects', moveItem(projects, idx, idx - 1))}
                      onMoveDown={() =>
                        updateSection('projects', moveItem(projects, idx, idx + 1))
                      }
                      onEdit={() => handleEdit(p)}
                      onDelete={() => handleDelete(p.id, p.title)}
                    />
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2">{p.description}</p>

                  <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <div className="flex flex-wrap gap-1.5">
                      {(p.tech || []).slice(0, 3).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 text-[10px] rounded bg-slate-950 text-cyan-400 font-mono border border-white/5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={p.link || `/projects/${p.id}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-cyan-400 font-semibold"
                    >
                      Preview <FaExternalLinkAlt size={9} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectsEditor;
