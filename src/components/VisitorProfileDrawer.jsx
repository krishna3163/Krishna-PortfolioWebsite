import React, { useState, useEffect } from 'react';
import { XIcon, UserIcon, LogOutIcon, MessageSquareIcon, CheckCircleIcon, SparklesIcon, FileTextIcon } from './Icons';

export const VisitorProfileDrawer = ({ isOpen, onClose, currentUser, onLogout, onOpenChat }) => {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && currentUser && currentUser.email) {
      setLoading(true);
      fetch(`/api/chat/user-conversations?email=${encodeURIComponent(currentUser.email)}`)
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setConversations(data.conversations || []);
          }
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [isOpen, currentUser]);

  if (!isOpen || !currentUser) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-in fade-in duration-150">
      <div 
        className="w-full max-w-md bg-[var(--bg-secondary)] border-l border-[var(--border-color)] h-full overflow-y-auto p-6 flex flex-col justify-between space-y-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[var(--accent-emerald)]/20 text-[var(--accent-emerald)] flex items-center justify-center font-bold text-lg border border-[var(--accent-emerald)]/40 overflow-hidden">
                {currentUser.photoURL ? (
                  <img src={currentUser.photoURL} alt={currentUser.name} className="w-full h-full object-cover" />
                ) : (
                  (currentUser.name || 'U').charAt(0).toUpperCase()
                )}
              </div>
              <div>
                <h3 className="text-base font-bold text-[var(--text-main)]">
                  Hi, {currentUser.name || 'Visitor'} 👋
                </h3>
                <span className="text-xs text-[var(--text-muted)] block truncate max-w-[200px]">
                  {currentUser.email}
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-all"
            >
              <XIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Account Status */}
          <div className="p-4 rounded-xl glass-panel border border-[var(--border-color)] flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-[10px] uppercase font-bold text-[var(--text-dim)]">Account Type</span>
              <p className="text-xs font-semibold text-[var(--text-main)] flex items-center gap-1.5">
                <CheckCircleIcon className="w-4 h-4 text-emerald-400" />
                {currentUser.authProvider === 'google' ? 'Verified Google Sign-In' : 'Verified Email Account'}
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/20">
              Active
            </span>
          </div>

          {/* Previous Conversations */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-[var(--text-dim)] uppercase tracking-wider flex items-center gap-1.5">
                <MessageSquareIcon className="w-3.5 h-3.5 text-[var(--accent-emerald)]" />
                Your Support Conversations
              </h4>
              <button 
                onClick={() => { onClose(); onOpenChat(); }}
                className="text-xs font-semibold text-[var(--accent-emerald)] hover:underline"
              >
                + New Chat
              </button>
            </div>

            {loading ? (
              <div className="p-4 text-center text-xs text-[var(--text-muted)]">Loading conversations...</div>
            ) : conversations.length === 0 ? (
              <div className="p-4 text-center text-xs text-[var(--text-muted)] bg-[var(--bg-primary)] rounded-xl border border-[var(--border-color)]">
                No past chat history found. Start a live conversation anytime!
              </div>
            ) : (
              <div className="space-y-2">
                {conversations.map((c) => (
                  <div key={c.conversationId} className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] space-y-1">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[var(--text-main)] truncate max-w-[200px]">{c.subject}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] ${c.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-500/20 text-slate-400'}`}>
                        {c.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)] line-clamp-1">{c.lastMessage}</p>
                    <span className="text-[10px] text-[var(--text-dim)] block">{new Date(c.lastMessageAt).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer Logout */}
        <div className="pt-4 border-t border-[var(--border-color)]">
          <button
            onClick={() => {
              onLogout();
              onClose();
            }}
            className="w-full py-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-bold flex items-center justify-center gap-2 transition-all"
          >
            <LogOutIcon className="w-4 h-4" />
            <span>Sign Out of Account</span>
          </button>
        </div>

      </div>
    </div>
  );
};
