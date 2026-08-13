import React, { useState, useEffect } from 'react';
import { signInWithGoogleFirebase } from '../firebase';
import { 
  XIcon, 
  MailIcon, 
  ShieldIcon, 
  CheckCircleIcon, 
  KeyIcon, 
  UserIcon, 
  SparklesIcon, 
  CodeIcon, 
  ServerIcon,
  CpuIcon
} from './Icons';

// Eye Icons
const EyeIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" {...props}>
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const EyeOffIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" {...props}>
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/>
    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/>
    <path d="M6.61 6.61A13.52 13.52 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/>
    <line x1="2" x2="22" y1="2" y2="22"/>
  </svg>
);

// Google Icon
const GoogleIcon = (props) => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true" {...props}>
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
  </svg>
);

export const AuthModal = ({ isOpen, onClose, onLoginSuccess }) => {
  const [mode, setMode] = useState('login'); // 'login' | 'signup' | 'signup-otp' | 'profile' | 'forgot' | 'reset' | 'delete-confirm'
  
  // Inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [displayOtp, setDisplayOtp] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Active User Profile & Conversations
  const [activeUser, setActiveUser] = useState(null);
  const [userConversations, setUserConversations] = useState([]);

  // Feedback Alerts
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const savedUser = localStorage.getItem('krishna_user_session');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setActiveUser(user);
      } catch (e) {}
    }
  }, []);

  useEffect(() => {
    if (activeUser && activeUser.email) {
      fetch(`/api/chat/user-conversations?email=${encodeURIComponent(activeUser.email)}`)
        .then(res => res.json())
        .then(data => {
          if (data.success) setUserConversations(data.conversations);
        })
        .catch(() => {});
    }
  }, [activeUser, mode]);

  if (!isOpen) return null;

  const getPasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: '', color: 'bg-slate-700' };
    let score = 0;
    if (pass.length >= 6) score++;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass) && /[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    if (score <= 1) return { score: 33, label: 'Weak', color: 'bg-red-500' };
    if (score === 2) return { score: 66, label: 'Fair', color: 'bg-amber-500' };
    return { score: 100, label: 'Strong', color: 'bg-emerald-500' };
  };

  const strength = getPasswordStrength(password);

  const switchMode = (newMode) => {
    setMode(newMode);
    setErrorMsg('');
    setSuccessMsg('');
    setDisplayOtp('');
  };

  // Firebase Google Auth Handler (Syncs User Details to MongoDB Atlas)
  const handleGoogleAuth = async () => {
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const fbResult = await signInWithGoogleFirebase();
      if (!fbResult.success) {
        setErrorMsg(fbResult.message || 'Google sign-in popup closed or cancelled.');
        setLoading(false);
        return;
      }

      // Sync user data to MongoDB Atlas
      const syncRes = await fetch('/api/auth/google-sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fbResult.user)
      });

      const syncData = await syncRes.json();
      if (syncData.success) {
        setSuccessMsg('Signed in with Google! Saved in MongoDB Atlas.');
        setActiveUser(syncData.user);
        if (syncData.token) localStorage.setItem('krishna_auth_token', syncData.token);
        localStorage.setItem('krishna_user_session', JSON.stringify(syncData.user));
        if (onLoginSuccess) onLoginSuccess(syncData.user);
        setTimeout(() => switchMode('profile'), 1000);
      } else {
        setErrorMsg(syncData.message || 'Failed to sync user with database.');
      }
    } catch (err) {
      setErrorMsg('Error authenticating with Firebase Google Auth.');
    } finally {
      setLoading(false);
    }
  };

  // Login Submission
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please enter both email address and password.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (data.success) {
        setSuccessMsg(data.message);
        setActiveUser(data.user);
        if (data.token) localStorage.setItem('krishna_auth_token', data.token);
        if (rememberMe) {
          localStorage.setItem('krishna_user_session', JSON.stringify(data.user));
        }
        if (onLoginSuccess) onLoginSuccess(data.user);
        setTimeout(() => switchMode('profile'), 800);
      } else {
        setErrorMsg(data.message || 'Email or password is incorrect.');
      }
    } catch (err) {
      setErrorMsg('Backend server connection failed.');
    } finally {
      setLoading(false);
    }
  };

  // Signup Request
  const handleSignupRequest = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/auth/signup-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();

      if (data.success) {
        if (data.displayOtp) setDisplayOtp(data.displayOtp);
        setMode('signup-otp');
        setSuccessMsg(data.message || 'Verification code sent to your email.');
      } else {
        setErrorMsg(data.message || 'Error processing registration.');
      }
    } catch (err) {
      setErrorMsg('Failed to connect to authentication server.');
    } finally {
      setLoading(false);
    }
  };

  // Signup Verify OTP
  const handleSignupVerify = async (e) => {
    e.preventDefault();
    if (!otp) {
      setErrorMsg('Please enter the 6-digit verification code.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/auth/signup-verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      const data = await res.json();

      if (data.success) {
        setSuccessMsg('Account verified & saved in MongoDB Atlas!');
        setActiveUser(data.user);
        if (data.token) localStorage.setItem('krishna_auth_token', data.token);
        localStorage.setItem('krishna_user_session', JSON.stringify(data.user));
        if (onLoginSuccess) onLoginSuccess(data.user);
        setTimeout(() => switchMode('profile'), 1000);
      } else {
        setErrorMsg(data.message || 'The verification code is incorrect or expired.');
      }
    } catch (err) {
      setErrorMsg('Error verifying OTP code.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('krishna_user_session');
    localStorage.removeItem('krishna_auth_token');
    setActiveUser(null);
    if (onLoginSuccess) onLoginSuccess(null);
    switchMode('login');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
      <div 
        className="relative w-full max-w-4xl bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[520px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close authentication modal"
          className="absolute top-4 right-4 z-20 p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] focus:ring-2 focus:ring-[var(--accent-emerald)] focus:outline-none transition-all"
        >
          <XIcon className="w-5 h-5" />
        </button>

        {/* LEFT COLUMN: AUTH FORM */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6 overflow-y-auto">
          
          {/* Header */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--accent-emerald)] tracking-wider uppercase">
              <CodeIcon className="w-4 h-4" />
              <span>Firebase + MongoDB Authentication</span>
            </div>

            {mode === 'login' && (
              <>
                <h3 id="auth-modal-title" className="text-2xl font-extrabold text-[var(--text-main)]">Welcome back 👋</h3>
                <p className="text-xs text-[var(--text-muted)]">Sign in to continue your conversation with Krishna.</p>
              </>
            )}

            {mode === 'signup' && (
              <>
                <h3 id="auth-modal-title" className="text-2xl font-extrabold text-[var(--text-main)]">Create your account 🚀</h3>
                <p className="text-xs text-[var(--text-muted)]">Join the conversation and connect with Krishna.</p>
              </>
            )}

            {mode === 'signup-otp' && (
              <>
                <h3 id="auth-modal-title" className="text-2xl font-extrabold text-[var(--text-main)]">Verify Your Email ✉️</h3>
                <p className="text-xs text-[var(--text-muted)]">Enter the 6-digit OTP code sent to <strong>{email}</strong>.</p>
              </>
            )}

            {mode === 'profile' && (
              <>
                <h3 id="auth-modal-title" className="text-2xl font-extrabold text-[var(--text-main)]">Your Profile & History 👤</h3>
                <p className="text-xs text-[var(--text-muted)]">Manage your portfolio session and chat conversations.</p>
              </>
            )}
          </div>

          {/* Feedback Alerts */}
          <div aria-live="polite" className="space-y-2">
            {errorMsg && (
              <div role="alert" className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div role="status" className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
                <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {displayOtp && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono text-center">
                ✨ Verification OTP: <strong>{displayOtp}</strong>
              </div>
            )}
          </div>

          {/* VIEW 1: LOGIN */}
          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1">
                <label htmlFor="login-email" className="text-xs font-semibold text-[var(--text-muted)] block">Email address *</label>
                <input
                  id="login-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:ring-2 focus:ring-[var(--accent-emerald)] focus:outline-none transition-all"
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label htmlFor="login-password" className="text-xs font-semibold text-[var(--text-muted)] block">Password *</label>
                  <button
                    type="button"
                    onClick={() => switchMode('forgot')}
                    className="text-xs text-[var(--accent-emerald)] hover:underline font-medium focus:outline-none"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:ring-2 focus:ring-[var(--accent-emerald)] focus:outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-3 text-[var(--text-dim)] hover:text-[var(--text-main)]"
                  >
                    {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-[var(--text-muted)]">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-[var(--border-color)] text-[var(--accent-emerald)] focus:ring-2 focus:ring-[var(--accent-emerald)]"
                  />
                  <span>Remember me</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[var(--accent-emerald)] to-[var(--accent-teal)] text-white text-xs font-bold shadow-lg hover:opacity-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>

              <div className="relative py-2 text-center">
                <span className="bg-[var(--bg-secondary)] px-3 text-[11px] text-[var(--text-dim)] relative z-10 font-medium">OR</span>
                <div className="absolute top-1/2 left-0 right-0 border-t border-[var(--border-color)]" />
              </div>

              {/* FIREBASE GOOGLE AUTH BUTTON */}
              <button
                type="button"
                onClick={handleGoogleAuth}
                disabled={loading}
                className="w-full py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] hover:bg-[var(--bg-card)] text-xs font-semibold text-[var(--text-main)] flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <GoogleIcon />
                <span>Continue with Google (Firebase)</span>
              </button>
            </form>
          )}

          {/* VIEW 2: SIGNUP */}
          {mode === 'signup' && (
            <form onSubmit={handleSignupRequest} className="space-y-3.5">
              <div className="space-y-1">
                <label htmlFor="signup-name" className="text-xs font-semibold text-[var(--text-muted)] block">Full Name *</label>
                <input
                  id="signup-name"
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:ring-2 focus:ring-[var(--accent-emerald)] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="signup-email" className="text-xs font-semibold text-[var(--text-muted)] block">Email Address *</label>
                <input
                  id="signup-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:ring-2 focus:ring-[var(--accent-emerald)] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="signup-password" className="text-xs font-semibold text-[var(--text-muted)] block">Password *</label>
                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Create a password (min 6 chars)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:ring-2 focus:ring-[var(--accent-emerald)] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="signup-confirm" className="text-xs font-semibold text-[var(--text-muted)] block">Confirm Password *</label>
                <input
                  id="signup-confirm"
                  type="password"
                  required
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:ring-2 focus:ring-[var(--accent-emerald)] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[var(--accent-emerald)] to-[var(--accent-teal)] text-white text-xs font-bold shadow-lg hover:opacity-95 transition-all flex items-center justify-center gap-2"
              >
                {loading ? 'Creating Account...' : 'Create Account & Verify OTP'}
              </button>

              <div className="relative py-2 text-center">
                <span className="bg-[var(--bg-secondary)] px-3 text-[11px] text-[var(--text-dim)] relative z-10 font-medium">OR</span>
                <div className="absolute top-1/2 left-0 right-0 border-t border-[var(--border-color)]" />
              </div>

              <button
                type="button"
                onClick={handleGoogleAuth}
                disabled={loading}
                className="w-full py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] hover:bg-[var(--bg-card)] text-xs font-semibold text-[var(--text-main)] flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <GoogleIcon />
                <span>Quick Sign Up with Google</span>
              </button>
            </form>
          )}

          {/* VIEW 3: SIGNUP OTP */}
          {mode === 'signup-otp' && (
            <form onSubmit={handleSignupVerify} className="space-y-4">
              <div className="space-y-1">
                <label htmlFor="otp-code" className="text-xs font-semibold text-[var(--text-muted)] block">Enter 6-Digit OTP Code *</label>
                <input
                  id="otp-code"
                  type="text"
                  required
                  maxLength="6"
                  placeholder="123456"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-center font-mono text-xl tracking-widest text-[var(--accent-emerald)] focus:ring-2 focus:ring-[var(--accent-emerald)] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-[var(--accent-emerald)] text-white text-xs font-bold shadow-md hover:opacity-95 transition-all flex items-center justify-center gap-2"
              >
                {loading ? 'Verifying...' : 'Verify OTP & Complete Setup'}
              </button>
            </form>
          )}

          {/* VIEW 4: PROFILE */}
          {mode === 'profile' && activeUser && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {activeUser.photoURL ? (
                      <img src={activeUser.photoURL} alt={activeUser.name} className="w-10 h-10 rounded-full border border-emerald-500/30" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center">
                        {activeUser.name ? activeUser.name.charAt(0) : 'U'}
                      </div>
                    )}
                    <div>
                      <h4 className="text-sm font-bold text-[var(--text-main)]">{activeUser.name}</h4>
                      <div className="text-xs text-[var(--text-muted)]">{activeUser.email}</div>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    activeUser.role === 'admin' ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400'
                  }`}>
                    {activeUser.role === 'admin' ? '👑 Admin Operator' : 'Verified Member'}
                  </span>
                </div>
                <div className="text-[10px] text-emerald-400 font-medium pt-1">
                  Synced with MongoDB Atlas ({activeUser.authProvider === 'google' ? 'Google Auth' : 'Email Auth'})
                </div>
              </div>

              {/* Saved Conversation History */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">
                  Your Saved Conversations ({userConversations.length})
                </h4>
                <div className="max-h-36 overflow-y-auto space-y-2 pr-1">
                  {userConversations.length === 0 ? (
                    <p className="text-xs text-[var(--text-dim)] italic">No previous chats recorded yet.</p>
                  ) : (
                    userConversations.map((conv) => (
                      <div key={conv.conversationId} className="p-2.5 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs space-y-1">
                        <div className="flex items-center justify-between text-[var(--text-main)] font-semibold">
                          <span>{conv.subject}</span>
                          <span className="text-[10px] text-[var(--text-dim)] font-mono">
                            {new Date(conv.lastMessageAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-[11px] text-[var(--text-muted)] truncate">{conv.lastMessage}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-2">
                <button
                  onClick={onClose}
                  className="flex-1 py-2.5 rounded-xl bg-[var(--accent-emerald)] text-white text-xs font-bold shadow-md hover:opacity-90 transition-all"
                >
                  Open Live Support Chat
                </button>
                <button
                  onClick={handleLogout}
                  className="py-2.5 px-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-muted)] hover:text-red-400 transition-all"
                >
                  Sign Out
                </button>
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="pt-4 border-t border-[var(--border-color)] text-center text-xs text-[var(--text-muted)]">
            {mode === 'login' && (
              <>
                Don't have an account?{' '}
                <button onClick={() => switchMode('signup')} className="font-bold text-[var(--accent-emerald)] hover:underline">
                  Sign up
                </button>
              </>
            )}
            {(mode === 'signup' || mode === 'forgot') && (
              <>
                Already have an account?{' '}
                <button onClick={() => switchMode('login')} className="font-bold text-[var(--accent-emerald)] hover:underline">
                  Sign in
                </button>
              </>
            )}
          </div>

        </div>

        {/* RIGHT COLUMN: PORTFOLIO HERO PANEL */}
        <div className="hidden lg:flex lg:col-span-5 bg-gradient-to-br from-[#090d16] to-[#0f172a] p-8 flex-col justify-between border-l border-[var(--border-color)] relative overflow-hidden text-white">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
              <SparklesIcon className="w-3.5 h-3.5" />
              <span>Firebase + MongoDB Atlas</span>
            </div>

            <h4 className="text-2xl font-extrabold tracking-tight leading-snug">
              Build. Learn.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                Create.
              </span>
            </h4>

            <p className="text-xs text-slate-400 leading-relaxed">
              Google Auth powered by Firebase, synced automatically to MongoDB Atlas database.
            </p>
          </div>

          <div className="space-y-3 relative z-10 py-6">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <ServerIcon className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-200">MongoDB Atlas Database</div>
                <div className="text-[10px] text-slate-400">Stores All User & Chat History</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                <CpuIcon className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-200">Firebase Authentication</div>
                <div className="text-[10px] text-slate-400">Google OAuth & Popup Auth</div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/80 text-[11px] text-slate-400 relative z-10 flex items-center justify-between">
            <span>Krishna Kumar</span>
            <span className="text-emerald-400 font-mono">B.Tech CSE '27</span>
          </div>
        </div>

      </div>
    </div>
  );
};
