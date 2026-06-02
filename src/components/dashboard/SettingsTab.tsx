import React, { useState } from 'react';
import { motion } from "framer-motion"
import { 
  Settings, 
  User, 
  Mail, 
  Flame, 
  Key, 
  Database,
  Check,
  RefreshCw,
  Eye,
  EyeOff
} from 'lucide-react';

interface SettingsTabProps {
  user: { email: string; name: string; avatar: string };
  setUser: React.Dispatch<React.SetStateAction<{ email: string; name: string; avatar: string } | null>>;
  streakCount: number;
  setStreakCount: (count: number) => void;
  onRefreshDatabase: () => void;
}

export default function SettingsTab({ 
  user, 
  setUser, 
  streakCount, 
  setStreakCount,
  onRefreshDatabase
}: SettingsTabProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [streakVal, setStreakVal] = useState(streakCount);
  const [supabaseUrl, setSupabaseUrl] = useState(localStorage.getItem('VITE_SUPABASE_URL') || '');
  const [supabaseAnonKey, setSupabaseAnonKey] = useState(localStorage.getItem('VITE_SUPABASE_ANON_KEY') || '');
  const [showKey, setShowKey] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save profile metadata
    setUser({
      ...user,
      name,
      email
    });

    // Save streak count milestone
    setStreakCount(Math.max(0, streakVal));

    // Store custom Supabase credentials directly in localStorage override fallback so the frontend can immediately fetch database rows safely
    if (supabaseUrl.trim() && supabaseAnonKey.trim()) {
      localStorage.setItem('VITE_SUPABASE_URL', supabaseUrl.trim());
      localStorage.setItem('VITE_SUPABASE_ANON_KEY', supabaseAnonKey.trim());
    } else {
      localStorage.removeItem('VITE_SUPABASE_URL');
      localStorage.removeItem('VITE_SUPABASE_ANON_KEY');
    }

    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      onRefreshDatabase(); // Instantly trigger a database reload check
    }, 1500);
  };

  const handleResetCredentials = () => {
    localStorage.removeItem('VITE_SUPABASE_URL');
    localStorage.removeItem('VITE_SUPABASE_ANON_KEY');
    setSupabaseUrl('');
    setSupabaseAnonKey('');
    onRefreshDatabase();
  };

  return (
    <article id="system-settings-panel" className="flex-1 p-6 md:p-8 bg-[#09090B] text-zinc-100 pb-24 md:pb-12 max-w-4xl mx-auto w-full select-none">
      
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
            <span>AETHER SYSTEM</span>
            <span>/</span>
            <span className="text-zinc-400">SETTINGS HUB</span>
          </div>
          <h2 className="text-lg font-sans font-semibold tracking-tight text-white flex items-center gap-2">
            Workspace Configuration
          </h2>
        </div>
      </header>

      {/* Main Form container */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      >
        <form onSubmit={handleSaveSettings} className="space-y-6">
          
          {/* Section 1: Scholar Identity */}
          <section className="bg-[#111111] border border-white/8 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-sans font-semibold text-white tracking-tight flex items-center gap-2">
              <User className="w-5 h-5 text-purple-400" />
              Scholar Identity Profiles
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] tracking-wider uppercase font-mono text-zinc-500 block">Display Name</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/[0.02] border border-white/8 rounded-xl py-2 pl-10 pr-4 text-xs font-sans text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] tracking-wider uppercase font-mono text-zinc-500 block">Email Endpoint</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/[0.02] border border-white/8 rounded-xl py-2 pl-10 pr-4 text-xs font-sans text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Learning Habits Streak Goals */}
          <section className="bg-[#111111] border border-white/8 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-sans font-semibold text-white tracking-tight flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-400" />
              Habit Streaks Accelerator
            </h3>

            <div className="space-y-1.5">
              <label className="text-[10px] tracking-wider uppercase font-mono text-zinc-500 block">
                Assigned Days Streak ({streakVal} Days Active)
              </label>
              <input
                type="range"
                min="0"
                max="120"
                value={streakVal}
                onChange={(e) => setStreakVal(Number(e.target.value))}
                className="w-full h-1 bg-white/5 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
              <span className="text-[9.5px] font-mono text-zinc-500 block pt-1">
                Changing this immediately adjusts the glowing habit milestone on your primary welcome card!
              </span>
            </div>
          </section>

          {/* Section 3: Supabase Credentials in-browser Console Override */}
          <section className="bg-[#111111] border border-white/8 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-sm font-sans font-semibold text-white tracking-tight flex items-center gap-2">
                <Database className="w-5 h-5 text-cyan-400" />
                In-App Supabase Secret Overrides
              </h3>
              
              <button
                type="button"
                onClick={handleResetCredentials}
                className="text-[10px] font-mono text-cyan-400 hover:text-white bg-cyan-900/20 border border-cyan-500/10 px-2 py-0.5 rounded cursor-pointer transition-colors"
              >
                Reset Default Keys
              </button>
            </div>

            <p className="text-zinc-550 text-xs font-sans leading-relaxed">
              If you haven't assigned environment secrets yet, you can input your **Supabase credentials** below to instantly test and load real courses from your private schema without refreshing the container workspace!
            </p>

            <div className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <label className="text-[10px] tracking-wider uppercase font-mono text-zinc-500 block">VITE_SUPABASE_URL</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-550 font-mono text-xs">URL</span>
                  <input
                    type="url"
                    placeholder="https://your-project-id.supabase.co"
                    value={supabaseUrl}
                    onChange={(e) => setSupabaseUrl(e.target.value)}
                    className="w-full bg-white/[0.02] border border-white/8 rounded-xl py-2 pl-12 pr-4 text-xs font-mono text-zinc-300 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] tracking-wider uppercase font-mono text-zinc-500 block">VITE_SUPABASE_ANON_KEY</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
                    <Key className="w-4 h-4" />
                  </span>
                  <input
                    type={showKey ? 'text' : 'password'}
                    placeholder="your-anon-public-api-key"
                    value={supabaseAnonKey}
                    onChange={(e) => setSupabaseAnonKey(e.target.value)}
                    className="w-full bg-white/[0.02] border border-white/8 rounded-xl py-2 pl-10 pr-12 text-xs font-mono text-zinc-300 focus:outline-none focus:border-cyan-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
                  >
                    {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Form Actions */}
          <div className="flex items-center justify-end pt-2">
            <button
              type="submit"
              disabled={saveSuccess}
              className={`cursor-pointer px-6 py-2.5 rounded-xl font-sans text-xs font-bold tracking-widest uppercase transition-all flex items-center gap-1.5 ${
                saveSuccess 
                  ? 'bg-emerald-500 text-white' 
                  : 'bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white shadow-lg'
              }`}
            >
              {saveSuccess ? (
                <>
                  <Check className="w-4 h-4 text-white" />
                  <span>Config Saved successfully</span>
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4 text-white" />
                  <span>Sync Settings Parameters</span>
                </>
              )}
            </button>
          </div>

        </form>
      </motion.div>

    </article>
  );
}
