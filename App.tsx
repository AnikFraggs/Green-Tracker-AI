import React, { useState, useEffect } from 'react';
import { User } from './types';
import IndiaMap from './components/IndiaMap';
import UserDashboard from './components/UserDashboard';
import AdminDashboard from './components/AdminDashboard';
import { QUOTES } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'landing' | 'login' | 'dashboard'>('landing');
  const [user, setUser] = useState<User | null>(null);
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [loginType, setLoginType] = useState<'user' | 'admin'>('user');
  
  // Login Form State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % QUOTES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleStateSelect = (state: string) => {
    setSelectedState(state);
    if (!user) {
      setLoginType('user');
      setCurrentPage('login');
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginType === 'admin') {
      if (password === 'admin123') { // Simple mock validation
        setUser({ username, type: 'admin', adminId: 'ADM-8821' });
        setCurrentPage('dashboard');
      } else {
        alert('Invalid Admin Credentials (try: admin123)');
      }
    } else {
      if (selectedState) {
        setUser({ username, type: 'user', state: selectedState });
        setCurrentPage('dashboard');
      } else {
        alert('Please select a state');
      }
    }
  };

  const handleLogout = () => {
    setUser(null);
    setUsername('');
    setPassword('');
    setCurrentPage('landing');
  };

  if (user && currentPage === 'dashboard') {
    return user.type === 'admin' 
      ? <AdminDashboard user={user} onLogout={handleLogout} />
      : <UserDashboard user={user} onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white font-sans">
      
      {/* Background Animated Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[100px] animate-float" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-purple-500/20 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }} />

      {currentPage === 'landing' && (
        <div className="relative z-10 container mx-auto px-4 py-8 flex flex-col items-center min-h-screen">
          <nav className="w-full flex justify-between items-center mb-12">
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
              Bharat Carbon Tracker
            </h1>
            <div className="flex gap-4">
              <button 
                onClick={() => { setLoginType('user'); setCurrentPage('login'); }}
                className="px-4 py-2 rounded-full glass-panel hover:bg-white/10 transition-colors text-sm font-medium"
              >
                User Login
              </button>
              <button 
                onClick={() => { setLoginType('admin'); setCurrentPage('login'); }}
                className="px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500 transition-colors text-sm font-medium shadow-lg shadow-indigo-500/30"
              >
                Admin Access
              </button>
            </div>
          </nav>

          <main className="flex flex-col items-center text-center w-full max-w-4xl">
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              Monitoring India's <br/>
              <span className="text-emerald-400">Environmental Pulse</span>
            </h2>
            <p className="text-slate-300 text-lg mb-8 max-w-2xl">
              Advanced AI analysis of carbon footprints, pollution levels, and ecosystem health across 400 sq km blocks. Select a region to begin.
            </p>

            <div className="w-full glass-panel rounded-3xl p-2 mb-12 border border-slate-700/50 shadow-2xl shadow-black/50">
              <IndiaMap 
                onStateSelect={handleStateSelect} 
                hoveredState={hoveredState}
                setHoveredState={setHoveredState}
              />
            </div>

            <div className="mt-auto mb-8 h-20">
               <p className="text-xl italic font-serif text-slate-400">"{QUOTES[quoteIndex].quote}"</p>
               <p className="text-sm text-emerald-500 mt-2">— {QUOTES[quoteIndex].author}</p>
            </div>
          </main>
        </div>
      )}

      {currentPage === 'login' && (
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
          <button 
            onClick={() => setCurrentPage('landing')}
            className="absolute top-8 left-8 text-slate-400 hover:text-white flex items-center gap-2"
          >
            ← Back to Map
          </button>

          <div className="w-full max-w-md glass-panel p-8 rounded-3xl shadow-2xl animate-fade-in border border-white/10">
            <div className="text-center mb-8">
              <div className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center text-3xl mb-4 ${loginType === 'admin' ? 'bg-indigo-600' : 'bg-emerald-600'}`}>
                {loginType === 'admin' ? '🔐' : '👤'}
              </div>
              <h2 className="text-2xl font-bold">{loginType === 'admin' ? 'Admin Access' : 'Resident Login'}</h2>
              <p className="text-slate-400 text-sm mt-1">
                {loginType === 'admin' ? 'Secure system management' : 'Track your local environment'}
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Username</label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="••••••••"
                />
              </div>

              {loginType === 'user' && (
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Region</label>
                  <input
                    type="text"
                    readOnly
                    value={selectedState || "Select from map first"}
                    onClick={() => !selectedState && setCurrentPage('landing')}
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-300 cursor-pointer"
                  />
                </div>
              )}

              <button 
                type="submit"
                className={`w-full py-3.5 rounded-xl font-bold text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] ${
                  loginType === 'admin' 
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 shadow-indigo-900/30' 
                    : 'bg-gradient-to-r from-emerald-500 to-teal-500 shadow-emerald-900/30'
                }`}
              >
                Access Dashboard
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;