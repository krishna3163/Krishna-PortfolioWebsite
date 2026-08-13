import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { NowBuilding } from './components/NowBuilding';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Achievements } from './components/Achievements';
import { Articles } from './components/Articles';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { LiveChatWidget } from './components/LiveChatWidget';
import { AdminChatDashboard } from './components/AdminChatDashboard';
import { RecruiterModeModal } from './components/RecruiterModeModal';
import { CommandPalette } from './components/CommandPalette';
import { ResumeModal } from './components/ResumeModal';
import { VisitorProfileDrawer } from './components/VisitorProfileDrawer';

export function App() {
  const [theme, setTheme] = useState('dark');

  // Modals & Drawers state
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [recruiterModalOpen, setRecruiterModalOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [visitorProfileOpen, setVisitorProfileOpen] = useState(false);
  
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
  }, [theme]);

  // Check saved user session & token expiration
  useEffect(() => {
    const savedToken = localStorage.getItem('krishna_auth_token');
    const savedUser = localStorage.getItem('krishna_user_session');

    if (savedToken) {
      try {
        const base64Url = savedToken.split('.')[0] || savedToken;
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
        const parsed = JSON.parse(jsonPayload);

        // Check if token session has expired
        if (parsed.exp && parsed.exp * 1000 < Date.now()) {
          console.warn('🔒 Session expired. Logging out.');
          localStorage.removeItem('krishna_auth_token');
          localStorage.removeItem('krishna_user_session');
          setCurrentUser(null);
        } else if (savedUser) {
          setCurrentUser(JSON.parse(savedUser));
        }
      } catch (e) {
        if (savedUser) {
          try { setCurrentUser(JSON.parse(savedUser)); } catch (err) {}
        }
      }
    } else if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch (e) {}
    }

    // Track privacy-friendly page visit
    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'visit' })
    }).catch(() => {});
  }, []);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    localStorage.setItem('krishna_user_session', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('krishna_user_session');
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-main)] selection:bg-[var(--accent-emerald)] selection:text-white transition-colors duration-300">
      <Navbar 
        theme={theme} 
        toggleTheme={toggleTheme} 
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenRecruiter={() => setRecruiterModalOpen(true)}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenResume={() => setResumeModalOpen(true)}
        onOpenVisitorProfile={() => setVisitorProfileOpen(true)}
        currentUser={currentUser}
      />
      
      <main>
        <Hero 
          onOpenRecruiter={() => setRecruiterModalOpen(true)}
          onOpenResume={() => setResumeModalOpen(true)}
          onOpenChat={() => {}}
        />
        <About />
        <NowBuilding />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Achievements />
        <Articles />
        <Contact />
      </main>

      <Footer />

      {/* Floating Real-Time Support Chat & Grounded AI Widget */}
      <LiveChatWidget onOpenAdmin={() => setAdminModalOpen(true)} />

      {/* Recruiter 30-Sec Pitch Modal */}
      <RecruiterModeModal
        isOpen={recruiterModalOpen}
        onClose={() => setRecruiterModalOpen(false)}
        onOpenResume={() => setResumeModalOpen(true)}
        onOpenContact={() => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Global Command Palette (Ctrl + K) */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onOpenRecruiter={() => setRecruiterModalOpen(true)}
        onOpenResume={() => setResumeModalOpen(true)}
        onOpenChat={() => {}}
        onToggleTheme={toggleTheme}
        theme={theme}
      />

      {/* Official Resume PDF Modal (View/Download/Print) */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

      {/* Visitor Account Profile & Chat History Drawer */}
      <VisitorProfileDrawer
        isOpen={visitorProfileOpen}
        onClose={() => setVisitorProfileOpen(false)}
        currentUser={currentUser}
        onLogout={handleLogout}
        onOpenChat={() => {}}
      />

      {/* Admin Operator Dashboard Modal */}
      <AdminChatDashboard
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        currentUser={currentUser}
      />

      {/* Gmail OTP & User Persistence Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}

export default App;
