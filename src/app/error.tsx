"use client";

import { 
  Database, 
  RefreshCcw, 
  HelpCircle, 
  Terminal, 
  Sparkles,
  AlertTriangle
} from 'lucide-react';

interface ErrorProps {
  error?: Error;
  reset: () => void;
  onForceDemoMode?: () => void;
}

export default function Error({ error, reset, onForceDemoMode }: ErrorProps) {
  return (
    <div 
      id="error-boundary-view"
      className="flex-1 min-h-screen bg-[#09090B] flex flex-col justify-center items-center p-6 md:p-8 select-none"
    >
      {/* Background radial soft ambient lights for a cybernetic dashboard vibe */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative text-center max-w-lg w-full bg-[#111111] border border-red-500/25 rounded-2xl p-8 md:p-10 shadow-2xl shadow-red-500/5 overflow-hidden">
        {/* Glow accent frame top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-[1px] bg-gradient-to-r from-transparent via-red-500 to-transparent" />

        {/* Central Iconic Node */}
        <div className="mx-auto w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/25 flex items-center justify-center mb-6 relative group">
          <div className="absolute inset-0 bg-red-500/15 rounded-2xl blur-md scale-75 group-hover:scale-105 transition-transform" />
          <Database className="w-8 h-8 text-red-500 relative z-10 animate-pulse" aria-hidden="true" />
          <AlertTriangle className="absolute -bottom-1 -right-1 w-5 h-5 text-red-400 bg-[#111111] border-2 border-red-500/30 rounded-full p-0.5" />
        </div>

        {/* Core Headers */}
        <h2 className="text-xl md:text-2xl font-sans font-semibold tracking-tight text-white mb-2">
          Database Connection Failed
        </h2>
        <p className="text-zinc-400 text-sm font-sans font-light mb-6">
          The curriculum system could not synchronize with the Supabase database. This usually occurs if Supabase environment keys are missing or credentials are offline.
        </p>

        {/* Expanded System Info Box */}
        <div className="border border-white/5 rounded-xl bg-black/40 p-4 text-left mb-8">
          <div className="flex items-center gap-2 mb-2 font-mono text-[10px] text-zinc-500">
            <Terminal className="w-3.5 h-3.5" />
            <span>SYSTEM_TELEMETRY_LOG</span>
          </div>
          <div className="font-mono text-xs text-red-400/90 leading-relaxed overflow-x-auto whitespace-pre-wrap break-all pr-2 max-h-24">
            {error?.message || "ERR_SUPABASE_CREDENTIALS_MISSING: VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY must be populated in project secrets."}
          </div>
        </div>

        {/* Connection Checklist help */}
        <div className="text-left border-t border-white/5 pt-5 mb-8">
          <h4 className="flex items-center gap-1.5 text-xs text-zinc-300 font-sans font-semibold mb-3">
            <HelpCircle className="w-4 h-4 text-purple-400" />
            Quick Connection Setup Checklist:
          </h4>
          <ul className="text-xs text-zinc-500 space-y-2 font-sans">
            <li className="flex items-start gap-2">
              <span className="text-purple-500 font-bold shrink-0">1.</span>
              <span>Open the <b>Secrets Panel</b> located inside the Google AI Studio settings bar.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 font-bold shrink-0">2.</span>
              <span>Add key <b>VITE_SUPABASE_URL</b> with your Supabase endpoint url.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 font-bold shrink-0">3.</span>
              <span>Add key <b>VITE_SUPABASE_ANON_KEY</b> with your Supabase anon/public key.</span>
            </li>
          </ul>
        </div>

        {/* Action Button Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={reset}
            id="retry-database-btn"
            className="cursor-pointer font-sans w-full sm:w-1/2 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-red-500 hover:bg-red-600 active:scale-95 text-white font-medium text-sm transition-all focus:outline-none focus:ring-2 focus:ring-red-500/50"
          >
            <RefreshCcw className="w-4 h-4 animate-spin-slow" />
            <span>Retry Connection</span>
          </button>

          {onForceDemoMode && (
            <button
              onClick={onForceDemoMode}
              id="bypass-demo-btn"
              className="cursor-pointer font-sans w-full sm:w-1/2 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/8 text-zinc-300 hover:text-white hover:bg-white/10 active:scale-95 text-sm transition-all focus:outline-none"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Simulate Sandbox</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
