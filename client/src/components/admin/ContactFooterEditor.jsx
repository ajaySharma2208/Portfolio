import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { FaPlus, FaSave, FaTimes } from 'react-icons/fa';
import { usePortfolio } from '../../context/portfolioStore';
import { CONTACT_ICONS, renderContactIcon } from '../../utils/iconRegistry';
import {
  SectionEditorHeader,
  IconSelectGrid,
  ItemActionButtons,
} from './AdminHelpers';
import { moveItem, inputCls, labelCls } from './adminUtils';

const EMPTY_INFO = {
  iconKey: 'email',
  label: '',
  value: '',
  href: '',
};

const ContactFooterEditor = () => {
  const { portfolioData, updateSection, resetSection } = usePortfolio();
  const [contactForm, setContactForm] = useState(portfolioData.contact);
  const [footerForm, setFooterForm] = useState(portfolioData.footer);

  const [editingInfoId, setEditingInfoId] = useState(null);
  const [infoForm, setInfoForm] = useState(EMPTY_INFO);

  const handleSaveText = (e) => {
    e.preventDefault();
    updateSection('contact', contactForm);
    updateSection('footer', footerForm);
    toast.success('Contact & Footer settings saved!');
  };

  const handleInfoSubmit = (e) => {
    e.preventDefault();
    if (!infoForm.label.trim() || !infoForm.value.trim()) {
      toast.error('Label and Value are required');
      return;
    }

    let nextItems;
    if (editingInfoId) {
      nextItems = contactForm.infoItems.map((item) =>
        item.id === editingInfoId ? { ...item, ...infoForm } : item
      );
      toast.success('Contact item updated!');
    } else {
      nextItems = [
        ...contactForm.infoItems,
        { id: `ci-${Date.now()}`, ...infoForm, href: infoForm.href || '#' },
      ];
      toast.success('Contact item added!');
    }

    const updatedContact = { ...contactForm, infoItems: nextItems };
    setContactForm(updatedContact);
    updateSection('contact', updatedContact);
    setEditingInfoId(null);
    setInfoForm(EMPTY_INFO);
  };

  const handleEditInfo = (item) => {
    setEditingInfoId(item.id);
    setInfoForm({
      iconKey: item.iconKey || 'email',
      label: item.label || '',
      value: item.value || '',
      href: item.href === '#' ? '' : item.href || '',
    });
  };

  const handleDeleteInfo = (id) => {
    const updatedContact = {
      ...contactForm,
      infoItems: contactForm.infoItems.filter((i) => i.id !== id),
    };
    setContactForm(updatedContact);
    updateSection('contact', updatedContact);
    toast.success('Contact item removed');
  };

  const handleReset = () => {
    if (window.confirm('Reset Contact & Footer sections to defaults?')) {
      setContactForm(resetSection('contact'));
      setFooterForm(resetSection('footer'));
      setEditingInfoId(null);
      setInfoForm(EMPTY_INFO);
      toast.success('Contact & Footer reset to defaults');
    }
  };

  return (
    <div className="space-y-8">
      <SectionEditorHeader
        title="Contact & Footer Manager"
        subtitle="Update your contact call-to-action, email/phone/location cards, and footer text."
        onReset={handleReset}
      />

      {/* Contact Text & Footer Form */}
      <form onSubmit={handleSaveText} className="space-y-6">
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/5 space-y-4">
          <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">
            Contact Call-to-Action
          </h3>
          <div>
            <label className={labelCls}>Heading</label>
            <input
              type="text"
              required
              className={inputCls}
              value={contactForm.heading}
              onChange={(e) => setContactForm({ ...contactForm, heading: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Subtext</label>
            <textarea
              rows={3}
              required
              className={inputCls}
              value={contactForm.subtext}
              onChange={(e) => setContactForm({ ...contactForm, subtext: e.target.value })}
            />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/5 space-y-4">
          <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">
            Footer Settings
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className={labelCls}>Role Subtitle</label>
              <input
                type="text"
                className={inputCls}
                value={footerForm.roleSubtitle}
                onChange={(e) => setFooterForm({ ...footerForm, roleSubtitle: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Copyright Name</label>
              <input
                type="text"
                className={inputCls}
                value={footerForm.copyrightName}
                onChange={(e) =>
                  setFooterForm({ ...footerForm, copyrightName: e.target.value })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Bottom Tagline</label>
              <input
                type="text"
                className={inputCls}
                value={footerForm.builtWithText}
                onChange={(e) =>
                  setFooterForm({ ...footerForm, builtWithText: e.target.value })
                }
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white font-bold py-3 px-6 rounded-xl shadow-glow cursor-pointer text-sm uppercase tracking-wider"
        >
          <FaSave size={14} />
          Save Contact &amp; Footer Text
        </button>
      </form>

      {/* Contact Info Cards CRUD */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4 border-t border-white/10">
        <form
          onSubmit={handleInfoSubmit}
          className="lg:col-span-5 p-5 rounded-2xl bg-slate-900/50 border border-white/10 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-cyan-400">
              {editingInfoId ? 'Edit Contact Card' : 'Add Contact Card'}
            </h3>
            {editingInfoId && (
              <button
                type="button"
                onClick={() => {
                  setEditingInfoId(null);
                  setInfoForm(EMPTY_INFO);
                }}
                className="text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                <FaTimes className="inline mr-1" size={10} /> Cancel
              </button>
            )}
          </div>

          <div>
            <label className={labelCls}>Label (e.g. Email, GitHub, Twitter)</label>
            <input
              type="text"
              required
              className={inputCls}
              value={infoForm.label}
              onChange={(e) => setInfoForm({ ...infoForm, label: e.target.value })}
            />
          </div>

          <div>
            <label className={labelCls}>Display Value</label>
            <input
              type="text"
              required
              className={inputCls}
              value={infoForm.value}
              onChange={(e) => setInfoForm({ ...infoForm, value: e.target.value })}
            />
          </div>

          <div>
            <label className={labelCls}>Link URL (Optional, leave blank for plain text)</label>
            <input
              type="text"
              className={inputCls}
              placeholder="mailto:... / https://... / tel:..."
              value={infoForm.href}
              onChange={(e) => setInfoForm({ ...infoForm, href: e.target.value })}
            />
          </div>

          <div>
            <label className={labelCls}>Icon</label>
            <IconSelectGrid
              iconsMap={CONTACT_ICONS}
              value={infoForm.iconKey}
              onChange={(key) => setInfoForm({ ...infoForm, iconKey: key })}
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-cyan-300 font-bold py-2.5 px-5 rounded-xl cursor-pointer text-xs uppercase tracking-wider"
          >
            {editingInfoId ? <FaSave size={12} /> : <FaPlus size={11} />}
            {editingInfoId ? 'Update Contact Card' : 'Add Contact Card'}
          </button>
        </form>

        <div className="lg:col-span-7 space-y-3">
          <h3 className="text-base font-bold text-slate-200">
            Contact Cards ({contactForm.infoItems.length})
          </h3>
          {contactForm.infoItems.map((item, idx) => (
            <div
              key={item.id}
              className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${
                editingInfoId === item.id
                  ? 'bg-cyan-500/5 border-cyan-400/40'
                  : 'bg-slate-900/60 border-white/5'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-slate-950 border border-white/5 flex items-center justify-center flex-shrink-0">
                  {renderContactIcon(item.iconKey)}
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase text-slate-500">{item.label}</div>
                  <div className="text-sm font-medium text-slate-200 truncate">{item.value}</div>
                </div>
              </div>
              <ItemActionButtons
                index={idx}
                total={contactForm.infoItems.length}
                onMoveUp={() => {
                  const next = {
                    ...contactForm,
                    infoItems: moveItem(contactForm.infoItems, idx, idx - 1),
                  };
                  setContactForm(next);
                  updateSection('contact', next);
                }}
                onMoveDown={() => {
                  const next = {
                    ...contactForm,
                    infoItems: moveItem(contactForm.infoItems, idx, idx + 1),
                  };
                  setContactForm(next);
                  updateSection('contact', next);
                }}
                onEdit={() => handleEditInfo(item)}
                onDelete={() => handleDeleteInfo(item.id)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactFooterEditor;
