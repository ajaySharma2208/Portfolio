import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { FaSave, FaFilePdf, FaTrash, FaImage } from 'react-icons/fa';
import { usePortfolio } from '../../context/portfolioStore';
import { SectionEditorHeader } from './AdminHelpers';
import { inputCls, labelCls } from './adminUtils';

const HeroEditor = () => {
  const { portfolioData, updateSection, resetSection } = usePortfolio();
  const [heroForm, setHeroForm] = useState(portfolioData.hero);
  const [brandForm, setBrandForm] = useState(portfolioData.brand);

  const handleSave = (e) => {
    e.preventDefault();
    updateSection('hero', heroForm);
    updateSection('brand', brandForm);
    toast.success('Hero & Brand settings saved!');
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      toast.error('Please upload a PDF file');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error('PDF size must be under 2MB for browser storage');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setHeroForm((prev) => ({
        ...prev,
        resumeDataUrl: reader.result,
        resumeFileName: file.name,
      }));
      toast.success(`Loaded ${file.name} — click Save Changes to apply`);
    };
    reader.readAsDataURL(file);
  };

  const handleProfileImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Image size must be under 2MB');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setHeroForm((prev) => ({
        ...prev,
        profileImage: reader.result,
      }));
      toast.success('Profile image loaded — click Save Hero Changes to apply');
    };
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    if (window.confirm('Reset Hero & Brand section to defaults?')) {
      setHeroForm(resetSection('hero'));
      setBrandForm(resetSection('brand'));
      toast.success('Hero & Brand reset to defaults');
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <SectionEditorHeader
        title="Hero, Brand Logo & Resume"
        subtitle="Customize your homepage intro, navbar logo, social links, resume PDF, and Mock IDE JSON."
        onReset={handleReset}
      />

      {/* Brand Logo */}
      <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/5 space-y-4">
        <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">
          Navbar &amp; Footer Logo
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className={labelCls}>Navbar Part 1 (White)</label>
            <input
              type="text"
              className={inputCls}
              value={brandForm.logoFirst}
              onChange={(e) => setBrandForm({ ...brandForm, logoFirst: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Navbar Part 2 (Cyan)</label>
            <input
              type="text"
              className={inputCls}
              value={brandForm.logoSecond}
              onChange={(e) => setBrandForm({ ...brandForm, logoSecond: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Footer Part 1 (White)</label>
            <input
              type="text"
              className={inputCls}
              value={brandForm.footerFirst}
              onChange={(e) => setBrandForm({ ...brandForm, footerFirst: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Footer Part 2 (Cyan)</label>
            <input
              type="text"
              className={inputCls}
              value={brandForm.footerSecond}
              onChange={(e) => setBrandForm({ ...brandForm, footerSecond: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Hero Main Text */}
      <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/5 space-y-4">
        <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">
          Hero Text &amp; Bio
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={labelCls}>Status Badge Text</label>
            <input
              type="text"
              className={inputCls}
              value={heroForm.badgeText}
              onChange={(e) => setHeroForm({ ...heroForm, badgeText: e.target.value })}
              placeholder="Available for Internships"
            />
          </div>
          <div>
            <label className={labelCls}>Greeting</label>
            <input
              type="text"
              className={inputCls}
              value={heroForm.greeting}
              onChange={(e) => setHeroForm({ ...heroForm, greeting: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Display Name</label>
            <input
              type="text"
              required
              className={inputCls}
              value={heroForm.name}
              onChange={(e) => setHeroForm({ ...heroForm, name: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>Headline / Role</label>
          <input
            type="text"
            required
            className={inputCls}
            value={heroForm.headline}
            onChange={(e) => setHeroForm({ ...heroForm, headline: e.target.value })}
          />
        </div>

        <div>
          <label className={labelCls}>Hero Introduction Description</label>
          <textarea
            rows={3}
            required
            className={inputCls}
            value={heroForm.description}
            onChange={(e) => setHeroForm({ ...heroForm, description: e.target.value })}
          />
        </div>
      </div>

      {/* Socials & Resume */}
      <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/5 space-y-4">
        <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">
          Quick Links &amp; Resume PDF
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>GitHub URL</label>
            <input
              type="url"
              className={inputCls}
              value={heroForm.githubUrl}
              onChange={(e) => setHeroForm({ ...heroForm, githubUrl: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>LinkedIn URL</label>
            <input
              type="url"
              className={inputCls}
              value={heroForm.linkedinUrl}
              onChange={(e) => setHeroForm({ ...heroForm, linkedinUrl: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Email Address</label>
            <input
              type="email"
              className={inputCls}
              value={heroForm.email}
              onChange={(e) => setHeroForm({ ...heroForm, email: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Phone Label</label>
            <input
              type="text"
              className={inputCls}
              value={heroForm.phone}
              onChange={(e) => setHeroForm({ ...heroForm, phone: e.target.value })}
            />
          </div>
        </div>

        <div className="pt-2 space-y-2">
          <label className={labelCls}>Profile Photo (Upload or URL)</label>
          <div className="flex flex-wrap items-center gap-3">
            {heroForm.profileImage && (
              <div className="w-12 h-12 rounded-full overflow-hidden border border-cyan-400/40 flex-shrink-0">
                <img
                  src={heroForm.profileImage}
                  alt="Profile preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 hover:border-cyan-400/30 text-xs font-semibold text-slate-300 cursor-pointer transition-colors">
              <FaImage className="text-cyan-400" />
              <span>Upload Photo</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleProfileImageUpload}
                className="hidden"
              />
            </label>
            <input
              type="text"
              className={`${inputCls} flex-1 min-w-[200px]`}
              placeholder="/images/ajay_profile.jpg or https://..."
              value={heroForm.profileImage || ''}
              onChange={(e) => setHeroForm({ ...heroForm, profileImage: e.target.value })}
            />
          </div>
        </div>

        <div className="pt-2">
          <label className={labelCls}>Custom Resume PDF (Optional override, max 2MB)</label>
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 hover:border-cyan-400/30 text-sm text-slate-300 cursor-pointer transition-colors">
              <FaFilePdf className="text-rose-400" />
              <span>Upload New Resume PDF</span>
              <input
                type="file"
                accept="application/pdf"
                onChange={handleResumeUpload}
                className="hidden"
              />
            </label>
            <span className="text-xs font-mono text-slate-400">
              Active: {heroForm.resumeFileName || 'Default bundled resume'}
            </span>
            {heroForm.resumeDataUrl && (
              <button
                type="button"
                onClick={() =>
                  setHeroForm({
                    ...heroForm,
                    resumeDataUrl: '',
                    resumeFileName: 'Ajay_Sharma_Resume.pdf',
                  })
                }
                className="inline-flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300 cursor-pointer"
              >
                <FaTrash size={11} /> Revert to bundled PDF
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Developer DNA Code Snippet */}
      <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/5 space-y-3">
        <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">
          Mock IDE JSON Snippet
        </h3>
        <textarea
          rows={9}
          className={`${inputCls} font-mono text-xs`}
          value={heroForm.codeSnippet}
          onChange={(e) => setHeroForm({ ...heroForm, codeSnippet: e.target.value })}
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white font-bold py-3 px-6 rounded-xl shadow-glow cursor-pointer text-sm uppercase tracking-wider transition-all"
      >
        <FaSave size={14} />
        Save Hero Changes
      </button>
    </form>
  );
};

export default HeroEditor;
