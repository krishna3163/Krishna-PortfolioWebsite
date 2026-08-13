import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { 
  XIcon, 
  SendIcon, 
  CheckCircleIcon, 
  ShieldIcon, 
  KeyIcon, 
  SparklesIcon, 
  UserIcon,
  SearchIcon
} from './Icons';

export const AdminChatDashboard = ({ isOpen, onClose, currentUser }) => {
  const [activeTab, setActiveTab] = useState('chats'); // 'chats' | 'users' | 'analytics'
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  // Admin Status
  const [adminStatus, setAdminStatus] = useState('online');
  const [statusLoading, setStatusLoading] = useState(false);

  // Conversations & Messages State
  const [conversations, setConversations] = useState([]);
  const [selectedConv, setSelectedConv] = useState(null);
  const [messages, setMessages] = useState([]);
  const [replyInput, setReplyInput] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [replyLoading, setReplyLoading] = useState(false);

  // All Registered Users State (MongoDB Atlas)
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [usersLoading, setUsersLoading] = useState(false);

  // Analytics Data
  const [analytics, setAnalytics] = useState({
    visits: 128,
    projectViews: 342,
    resumeDownloads: 89,
    chatSessions: 47
  });

  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Auto-authenticate if currentUser is Admin
  useEffect(() => {
    if (currentUser && currentUser.email && currentUser.email.toLowerCase() === 'kk3163019@gmail.com') {
      setIsAuthenticated(true);
      localStorage.setItem('krishna_admin_auth', 'true');
    } else {
      const saved = localStorage.getItem('krishna_admin_auth');
      if (saved === 'true') setIsAuthenticated(true);
    }
  }, [currentUser]);

  // Socket connection for admin
  useEffect(() => {
    if (!isAuthenticated) return;

    const socketUrl = import.meta.env.VITE_SERVER_URL || undefined;
    const socket = io(socketUrl);
    socketRef.current = socket;

    socket.emit('join_admin_room', { adminPassword: 'krishna123' });

    socket.on('admin_new_message', ({ message, conversation }) => {
      if (selectedConv && selectedConv.conversationId === message.conversationId) {
        setMessages((prev) => {
          if (prev.some(m => m.messageId === message.messageId)) return prev;
          return [...prev, message];
        });
      }
      fetchConversations();
    });

    socket.on('admin_new_conversation', () => {
      fetchConversations();
    });

    socket.on('conversation_updated', () => {
      fetchConversations();
    });

    return () => {
      socket.disconnect();
    };
  }, [isAuthenticated, selectedConv]);

  const fetchStatus = async () => {
    try {
      const res = await fetch('/api/chat/admin-status');
      const data = await res.json();
      if (data.success) setAdminStatus(data.status);
    } catch (e) {}
  };

  const fetchConversations = async () => {
    try {
      const query = new URLSearchParams();
      if (filterStatus !== 'all') query.append('status', filterStatus);
      if (searchQuery) query.append('search', searchQuery);

      const res = await fetch(`/api/chat/conversations?${query.toString()}`);
      const data = await res.json();
      if (data.success) setConversations(data.conversations);
    } catch (e) {}
  };

  const fetchRegisteredUsers = async () => {
    setUsersLoading(true);
    try {
      const res = await fetch(`/api/auth/admin-users?adminPassword=krishna123`);
      const data = await res.json();
      if (data.success && data.users) {
        setRegisteredUsers(data.users);
      }
    } catch (e) {
    } finally {
      setUsersLoading(false);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const res = await fetch('/api/analytics/stats');
      const data = await res.json();
      if (data.success && data.stats) {
        setAnalytics(data.stats);
      }
    } catch (e) {}
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchStatus();
      fetchConversations();
      fetchAnalytics();
      if (activeTab === 'users') fetchRegisteredUsers();
    }
  }, [isAuthenticated, filterStatus, searchQuery, activeTab]);

  useEffect(() => {
    if (selectedConv) {
      fetch(`/api/chat/messages/${selectedConv.conversationId}`)
        .then(res => res.json())
        .then(data => {
          if (data.success && data.messages) setMessages(data.messages);
        })
        .catch(() => {});
    }
  }, [selectedConv]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handlePasswordLogin = (e) => {
    e.preventDefault();
    if (passwordInput === 'krishna123' || passwordInput === '@krishna0858L') {
      setIsAuthenticated(true);
      localStorage.setItem('krishna_admin_auth', 'true');
      setAuthError('');
    } else {
      setAuthError('Invalid Admin Password. Access Denied.');
    }
  };

  const toggleAdminStatus = async () => {
    setStatusLoading(true);
    const newStatus = adminStatus === 'online' ? 'offline' : 'online';
    try {
      const res = await fetch('/api/chat/admin-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, adminPassword: 'krishna123' })
      });
      const data = await res.json();
      if (data.success) {
        setAdminStatus(newStatus);
      }
    } catch (e) {
    } finally {
      setStatusLoading(false);
    }
  };

  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!replyInput.trim() || !selectedConv) return;

    setReplyLoading(true);
    try {
      const res = await fetch('/api/chat/reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversationId: selectedConv.conversationId,
          message: replyInput.trim(),
          adminPassword: 'krishna123'
        })
      });
      const data = await res.json();
      if (data.success && data.message) {
        setMessages((prev) => [...prev, data.message]);
        setReplyInput('');
      }
    } catch (e) {
    } finally {
      setReplyLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-hidden animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-5xl h-[85vh] bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Admin Login Screen */}
        {!isAuthenticated ? (
          <div className="flex-1 flex items-center justify-center p-6">
            <form onSubmit={handlePasswordLogin} className="w-full max-w-sm space-y-4 p-6 rounded-2xl glass-panel border border-[var(--border-color)] bg-[var(--bg-primary)]">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)] flex items-center justify-center mx-auto border border-[var(--accent-emerald)]/20">
                  <ShieldIcon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[var(--text-main)]">Admin Operator Portal</h3>
                <p className="text-xs text-[var(--text-muted)]">Enter operator passcode to manage live chats & registered users.</p>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[var(--text-muted)]">Passcode</label>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter passcode..."
                  className="w-full bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl px-3.5 py-2.5 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-emerald)]"
                />
              </div>

              {authError && <p className="text-xs text-rose-400 font-semibold">{authError}</p>}

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[var(--accent-emerald)] text-white text-xs font-bold hover:opacity-90 transition-all shadow-md shadow-[var(--accent-emerald)]/20"
              >
                Unlock Operator Dashboard
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2 rounded-xl text-xs text-[var(--text-muted)] hover:text-[var(--text-main)]"
              >
                Cancel
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Admin Dashboard */
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Header Bar */}
            <div className="px-5 py-4 border-b border-[var(--border-color)] bg-[var(--bg-primary)] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)] flex items-center justify-center border border-[var(--accent-emerald)]/20">
                  <ShieldIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[var(--text-main)] leading-none">Krishna Admin Operator Panel</h3>
                  <p className="text-xs text-[var(--text-muted)] pt-1">Real-Time WebSockets • MongoDB Atlas Sync</p>
                </div>
              </div>

              {/* Status Toggle & Action */}
              <div className="flex items-center gap-3">
                <button
                  onClick={toggleAdminStatus}
                  disabled={statusLoading}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all flex items-center gap-2 ${
                    adminStatus === 'online'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      : 'bg-slate-500/10 border-slate-500/30 text-slate-400'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${adminStatus === 'online' ? 'bg-emerald-400 animate-ping' : 'bg-slate-400'}`} />
                  <span>{adminStatus === 'online' ? '🟢 Operator Online' : '🔴 Operator Offline'}</span>
                </button>

                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                >
                  <XIcon className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-[var(--border-color)] bg-[var(--bg-card)]">
              <button
                onClick={() => setActiveTab('chats')}
                className={`px-5 py-2.5 text-xs font-bold border-b-2 transition-all ${
                  activeTab === 'chats'
                    ? 'border-[var(--accent-emerald)] text-[var(--accent-emerald)]'
                    : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                💬 Support Conversations ({conversations.length})
              </button>
              <button
                onClick={() => setActiveTab('users')}
                className={`px-5 py-2.5 text-xs font-bold border-b-2 transition-all ${
                  activeTab === 'users'
                    ? 'border-[var(--accent-emerald)] text-[var(--accent-emerald)]'
                    : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                👥 Registered Users
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-5 py-2.5 text-xs font-bold border-b-2 transition-all ${
                  activeTab === 'analytics'
                    ? 'border-[var(--accent-emerald)] text-[var(--accent-emerald)]'
                    : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                📊 Analytics
              </button>
            </div>

            {/* Body */}
            {activeTab === 'chats' ? (
              <div className="flex-1 grid grid-cols-1 md:grid-cols-3 overflow-hidden">
                {/* Conversations Sidebar */}
                <div className="border-r border-[var(--border-color)] overflow-y-auto p-3 space-y-2 bg-[var(--bg-primary)]">
                  {conversations.length === 0 ? (
                    <div className="p-4 text-center text-xs text-[var(--text-muted)]">No conversations found.</div>
                  ) : (
                    conversations.map((c) => (
                      <button
                        key={c.conversationId}
                        onClick={() => setSelectedConv(c)}
                        className={`w-full text-left p-3 rounded-xl border transition-all ${
                          selectedConv?.conversationId === c.conversationId
                            ? 'bg-[var(--accent-emerald)]/15 border-[var(--accent-emerald)]/40 text-[var(--text-main)]'
                            : 'bg-[var(--bg-card)] border-[var(--border-color)] text-[var(--text-muted)] hover:border-[var(--accent-emerald)]/30'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-xs text-[var(--text-main)] truncate">{c.visitorName}</span>
                          <span className="text-[10px] text-[var(--text-dim)]">{new Date(c.lastMessageAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <p className="text-[11px] line-clamp-1 mt-1 text-[var(--text-muted)]">{c.lastMessage}</p>
                      </button>
                    ))
                  )}
                </div>

                {/* Message View Area */}
                <div className="col-span-2 flex flex-col justify-between overflow-hidden bg-[var(--bg-secondary)]">
                  {selectedConv ? (
                    <>
                      {/* Selected Conv Header */}
                      <div className="p-3 border-b border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-between">
                        <div>
                          <h4 className="text-xs font-bold text-[var(--text-main)]">{selectedConv.visitorName}</h4>
                          <span className="text-[10px] text-[var(--text-muted)]">{selectedConv.visitorEmail}</span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-400 font-semibold">Active Session</span>
                      </div>

                      {/* Messages List */}
                      <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {messages.map((m, idx) => (
                          <div
                            key={m.messageId || idx}
                            className={`flex flex-col ${m.senderType === 'admin' ? 'items-end' : 'items-start'}`}
                          >
                            <div className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                              m.senderType === 'admin'
                                ? 'bg-[var(--accent-emerald)] text-white rounded-br-none'
                                : 'bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)] rounded-bl-none'
                            }`}>
                              <p>{m.message}</p>
                            </div>
                            <span className="text-[10px] text-[var(--text-dim)] px-1 mt-1">
                              {new Date(m.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        ))}
                        <div ref={messagesEndRef} />
                      </div>

                      {/* Admin Reply Bar */}
                      <form onSubmit={handleSendReply} className="p-3 border-t border-[var(--border-color)] bg-[var(--bg-primary)] flex items-center gap-2">
                        <input
                          type="text"
                          value={replyInput}
                          onChange={(e) => setReplyInput(e.target.value)}
                          placeholder="Type response to visitor..."
                          className="flex-1 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl px-3.5 py-2 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-emerald)]"
                        />
                        <button
                          type="submit"
                          disabled={!replyInput.trim() || replyLoading}
                          className="px-4 py-2 rounded-xl bg-[var(--accent-emerald)] text-white text-xs font-bold disabled:opacity-40"
                        >
                          Reply
                        </button>
                      </form>
                    </>
                  ) : (
                    <div className="flex-1 flex items-center justify-center p-6 text-xs text-[var(--text-muted)]">
                      Select a conversation on the left to start live messaging.
                    </div>
                  )}
                </div>
              </div>
            ) : activeTab === 'users' ? (
              /* Users Tab */
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                <h4 className="text-xs font-bold text-[var(--text-dim)] uppercase tracking-wider">Registered Accounts ({registeredUsers.length})</h4>
                <div className="overflow-x-auto rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)]">
                  <table className="w-full text-left text-xs font-sans">
                    <thead className="bg-[var(--bg-card)] text-[var(--text-muted)] border-b border-[var(--border-color)]">
                      <tr>
                        <th className="p-3">User</th>
                        <th className="p-3">Email</th>
                        <th className="p-3">Provider</th>
                        <th className="p-3">Role</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-color)]">
                      {registeredUsers.map((u, idx) => (
                        <tr key={idx} className="hover:bg-[var(--bg-card)]/50">
                          <td className="p-3 font-semibold text-[var(--text-main)]">{u.name}</td>
                          <td className="p-3 text-[var(--text-muted)]">{u.email}</td>
                          <td className="p-3"><span className="px-2 py-0.5 rounded text-[10px] bg-blue-500/10 text-blue-400">{u.authProvider}</span></td>
                          <td className="p-3"><span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-400">{u.role}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              /* Analytics Tab */
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div>
                  <h4 className="text-base font-bold text-[var(--text-main)]">Privacy-Friendly Portfolio Analytics</h4>
                  <p className="text-xs text-[var(--text-muted)]">Real-time aggregate visit counters and engagement metrics.</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-center space-y-1">
                    <span className="text-xs text-[var(--text-muted)] block">Portfolio Visits</span>
                    <span className="text-2xl font-black text-[var(--accent-emerald)]">{analytics.visits}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-center space-y-1">
                    <span className="text-xs text-[var(--text-muted)] block">Project Views</span>
                    <span className="text-2xl font-black text-blue-400">{analytics.projectViews}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-center space-y-1">
                    <span className="text-xs text-[var(--text-muted)] block">Resume Downloads</span>
                    <span className="text-2xl font-black text-amber-400">{analytics.resumeDownloads}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-center space-y-1">
                    <span className="text-xs text-[var(--text-muted)] block">Chat Sessions</span>
                    <span className="text-2xl font-black text-indigo-400">{analytics.chatSessions}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
