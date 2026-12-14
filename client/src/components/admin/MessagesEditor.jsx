import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-hot-toast';
import {
  FaEnvelopeOpen,
  FaEnvelope,
  FaTrash,
  FaSync,
  FaInbox,
} from 'react-icons/fa';
import { api, getAuthToken } from '../../services/api';
import { usePortfolio } from '../../context/portfolioStore';
import { SectionEditorHeader } from './AdminHelpers';

const MessagesEditor = () => {
  const { dbStatus } = usePortfolio();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(() => Boolean(getAuthToken()));

  const loadMessages = useCallback(async () => {
    if (!getAuthToken()) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const list = await api.getMessages();
      setMessages(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error('Failed to fetch messages:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!getAuthToken()) return;
    let active = true;
    api
      .getMessages()
      .then((list) => {
        if (!active) return;
        setMessages(Array.isArray(list) ? list : []);
      })
      .catch((err) => {
        console.error('Failed to fetch messages:', err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleToggleRead = async (msg) => {
    try {
      const updated = await api.toggleMessageRead(msg._id, !msg.read);
      setMessages((prev) => prev.map((m) => (m._id === msg._id ? updated : m)));
      toast.success(updated.read ? 'Marked as read' : 'Marked as unread');
    } catch (err) {
      toast.error(err.message || 'Failed to update message');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this message permanently?')) return;
    try {
      await api.deleteMessage(id);
      setMessages((prev) => prev.filter((m) => m._id !== id));
      toast.success('Message deleted');
    } catch (err) {
      toast.error(err.message || 'Failed to delete message');
    }
  };

  return (
    <div className="space-y-6">
      <SectionEditorHeader
        title="Visitor Messages (MongoDB Inbox)"
        subtitle="Messages submitted through your portfolio Contact form are saved here in MongoDB."
      />

      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-slate-400">
          Total Messages: <strong className="text-cyan-400">{messages.length}</strong> (
          {messages.filter((m) => !m.read).length} unread)
        </span>
        <button
          type="button"
          onClick={loadMessages}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-xs font-semibold text-slate-300 hover:text-cyan-400 transition-colors cursor-pointer"
        >
          <FaSync size={11} className={loading ? 'animate-spin' : ''} />
          Refresh Inbox
        </button>
      </div>

      {dbStatus === 'offline' || !getAuthToken() ? (
        <div className="p-8 rounded-2xl bg-slate-900/50 border border-amber-400/20 text-center space-y-2">
          <FaInbox className="w-8 h-8 text-amber-400 mx-auto" />
          <p className="text-sm font-semibold text-amber-300">
            Backend Server / MongoDB Required
          </p>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Start your Express + MongoDB server (`npm run server`) and sign in with JWT to view and manage stored contact form messages.
          </p>
        </div>
      ) : loading ? (
        <div className="p-8 text-center text-sm font-mono text-slate-400">
          Loading messages from MongoDB...
        </div>
      ) : messages.length === 0 ? (
        <div className="p-10 rounded-2xl bg-slate-900/50 border border-white/5 text-center space-y-2">
          <FaInbox className="w-8 h-8 text-slate-600 mx-auto" />
          <p className="text-sm text-slate-400">No messages received yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className={`p-5 rounded-2xl border transition-all space-y-3 ${
                msg.read
                  ? 'bg-slate-900/40 border-white/5'
                  : 'bg-cyan-500/5 border-cyan-400/30 shadow-glow'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    {!msg.read && (
                      <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-mono uppercase">
                        New
                      </span>
                    )}
                    <h4 className="font-bold text-slate-100 text-base">{msg.subject}</h4>
                  </div>
                  <p className="text-xs text-cyan-400 mt-0.5">
                    {msg.name} &bull;{' '}
                    <a href={`mailto:${msg.email}`} className="underline hover:text-cyan-300">
                      {msg.email}
                    </a>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-slate-500 mr-2">
                    {new Date(msg.createdAt).toLocaleString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleToggleRead(msg)}
                    title={msg.read ? 'Mark Unread' : 'Mark Read'}
                    className="p-2 rounded-lg bg-slate-950 border border-white/10 text-cyan-400 hover:bg-cyan-500/10 cursor-pointer"
                  >
                    {msg.read ? <FaEnvelope size={12} /> : <FaEnvelopeOpen size={12} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(msg._id)}
                    title="Delete Message"
                    className="p-2 rounded-lg bg-slate-950 border border-white/10 text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                  >
                    <FaTrash size={12} />
                  </button>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line bg-slate-950/50 p-3.5 rounded-xl border border-white/5">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MessagesEditor;
