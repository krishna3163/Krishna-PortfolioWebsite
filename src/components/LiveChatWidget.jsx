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

// Simple MessageSquareIcon definition if needed
const ChatIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" {...props}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
);

export const LiveChatWidget = ({ onOpenAdmin }) => {
  const [isOpen, setIsOpen] = useState(false);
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
  const [isTyping, setIsTyping] = useState(false);
  const [adminTyping, setAdminTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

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

  // Fetch Current Admin Status
  const fetchAdminStatus = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/chat/admin-status');
      const data = await res.json();
      if (data.success) {
        setAdminInfo({
          status: data.status,
          offlineText: data.offlineText,
          displayBadge: data.displayBadge
        });
      }
    } catch (err) {
      console.warn('⚠️ Could not connect to chat backend.');
    }
  };

  useEffect(() => {
    fetchAdminStatus();
    const interval = setInterval(fetchAdminStatus, 30000); // refresh every 30s
    return () => clearInterval(interval);
  }, []);

  // Connect Real-time WebSockets
  useEffect(() => {
    const socket = io('http://localhost:5000');
    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('⚡ Socket.io connected for chat widget');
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
      fetch(`http://localhost:5000/api/chat/messages/${conversationId}`)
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
  }, [messages, adminTyping]);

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

  const handleOfflineSubmit = async (e) => {
    e.preventDefault();
    if (!visitorInfo.name || !visitorInfo.email || !inputMessage) return;

    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/chat/offline-message', {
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
            Chat with Krishna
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
                  Krishna Kumar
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

          {/* Mode 1: ONLINE REAL-TIME CHAT */}
          {adminInfo.status === 'online' ? (
            <div className="flex-1 flex flex-col overflow-hidden">
              
              {/* Messages Body */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs font-sans">
                
                {/* Greeting Note */}
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[11px] leading-relaxed">
                  👋 <strong>Hi! I'm Krishna.</strong> Ask me anything about my Spring Boot microservices, AI integrations, or internship opportunities!
                </div>

                {messages.map((msg, idx) => {
                  const isUser = msg.senderType === 'visitor';
                  return (
                    <div
                      key={msg.messageId || idx}
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                          isUser
                            ? 'bg-[var(--accent-emerald)] text-white rounded-br-none shadow-md'
                            : 'bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-main)] rounded-bl-none'
                        }`}
                      >
                        {!isUser && (
                          <div className="text-[10px] font-bold text-[var(--accent-emerald)] mb-1">
                            Krishna (Software Engineer)
                          </div>
                        )}
                        <p className="whitespace-pre-wrap">{msg.message}</p>
                      </div>
                      <span className="text-[9px] text-[var(--text-dim)] pt-1 px-1">
                        {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  );
                })}

                {/* Admin Typing Indicator */}
                {adminTyping && (
                  <div className="flex items-center gap-1.5 text-[11px] text-[var(--accent-emerald)] italic py-1">
                    <SparklesIcon className="w-3.5 h-3.5 animate-spin" />
                    <span>Krishna is typing...</span>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Form */}
              <form onSubmit={handleSendMessage} className="p-3 bg-[var(--bg-card)] border-t border-[var(--border-color)] flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  className="flex-1 px-3.5 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-emerald)]"
                />
                <button
                  type="submit"
                  disabled={!inputMessage.trim()}
                  className="p-2.5 rounded-xl bg-[var(--accent-emerald)] text-white hover:opacity-90 disabled:opacity-40 transition-all"
                >
                  <SendIcon className="w-4 h-4" />
                </button>
              </form>

            </div>
          ) : (
            /* Mode 2: OFFLINE MESSAGE FORM */
            <div className="flex-1 p-5 overflow-y-auto space-y-4">
              
              {offlineSubmitted ? (
                <div className="text-center space-y-3 py-8 animate-in fade-in duration-300">
                  <CheckCircleIcon className="w-12 h-12 text-[var(--accent-emerald)] mx-auto animate-bounce" />
                  <h4 className="text-base font-bold text-[var(--text-main)]">Message Sent Successfully!</h4>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    Krishna has received an email alert and will reply to <span className="font-semibold text-[var(--text-main)]">{visitorInfo.email}</span> as soon as possible.
                  </p>
                  <button
                    onClick={() => setOfflineSubmitted(false)}
                    className="px-4 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs text-[var(--text-main)] hover:border-[var(--accent-emerald)]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleOfflineSubmit} className="space-y-3">
                  <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 space-y-1">
                    <div className="font-bold text-amber-400">🔴 Krishna is currently offline</div>
                    <p className="text-[11px] text-slate-400">
                      Leave a message below. Krishna will receive an instant email notification and reply shortly.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-[var(--text-muted)]">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Verma"
                      value={visitorInfo.name}
                      onChange={(e) => setVisitorInfo({ ...visitorInfo, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-emerald)]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-[var(--text-muted)]">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. rahul@example.com"
                      value={visitorInfo.email}
                      onChange={(e) => setVisitorInfo({ ...visitorInfo, email: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-emerald)]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-[var(--text-muted)]">Subject (Optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. Project Inquiry"
                      value={visitorInfo.subject}
                      onChange={(e) => setVisitorInfo({ ...visitorInfo, subject: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-emerald)]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-[var(--text-muted)]">Message *</label>
                    <textarea
                      required
                      rows="3"
                      placeholder="Type your message here..."
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-emerald)] resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[var(--accent-emerald)] to-[var(--accent-teal)] text-white text-xs font-bold shadow-md hover:opacity-95 transition-all flex items-center justify-center gap-2"
                  >
                    {loading ? 'Sending Message...' : 'Send Message'}
                  </button>
                </form>
              )}

            </div>
          )}

        </div>
      )}
    </>
  );
};
