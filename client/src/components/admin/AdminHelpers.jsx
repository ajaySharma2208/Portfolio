import { FaArrowUp, FaArrowDown, FaEdit, FaTrash, FaUndo } from 'react-icons/fa';

export const SectionEditorHeader = ({ title, subtitle, onReset }) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4 mb-6">
    <div>
      <h2 className="text-xl sm:text-2xl font-bold text-slate-100">{title}</h2>
      {subtitle && <p className="text-slate-400 text-sm mt-1">{subtitle}</p>}
    </div>
    {onReset && (
      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-amber-400/30 text-slate-300 hover:text-amber-300 text-xs font-semibold transition-all cursor-pointer w-fit"
      >
        <FaUndo size={11} />
        Reset Section
      </button>
    )}
  </div>
);

export const ItemActionButtons = ({
  index,
  total,
  onMoveUp,
  onMoveDown,
  onEdit,
  onDelete,
}) => (
  <div className="flex items-center gap-1.5 flex-shrink-0">
    {onMoveUp && (
      <button
        type="button"
        onClick={onMoveUp}
        disabled={index === 0}
        title="Move Up"
        className="p-2 rounded-lg bg-slate-950 border border-white/5 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/20 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
      >
        <FaArrowUp size={11} />
      </button>
    )}
    {onMoveDown && (
      <button
        type="button"
        onClick={onMoveDown}
        disabled={index === total - 1}
        title="Move Down"
        className="p-2 rounded-lg bg-slate-950 border border-white/5 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/20 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
      >
        <FaArrowDown size={11} />
      </button>
    )}
    {onEdit && (
      <button
        type="button"
        onClick={onEdit}
        title="Edit"
        className="p-2 rounded-lg bg-slate-950 border border-white/5 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400/30 transition-all cursor-pointer"
      >
        <FaEdit size={12} />
      </button>
    )}
    {onDelete && (
      <button
        type="button"
        onClick={onDelete}
        title="Delete"
        className="p-2 rounded-lg bg-slate-950 border border-white/5 text-rose-400 hover:bg-rose-500/10 hover:border-rose-400/30 transition-all cursor-pointer"
      >
        <FaTrash size={11} />
      </button>
    )}
  </div>
);

export const IconSelectGrid = ({ iconsMap, value, onChange, sizeCls = 'w-5 h-5' }) => (
  <div className="grid grid-cols-5 sm:grid-cols-8 gap-2 max-h-40 overflow-y-auto p-2.5 bg-slate-950 rounded-xl border border-white/10">
    {Object.entries(iconsMap).map(([key, item]) => {
      const selected = value === key;
      return (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          title={item.label}
          className={`flex flex-col items-center justify-center p-2 rounded-lg border transition-all cursor-pointer ${
            selected
              ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-glow'
              : 'bg-slate-900 border-white/5 hover:border-white/20 text-slate-400'
          }`}
        >
          {item.render(sizeCls)}
        </button>
      );
    })}
  </div>
);
