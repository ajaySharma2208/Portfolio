export const inputCls =
  'block w-full px-3.5 py-2.5 bg-slate-900 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-slate-200 placeholder-slate-600 text-sm transition-colors';

export const labelCls =
  'text-xs font-mono text-slate-400 uppercase tracking-wider block mb-1.5';

export const moveItem = (arr, fromIdx, toIdx) => {
  if (toIdx < 0 || toIdx >= arr.length) return arr;
  const copy = [...arr];
  const [item] = copy.splice(fromIdx, 1);
  copy.splice(toIdx, 0, item);
  return copy;
};
