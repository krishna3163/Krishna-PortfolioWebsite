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
  const [activeTab, setActiveTab] = useState('chats'); // 'chats' | 'users'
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

  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Auto-authenticate if currentUser is Admin (kk3163019@gmail.com)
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

    const socket = io('http://localhost:5000');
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
      const res = await fetch('http://localhost:5000/api/chat/admin-status');
      const data = await res.json();
      if (data.success) setAdminStatus(data.status);
    } catch (e) {}
  };

  const fetchConversations = async () => {
    try {
      const query = new URLSearchParams();
      if (filterStatus !== 'all') query.append('status', filterStatus);
      if (searchQuery) query.append('search', searchQuery);

      const res = await fetch(`http://localhost:5000/api/chat/conversations?${query.toString()}`);
      const data = await res.json();
      if (data.success) setConversations(data.conversations);
    } catch (e) {}
  };

  // Fetch All Registered Users from MongoDB Atlas
  const fetchRegisteredUsers = async () => {
    setUsersLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/auth/admin-users?adminPassword=krishna123&adminEmail=${currentUser?.email || ''}`);
      const data = await res.json();
      if (data.success) {
        setRegisteredUsers(data.users);
      }
    } catch (e) {
      console.warn('Failed to fetch admin users:', e);
    } finally {
      setUsersLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchStatus();
      fetchConversations();
      fetchRegisteredUsers();
    }
  }, [isAuthenticated, filterStatus, searchQuery]);

  useEffect(() => {
    if (selectedConv) {
      fetch(`http://localhost:5000/api/chat/messages/${selectedConv.conversationId}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.success) setMessages(data.messages);
        });

      if (socketRef.current) {
        socketRef.current.emit('join_conversation', { conversationId: selectedConv.conversationId });
      }
    }
  }, [selectedConv]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleAdminAuth = (e) => {
    e.preventDefault();
    if (passwordInput === 'krishna123' || passwordInput === '@krishna0858L') {
      setIsAuthenticated(true);
      localStorage.setItem('krishna_admin_auth', 'true');
      setAuthError('');
    } else {
      setAuthError('Invalid Admin Password. Only Admin (kk3163019@gmail.com) can log in.');
    }
  };

  const handleToggleStatus = async (newStatus) => {
    setStatusLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/chat/admin-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, adminPassword: 'krishna123' })
      });
      const data = await res.json();
      if (data.success) setAdminStatus(data.admin.status);
    } catch (err) {} finally {
      setStatusLoading(false);
    }
  };

  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!replyInput.trim() || !selectedConv) return;

    setReplyLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/chat/reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversationId: selectedConv.conversationId,
          message: replyInput.trim(),
          adminPassword: 'krishna123'
        })
      });

      const data = await res.json();
      if (data.success) {
        setReplyInput('');
        setMessages((prev) => [...prev, data.message]);
        fetchConversations();
      }
    } catch (err) {} finally {
      setReplyLoading(false);
    }
  };

  const handleDeleteUser = async (userEmail) => {
    if (!window.confirm(`Are you sure you want to delete user ${userEmail} from MongoDB Atlas?`)) return;

    try {
      const res = await fetch('http://localhost:5000/api/auth/admin-user', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetEmail: userEmail, adminPassword: 'krishna123' })
      });
      const data = await res.json();
      if (data.success) {
        fetchRegisteredUsers();
      } else {
        alert(data.message);
      }
    } catch (e) {
      alert('Error deleting user');
    }
  };

  if (!isOpen) return null;

  const filteredUsers = registeredUsers.filter(u => 
    u.name?.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
    u.email?.toLowerCase().includes(userSearchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-5xl h-[85vh] bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[var(--bg-card)] border-b border-[var(--border-color)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--accent-emerald)]/10 border border-[var(--accent-emerald)]/30 text-[var(--accent-emerald)] flex items-center justify-center">
              <ShieldIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-[var(--text-main)]">
                Krishna's Admin Operator Dashboard
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Restricted to Admin (kk3163019@gmail.com) • MongoDB Atlas & Socket.io
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <div className="flex bg-[var(--bg-primary)] p-1 rounded-xl border border-[var(--border-color)]">
                <button
                  onClick={() => setActiveTab('chats')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    activeTab === 'chats' ? 'bg-[var(--accent-emerald)] text-white' : 'text-[var(--text-muted)]'
                  }`}
                >
                  Live Chats ({conversations.length})
                </button>
                <button
                  onClick={() => { setActiveTab('users'); fetchRegisteredUsers(); }}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    activeTab === 'users' ? 'bg-[var(--accent-emerald)] text-white' : 'text-[var(--text-muted)]'
                  }`}
                >
                  MongoDB Users ({registeredUsers.length})
                </button>
              </div>
            )}

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[var(--bg-primary)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-all"
            >
              <XIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ADMIN AUTHENTICATION GATE */}
        {!isAuthenticated ? (
          <div className="flex-1 flex items-center justify-center p-6">
            <form onSubmit={handleAdminAuth} className="w-full max-w-sm glass-panel p-6 rounded-2xl border border-[var(--border-color)] space-y-4 text-center">
              <KeyIcon className="w-10 h-10 text-[var(--accent-emerald)] mx-auto" />
              <div className="space-y-1">
                <h4 className="text-base font-bold text-[var(--text-main)]">Admin Login Gate</h4>
                <p className="text-xs text-[var(--text-muted)]">Sign in with Admin Credentials (kk3163019@gmail.com) to access panel.</p>
              </div>

              {authError && (
                <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                  {authError}
                </div>
              )}

              <input
                type="password"
                required
                placeholder="Enter Admin Password (@krishna0858L)"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-emerald)]"
              />

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[var(--accent-emerald)] text-white text-xs font-bold shadow-md"
              >
                Log In As Admin Operator
              </button>
            </form>
          </div>
        ) : (
          <div className="flex-1 flex flex-col overflow-hidden">
            
            {/* Operator Availability Toggle Bar */}
            <div className="px-6 py-2.5 bg-[var(--bg-primary)] border-b border-[var(--border-color)] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-[var(--text-muted)]">My Operator Status:</span>
                <div className="flex gap-1.5 p-1 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]">
                  <button
                    onClick={() => handleToggleStatus('online')}
                    disabled={statusLoading}
                    className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 ${
                      adminStatus === 'online' ? 'bg-emerald-500 text-slate-950 shadow-sm' : 'text-slate-400'
                    }`}
                  >
                    <span>🟢 Online</span>
                  </button>

                  <button
                    onClick={() => handleToggleStatus('offline')}
                    disabled={statusLoading}
                    className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 ${
                      adminStatus === 'offline' ? 'bg-rose-500 text-white shadow-sm' : 'text-slate-400'
                    }`}
                  >
                    <span>🔴 Offline</span>
                  </button>
                </div>
              </div>

              <div className="text-xs text-[var(--accent-emerald)] font-mono hidden sm:block">
                MongoDB Atlas Active Collection: <span className="font-bold">{activeTab === 'chats' ? 'portfolio.conversations' : 'portfolio.users'}</span>
              </div>
            </div>

            {/* TAB 1: LIVE CHATS */}
            {activeTab === 'chats' ? (
              <div className="flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
                
                {/* Conversations Sidebar (4 cols) */}
                <div className="md:col-span-4 border-r border-[var(--border-color)] flex flex-col bg-[var(--bg-primary)]/50">
                  <div className="p-3 border-b border-[var(--border-color)] space-y-2">
                    <input
                      type="text"
                      placeholder="Search visitor chats..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-emerald)]"
                    />

                    <div className="flex gap-1">
                      {['all', 'active', 'resolved'].map((st) => (
                        <button
                          key={st}
                          onClick={() => setFilterStatus(st)}
                          className={`flex-1 py-1 rounded text-[11px] font-semibold capitalize ${
                            filterStatus === st ? 'bg-[var(--accent-emerald)] text-white' : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto divide-y divide-[var(--border-color)]">
                    {conversations.length === 0 ? (
                      <div className="p-8 text-center text-xs text-[var(--text-dim)]">No conversations found.</div>
                    ) : (
                      conversations.map((conv) => {
                        const isSelected = selectedConv?.conversationId === conv.conversationId;
                        return (
                          <div
                            key={conv.conversationId}
                            onClick={() => setSelectedConv(conv)}
                            className={`p-3.5 cursor-pointer space-y-1 ${
                              isSelected ? 'bg-[var(--bg-card)] border-l-4 border-l-[var(--accent-emerald)]' : 'hover:bg-[var(--bg-card)]/50'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <h5 className="text-xs font-bold text-[var(--text-main)] truncate">{conv.visitorName}</h5>
                              <span className="text-[10px] text-[var(--text-dim)] font-mono">
                                {new Date(conv.lastMessageAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                            <div className="text-[11px] text-[var(--accent-emerald)] truncate">{conv.visitorEmail}</div>
                            <p className="text-[11px] text-[var(--text-muted)] truncate">{conv.lastMessage}</p>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Active Chat Pane (8 cols) */}
                <div className="md:col-span-8 flex flex-col bg-[var(--bg-secondary)]">
                  {selectedConv ? (
                    <>
                      <div className="p-4 bg-[var(--bg-card)] border-b border-[var(--border-color)] flex items-center justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-[var(--text-main)]">{selectedConv.visitorName}</h4>
                          <div className="text-xs text-[var(--accent-emerald)] font-medium">{selectedConv.visitorEmail}</div>
                        </div>
                      </div>

                      <div className="flex-1 p-4 overflow-y-auto space-y-3 font-sans text-xs">
                        {messages.map((msg, idx) => {
                          const isAdmin = msg.senderType === 'admin';
                          return (
                            <div key={msg.messageId || idx} className={`flex flex-col ${isAdmin ? 'items-end' : 'items-start'}`}>
                              <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl ${
                                isAdmin ? 'bg-[var(--accent-emerald)] text-white rounded-br-none shadow-md' : 'bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-main)] rounded-bl-none'
                              }`}>
                                <div className="text-[10px] font-bold mb-1 opacity-80">{isAdmin ? 'Krishna (Operator)' : msg.senderName}</div>
                                <p className="whitespace-pre-wrap">{msg.message}</p>
                              </div>
                            </div>
                          );
                        })}
                        <div ref={messagesEndRef} />
                      </div>

                      <form onSubmit={handleSendReply} className="p-3 bg-[var(--bg-card)] border-t border-[var(--border-color)] flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="Type real-time reply..."
                          value={replyInput}
                          onChange={(e) => setReplyInput(e.target.value)}
                          className="flex-1 px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-emerald)]"
                        />
                        <button
                          type="submit"
                          disabled={replyLoading || !replyInput.trim()}
                          className="px-4 py-2.5 rounded-xl bg-[var(--accent-emerald)] text-white font-bold text-xs flex items-center gap-1.5 hover:opacity-90 transition-all"
                        >
                          <SendIcon className="w-4 h-4" />
                          <span>Reply</span>
                        </button>
                      </form>
                    </>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-2 text-[var(--text-muted)]">
                      <SparklesIcon className="w-10 h-10 text-[var(--accent-emerald)]" />
                      <h4 className="text-sm font-bold text-[var(--text-main)]">Select a Visitor Chat</h4>
                      <p className="text-xs">Choose a conversation from the left sidebar to start chatting.</p>
                    </div>
                  )}
                </div>

              </div>
            ) : (
              /* TAB 2: REGISTERED USERS LIST (MongoDB Atlas) */
              <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-[var(--bg-primary)]">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-bold text-[var(--text-main)]">
                      Registered Users in MongoDB Atlas ({registeredUsers.length})
                    </h4>
                    <p className="text-xs text-[var(--text-muted)]">
                      All users who signed up via Email or Firebase Google Authentication
                    </p>
                  </div>

                  <input
                    type="text"
                    placeholder="Search name or email..."
                    value={userSearchQuery}
                    onChange={(e) => setUserSearchQuery(e.target.value)}
                    className="px-3.5 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-emerald)]"
                  />
                </div>

                <div className="overflow-x-auto border border-[var(--border-color)] rounded-xl bg-[var(--bg-card)]">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-muted)] uppercase text-[10px]">
                        <th className="p-3">User</th>
                        <th className="p-3">Email</th>
                        <th className="p-3">Auth Method</th>
                        <th className="p-3">Role</th>
                        <th className="p-3">Logins</th>
                        <th className="p-3">Last Active</th>
                        <th className="p-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-main)] font-sans">
                      {filteredUsers.length === 0 ? (
                        <tr>
                          <td colSpan="7" className="p-6 text-center text-xs text-[var(--text-dim)]">
                            No registered users found in MongoDB Atlas.
                          </td>
                        </tr>
                      ) : (
                        filteredUsers.map((u) => (
                          <tr key={u._id || u.email} className="hover:bg-[var(--bg-primary)]/50 transition-colors">
                            <td className="p-3 font-bold flex items-center gap-2">
                              {u.photoURL ? (
                                <img src={u.photoURL} alt={u.name} className="w-6 h-6 rounded-full border border-emerald-500/30" />
                              ) : (
                                <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold flex items-center justify-center">
                                  {u.name ? u.name.charAt(0) : 'U'}
                                </div>
                              )}
                              <span>{u.name}</span>
                            </td>
                            <td className="p-3 font-mono text-[11px] text-[var(--accent-emerald)]">{u.email}</td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                u.authProvider === 'google' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'bg-slate-500/10 text-slate-300'
                              }`}>
                                {u.authProvider === 'google' ? '🌐 Google (Firebase)' : '✉️ Email Auth'}
                              </span>
                            </td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                u.role === 'admin' ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400'
                              }`}>
                                {u.role}
                              </span>
                            </td>
                            <td className="p-3 font-mono">{u.loginCount || 1}</td>
                            <td className="p-3 text-[11px] text-[var(--text-muted)]">
                              {new Date(u.lastLogin || u.createdAt).toLocaleDateString()}
                            </td>
                            <td className="p-3 text-right">
                              {u.email.toLowerCase() !== 'kk3163019@gmail.com' && (
                                <button
                                  onClick={() => handleDeleteUser(u.email)}
                                  className="px-2.5 py-1 rounded bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] font-semibold hover:bg-red-500/20 transition-all"
                                >
                                  Delete
                                </button>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
};
