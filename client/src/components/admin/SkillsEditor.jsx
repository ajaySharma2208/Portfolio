import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { FaPlus, FaEdit, FaTrash, FaCheck, FaTimes } from 'react-icons/fa';
import { usePortfolio } from '../../context/portfolioStore';
import { SKILL_ICONS, renderSkillIcon } from '../../utils/iconRegistry';
import {
  SectionEditorHeader,
  IconSelectGrid,
  ItemActionButtons,
} from './AdminHelpers';
import { moveItem, inputCls, labelCls } from './adminUtils';

const SkillsEditor = () => {
  const { portfolioData, updateSection, resetSection } = usePortfolio();
  const categories = portfolioData.skills;

  const [newCategoryTitle, setNewCategoryTitle] = useState('');
  const [editingCatId, setEditingCatId] = useState(null);
  const [editingCatTitle, setEditingCatTitle] = useState('');

  // Per-category skill add/edit state
  const [activeCatIdForSkill, setActiveCatIdForSkill] = useState(
    categories[0]?.id || null
  );
  const [editingSkillId, setEditingSkillId] = useState(null);
  const [skillName, setSkillName] = useState('');
  const [skillIconKey, setSkillIconKey] = useState('react');

  const handleAddCategory = (e) => {
    e.preventDefault();
    const trimmed = newCategoryTitle.trim();
    if (!trimmed) return;
    const newCat = {
      id: `cat-${Date.now()}`,
      title: trimmed,
      skills: [],
    };
    updateSection('skills', [...categories, newCat]);
    setNewCategoryTitle('');
    setActiveCatIdForSkill(newCat.id);
    toast.success('Skill category added!');
  };

  const handleSaveCategoryTitle = (catId) => {
    if (!editingCatTitle.trim()) return;
    updateSection(
      'skills',
      categories.map((c) => (c.id === catId ? { ...c, title: editingCatTitle.trim() } : c))
    );
    setEditingCatId(null);
    toast.success('Category renamed!');
  };

  const handleDeleteCategory = (catId) => {
    if (!window.confirm('Delete this entire skill category and all skills inside it?')) return;
    updateSection(
      'skills',
      categories.filter((c) => c.id !== catId)
    );
    toast.success('Category deleted');
  };

  const handleSaveSkill = (e) => {
    e.preventDefault();
    if (!activeCatIdForSkill) {
      toast.error('Select a category first');
      return;
    }
    if (!skillName.trim()) {
      toast.error('Please enter a skill name');
      return;
    }

    updateSection(
      'skills',
      categories.map((cat) => {
        if (cat.id !== activeCatIdForSkill) return cat;
        if (editingSkillId) {
          return {
            ...cat,
            skills: cat.skills.map((sk) =>
              sk.id === editingSkillId
                ? { ...sk, name: skillName.trim(), iconKey: skillIconKey }
                : sk
            ),
          };
        }
        return {
          ...cat,
          skills: [
            ...cat.skills,
            { id: `sk-${Date.now()}`, name: skillName.trim(), iconKey: skillIconKey },
          ],
        };
      })
    );

    toast.success(editingSkillId ? 'Skill updated!' : 'Skill added!');
    setEditingSkillId(null);
    setSkillName('');
  };

  const handleEditSkill = (catId, skill) => {
    setActiveCatIdForSkill(catId);
    setEditingSkillId(skill.id);
    setSkillName(skill.name);
    setSkillIconKey(skill.iconKey || 'code');
  };

  const handleDeleteSkill = (catId, skillId) => {
    updateSection(
      'skills',
      categories.map((cat) =>
        cat.id === catId
          ? { ...cat, skills: cat.skills.filter((s) => s.id !== skillId) }
          : cat
      )
    );
    toast.success('Skill removed');
  };

  const handleReset = () => {
    if (window.confirm('Reset all Skills & Categories to defaults?')) {
      resetSection('skills');
      toast.success('Skills reset to defaults');
    }
  };

  return (
    <div className="space-y-8">
      <SectionEditorHeader
        title="Technical Skills Manager"
        subtitle="Add, edit, reorder, or remove skill categories and individual skill cards with icons."
        onReset={handleReset}
      />

      {/* Add / Edit Skill Form */}
      <form
        onSubmit={handleSaveSkill}
        className="p-5 rounded-2xl bg-slate-900/50 border border-white/10 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">
            {editingSkillId ? 'Edit Skill' : 'Add Skill to Category'}
          </h3>
          {editingSkillId && (
            <button
              type="button"
              onClick={() => {
                setEditingSkillId(null);
                setSkillName('');
              }}
              className="text-xs text-slate-400 hover:text-white cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Target Category</label>
            <select
              className={inputCls}
              value={activeCatIdForSkill || ''}
              onChange={(e) => setActiveCatIdForSkill(e.target.value)}
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls}>Skill Name</label>
            <input
              type="text"
              className={inputCls}
              placeholder="e.g. TypeScript"
              value={skillName}
              onChange={(e) => setSkillName(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>
            Pick Icon ({SKILL_ICONS[skillIconKey]?.label || skillIconKey})
          </label>
          <IconSelectGrid
            iconsMap={SKILL_ICONS}
            value={skillIconKey}
            onChange={setSkillIconKey}
            sizeCls="w-6 h-6"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white font-bold py-2.5 px-5 rounded-xl shadow-glow cursor-pointer text-xs uppercase tracking-wider"
        >
          <FaPlus size={11} />
          {editingSkillId ? 'Update Skill' : 'Add Skill'}
        </button>
      </form>

      {/* Add Category Bar */}
      <form onSubmit={handleAddCategory} className="flex gap-3">
        <input
          type="text"
          className={inputCls}
          placeholder="New Category Title (e.g. Cloud & DevOps)"
          value={newCategoryTitle}
          onChange={(e) => setNewCategoryTitle(e.target.value)}
        />
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-cyan-300 text-xs font-bold whitespace-nowrap cursor-pointer"
        >
          <FaPlus className="inline mr-1.5" size={10} />
          Add Category
        </button>
      </form>

      {/* Categories List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((cat, cIdx) => (
          <div
            key={cat.id}
            className="p-5 rounded-2xl bg-slate-900/60 border border-white/5 space-y-4"
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
              {editingCatId === cat.id ? (
                <div className="flex items-center gap-2 flex-grow">
                  <input
                    type="text"
                    className={`${inputCls} py-1.5`}
                    value={editingCatTitle}
                    onChange={(e) => setEditingCatTitle(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => handleSaveCategoryTitle(cat.id)}
                    className="p-2 rounded-lg bg-emerald-500/15 text-emerald-400 cursor-pointer"
                  >
                    <FaCheck size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingCatId(null)}
                    className="p-2 rounded-lg bg-slate-800 text-slate-400 cursor-pointer"
                  >
                    <FaTimes size={12} />
                  </button>
                </div>
              ) : (
                <>
                  <h4 className="font-bold text-slate-200 text-base truncate">{cat.title}</h4>
                  <ItemActionButtons
                    index={cIdx}
                    total={categories.length}
                    onMoveUp={() => updateSection('skills', moveItem(categories, cIdx, cIdx - 1))}
                    onMoveDown={() => updateSection('skills', moveItem(categories, cIdx, cIdx + 1))}
                    onEdit={() => {
                      setEditingCatId(cat.id);
                      setEditingCatTitle(cat.title);
                    }}
                    onDelete={() => handleDeleteCategory(cat.id)}
                  />
                </>
              )}
            </div>

            {cat.skills.length === 0 ? (
              <p className="text-xs text-slate-500 italic">No skills in this category yet.</p>
            ) : (
              <div className="space-y-2">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/70 border border-white/5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {renderSkillIcon(skill.iconKey, 'w-5 h-5')}
                      <span className="text-sm font-medium text-slate-200 truncate">
                        {skill.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleEditSkill(cat.id, skill)}
                        className="p-1.5 rounded-lg text-cyan-400 hover:bg-cyan-500/10 cursor-pointer"
                        title="Edit Skill"
                      >
                        <FaEdit size={12} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSkill(cat.id, skill.id)}
                        className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                        title="Delete Skill"
                      >
                        <FaTrash size={11} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsEditor;
