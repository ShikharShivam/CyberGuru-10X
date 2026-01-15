import React, { useState, useEffect } from 'react';
import { StudentProfile, AppState } from './types';
import OnboardingForm from './components/OnboardingForm';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.ONBOARDING);
  const [profile, setProfile] = useState<StudentProfile | null>(null);

  // Check for saved profile on mount (Basic persistence)
  useEffect(() => {
    const savedProfile = localStorage.getItem('cyberguru_profile');
    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile));
        setAppState(AppState.CHATTING);
      } catch (e) {
        console.error("Failed to parse profile", e);
      }
    }
  }, []);

  const handleOnboardingComplete = (data: StudentProfile) => {
    setProfile(data);
    localStorage.setItem('cyberguru_profile', JSON.stringify(data));
    setAppState(AppState.CHATTING);
  };

  const handleReset = () => {
    localStorage.removeItem('cyberguru_profile');
    setProfile(null);
    setAppState(AppState.ONBOARDING);
  };

  return (
    <div className="min-h-screen bg-cyber-900 text-slate-200 font-sans selection:bg-cyber-primary selection:text-black">
      {/* Global Background Grid/Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:40px_40px] opacity-[0.1]"></div>
        <div className="absolute inset-0 bg-radial-gradient from-cyber-primary/5 via-transparent to-transparent opacity-30"></div>
      </div>

      {appState === AppState.ONBOARDING && (
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
          <div className="mb-8 text-center animate-pulse-slow">
            <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary to-cyber-secondary font-mono tracking-tighter">
              CYBERGURU 10X
            </h1>
            <p className="mt-2 text-cyber-primary font-mono text-sm tracking-[0.2em]">BLUE TEAM DEFENSE INITIATIVE</p>
          </div>
          <OnboardingForm onComplete={handleOnboardingComplete} />
        </div>
      )}

      {appState === AppState.CHATTING && profile && (
        <div className="relative z-10 h-screen flex flex-col md:flex-row">
            {/* Sidebar (Desktop) */}
            <div className="hidden md:flex flex-col w-64 border-r border-cyber-700 bg-cyber-800/50 backdrop-blur-sm p-4">
                <div className="mb-8">
                    <h1 className="text-xl font-bold text-cyber-primary font-mono">CYBERGURU 10X</h1>
                    <div className="h-1 w-12 bg-cyber-secondary mt-2"></div>
                </div>
                
                <div className="flex-1 space-y-6">
                    <div className="p-3 border border-cyber-700 rounded bg-cyber-900/50">
                        <p className="text-xs text-slate-500 uppercase mb-1">Operative</p>
                        <p className="font-bold text-white">{profile.name}</p>
                    </div>
                    <div className="p-3 border border-cyber-700 rounded bg-cyber-900/50">
                         <p className="text-xs text-slate-500 uppercase mb-1">Target</p>
                         <p className="font-bold text-cyber-secondary">{profile.careerGoal}</p>
                    </div>
                </div>

                <button 
                    onClick={handleReset}
                    className="mt-auto py-2 text-xs text-red-400 hover:text-red-300 border border-red-900/30 hover:bg-red-900/20 rounded transition-colors"
                >
                    RESET PROTOCOL
                </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 h-full">
                <ChatInterface profile={profile} />
            </div>
        </div>
      )}
    </div>
  );
};

export default App;
