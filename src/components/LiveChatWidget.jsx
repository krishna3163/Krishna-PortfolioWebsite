import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { 
  SendIcon, 
  XIcon, 
  MessageSquareIcon, 
  UserIcon, 
  CheckCircleIcon, 
  SparklesIcon,
  ShieldIcon
} from './Icons';

const ChatIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" {...props}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
);

export const LiveChatWidget = ({ onOpenAdmin }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('live'); // 'live' | 'ai'

  const [adminInfo, setAdminInfo] = useState({
    status: 'online',
    offlineText: 'Usually replies instantly',
    displayBadge: '🟢 Online'
  });

  // Visitor Identification
  const [visitorId, setVisitorId] = useState('');
  const [conversationId, setConversationId] = useState('');
  const [visitorInfo, setVisitorInfo] = useState({ name: '', email: '', subject: '' });
  const [hasInfo, setHasInfo] = useState(false);

  // Chat State
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [adminTyping, setAdminTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  // AI Assistant State
  const [aiMessages, setAiMessages] = useState([
    { id: 'ai-welcome', sender: 'ai', text: 'Hi! I am Krishna\'s AI Assistant 🤖. Ask me anything about Krishna\'s Spring Boot projects, 100+ LeetCode solutions, skills, or resume!' }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // Offline Form State
  const [offlineSubmitted, setOfflineSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Initialize Visitor ID & Storage
  useEffect(() => {
    let savedId = localStorage.getItem('krishna_chat_visitor_id');
    if (!savedId) {
      savedId = `vis_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      localStorage.setItem('krishna_chat_visitor_id', savedId);
    }
    setVisitorId(savedId);

    const savedConv = localStorage.getItem('krishna_chat_conv_id');
    if (savedConv) setConversationId(savedConv);

    const savedInfo = localStorage.getItem('krishna_chat_visitor_info');
    if (savedInfo) {
      try {
        const parsed = JSON.parse(savedInfo);
        setVisitorInfo(parsed);
        if (parsed.name && parsed.email) setHasInfo(true);
      } catch (e) {}
    }
  }, []);

  // Fetch Admin Status
  const fetchAdminStatus = async () => {
    try {
      const res = await fetch('/api/chat/admin-status');
      const data = await res.json();
      if (data.success) {
        setAdminInfo({
          status: data.status,
          offlineText: data.offlineText,
          displayBadge: data.displayBadge
        });
      }
    } catch (err) {}
  };

  useEffect(() => {
    fetchAdminStatus();
    const interval = setInterval(fetchAdminStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  // Connect Real-time WebSockets
  useEffect(() => {
    const socketUrl = import.meta.env.VITE_SERVER_URL || undefined;
    const socket = io(socketUrl);
    socketRef.current = socket;

    socket.on('connect', () => {
      if (conversationId) {
        socket.emit('join_conversation', { conversationId });
      }
    });

    socket.on('admin_status_changed', (data) => {
      setAdminInfo({
        status: data.status,
        offlineText: data.offlineText,
        displayBadge: data.displayBadge
      });
    });

    socket.on('new_chat_message', (msg) => {
      setMessages((prev) => {
        if (prev.some((m) => m.messageId === msg.messageId)) return prev;
        return [...prev, msg];
      });

      if (msg.senderType === 'admin' && !isOpen) {
        setUnreadCount((prev) => prev + 1);
      }
    });

    socket.on('user_typing_start', ({ senderType }) => {
      if (senderType === 'admin') setAdminTyping(true);
    });

    socket.on('user_typing_stop', ({ senderType }) => {
      if (senderType === 'admin') setAdminTyping(false);
    });

    return () => {
      socket.disconnect();
    };
  }, [conversationId, isOpen]);

  // Load existing messages for conversation
  useEffect(() => {
    if (conversationId) {
      fetch(`/api/chat/messages/${conversationId}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.messages) {
            setMessages(data.messages);
          }
        })
        .catch(() => {});
    }
  }, [conversationId]);

  // Auto Scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, aiMessages, adminTyping, aiLoading]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    let convId = conversationId;
    if (!convId) {
      convId = `conv_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      setConversationId(convId);
      localStorage.setItem('krishna_chat_conv_id', convId);
      if (socketRef.current) {
        socketRef.current.emit('join_conversation', { conversationId: convId });
      }
    }

    const msgData = {
      conversationId: convId,
      senderType: 'visitor',
      senderName: visitorInfo.name || 'Visitor',
      message: inputMessage.trim(),
      visitorId,
      visitorEmail: visitorInfo.email || ''
    };

    if (socketRef.current) {
      socketRef.current.emit('send_chat_message', msgData);
    }

    setInputMessage('');
  };

  const handleAiAsk = async (e) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    const userText = aiInput.trim();
    const userMsg = { id: `user-${Date.now()}`, sender: 'user', text: userText };
    setAiMessages(prev => [...prev, userMsg]);
    setAiInput('');
    setAiLoading(true);

    try {
      const res = await fetch('/api/ai/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: userText })
      });
      const data = await res.json();
      setAiLoading(false);
      if (data.success && data.answer) {
        setAiMessages(prev => [...prev, { id: `ai-${Date.now()}`, sender: 'ai', text: data.answer }]);
      } else {
        setAiMessages(prev => [...prev, { id: `ai-${Date.now()}`, sender: 'ai', text: 'Sorry, I couldn\'t process that question right now.' }]);
      }
    } catch (err) {
      setAiLoading(false);
      setAiMessages(prev => [...prev, { id: `ai-${Date.now()}`, sender: 'ai', text: 'Krishna is a Java Backend Developer with 100+ LeetCode solved. Feel free to contact him at kk3163019@gmail.com!' }]);
    }
  };

  const handleOfflineSubmit = async (e) => {
    e.preventDefault();
    if (!visitorInfo.name || !visitorInfo.email || !inputMessage) return;

    setLoading(true);
    try {
      const res = await fetch('/api/chat/offline-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: visitorInfo.name,
          email: visitorInfo.email,
          subject: visitorInfo.subject || 'Offline Query',
          message: inputMessage,
          visitorId
        })
      });

      const data = await res.json();
      if (data.success) {
        setOfflineSubmitted(true);
        setHasInfo(true);
        localStorage.setItem('krishna_chat_visitor_info', JSON.stringify(visitorInfo));
        if (data.conversationId) {
          setConversationId(data.conversationId);
          localStorage.setItem('krishna_chat_conv_id', data.conversationId);
        }
      }
    } catch (err) {
      console.error('Failed to send offline message:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => {
            setIsOpen(!isOpen);
            setUnreadCount(0);
          }}
          className="group relative flex items-center gap-3 px-4 py-3 rounded-full bg-gradient-to-r from-[var(--accent-emerald)] to-[var(--accent-teal)] text-white shadow-2xl shadow-[var(--accent-emerald)]/30 hover:scale-105 active:scale-95 transition-all duration-300 border border-emerald-400/30"
          aria-label="Chat with Krishna"
        >
          <div className="relative">
            <ChatIcon className="w-5 h-5" />
            <span
              className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full ${
                adminInfo.status === 'online' ? 'bg-emerald-300 animate-ping' : 'bg-rose-400'
              }`}
            />
          </div>

          <span className="text-xs font-bold tracking-wide pr-1 hidden sm:inline">
            Chat & AI Assistant
          </span>

          {/* Unread Message Badge */}
          {unreadCount > 0 && (
            <span className="absolute -top-2 -left-2 px-2 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-extrabold animate-bounce shadow-md">
              {unreadCount}
            </span>
          )}
        </button>
      </div>

      {/* Live Chat Window Drawer */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 h-[540px] max-h-[85vh] rounded-2xl glass-panel border border-[var(--border-color)] shadow-2xl bg-[var(--bg-secondary)] flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-200">
          
          {/* Header */}
          <div className="px-4 py-3 bg-[var(--bg-card)] border-b border-[var(--border-color)] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center font-extrabold text-white text-sm">
                  K
                </div>
                <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[var(--bg-card)] ${
                  adminInfo.status === 'online' ? 'bg-emerald-400' : 'bg-slate-400'
                }`} />
              </div>

              <div>
                <h4 className="text-sm font-bold text-[var(--text-main)] leading-none">
                  Krishna Support & AI
                </h4>
                <div className="flex items-center gap-1.5 pt-1 text-[11px] font-medium">
                  <span className={adminInfo.status === 'online' ? 'text-emerald-400' : 'text-slate-400'}>
                    {adminInfo.status === 'online' ? '🟢 Online' : '🔴 Offline'}
                  </span>
                  <span className="text-[var(--text-dim)]">•</span>
                  <span className="text-[var(--text-muted)] text-[10px]">
                    {adminInfo.offlineText}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={onOpenAdmin}
                className="p-1.5 rounded-lg text-[var(--text-dim)] hover:text-[var(--accent-emerald)] transition-colors"
                title="Admin Portal Login"
              >
                <ShieldIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
              >
                <XIcon className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Mode Switch Tabs */}
          <div className="flex border-b border-[var(--border-color)] bg-[var(--bg-primary)]">
            <button
              onClick={() => setActiveTab('live')}
              className={`flex-1 py-2 text-xs font-bold text-center border-b-2 transition-all ${
                activeTab === 'live'
                  ? 'border-[var(--accent-emerald)] text-[var(--accent-emerald)]'
                  : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              💬 Live Chat
            </button>
            <button
              onClick={() => setActiveTab('ai')}
              className={`flex-1 py-2 text-xs font-bold text-center border-b-2 transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'ai'
                  ? 'border-[var(--accent-emerald)] text-[var(--accent-emerald)]'
                  : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <SparklesIcon className="w-3.5 h-3.5" />
              <span>🤖 AI Assistant</span>
            </button>
          </div>

          {/* Tab 1: Live Chat */}
          {activeTab === 'live' ? (
            <div className="flex-1 flex flex-col justify-between overflow-hidden">
              {/* Message List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.length === 0 ? (
                  <div className="p-4 text-center text-xs text-[var(--text-muted)] space-y-2">
                    <p className="font-semibold text-[var(--text-main)]">Send Krishna a direct message!</p>
                    <p>Whether it's an internship inquiry, project question, or tech discussion, he'll reply back.</p>
                  </div>
                ) : (
                  messages.map((msg, idx) => (
                    <div
                      key={msg.messageId || idx}
                      className={`flex flex-col ${
                        msg.senderType === 'visitor' ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div
                        className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                          msg.senderType === 'visitor'
                            ? 'bg-[var(--accent-emerald)] text-white rounded-br-none'
                            : 'bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)] rounded-bl-none'
                        }`}
                      >
                        <p>{msg.message}</p>
                      </div>
                      <span className="text-[10px] text-[var(--text-dim)] px-1 mt-1">
                        {new Date(msg.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  ))
                )}

                {/* Admin Typing Indicator */}
                {adminTyping && (
                  <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] italic">
                    <span className="w-2 h-2 rounded-full bg-[var(--accent-emerald)] animate-ping" />
                    <span>Krishna is typing a reply...</span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Chat Input Bar */}
              <form onSubmit={handleSendMessage} className="p-3 border-t border-[var(--border-color)] bg-[var(--bg-primary)] flex items-center gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Type your message to Krishna..."
                  className="flex-1 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl px-3.5 py-2 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-emerald)]"
                />
                <button
                  type="submit"
                  disabled={!inputMessage.trim()}
                  className="p-2.5 rounded-xl bg-[var(--accent-emerald)] text-white disabled:opacity-40 hover:opacity-90 transition-all shrink-0"
                >
                  <SendIcon className="w-4 h-4" />
                </button>
              </form>
            </div>
          ) : (
            /* Tab 2: AI Portfolio Assistant */
            <div className="flex-1 flex flex-col justify-between overflow-hidden">
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {aiMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-emerald-600 text-white rounded-br-none'
                          : 'bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)] rounded-bl-none'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    </div>
                  </div>
                ))}

                {aiLoading && (
                  <div className="flex items-center gap-2 text-xs text-emerald-400 italic">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>AI Assistant thinking...</span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* AI Quick Prompts */}
              <div className="px-3 py-1.5 flex flex-wrap gap-1 border-t border-[var(--border-color)] bg-[var(--bg-card)]/50">
                {[
                  "Best Spring Boot Project?",
                  "LeetCode DSA Stats?",
                  "Focus Pet Android App?",
                  "Is Krishna available for internship?"
                ].map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setAiInput(prompt);
                    }}
                    className="px-2 py-0.5 rounded text-[10px] bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--accent-emerald)] transition-all"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* AI Input Bar */}
              <form onSubmit={handleAiAsk} className="p-3 border-t border-[var(--border-color)] bg-[var(--bg-primary)] flex items-center gap-2">
                <input
                  type="text"
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder="Ask AI about Krishna's projects, skills..."
                  className="flex-1 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl px-3.5 py-2 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-emerald)]"
                />
                <button
                  type="submit"
                  disabled={!aiInput.trim() || aiLoading}
                  className="p-2.5 rounded-xl bg-[var(--accent-emerald)] text-white disabled:opacity-40 hover:opacity-90 transition-all shrink-0"
                >
                  <SendIcon className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

        </div>
      )}
    </>
  );
};
