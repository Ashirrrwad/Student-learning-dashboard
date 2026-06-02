import { motion } from "framer-motion"
import { Flame, Sparkles, Award, ArrowUpRight } from 'lucide-react';

interface HeroTileProps {
  userName?: string;
  streakDays?: number;
}

export default function HeroTile({ userName = "Ashirwad", streakDays = 12 }: HeroTileProps) {
  return (
    <article 
      id="hero-tile-card"
      className="relative col-span-1 lg:col-span-3 rounded-2xl bg-[#111111] border border-white/8 p-6 md:p-8 overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:border-purple-500/30 transition-colors duration-500 shadow-2xl shadow-purple-500/5 select-none"
    >
      {/* Premium Gradient Mesh Background */}
      <div 
        aria-hidden="true" 
        className="absolute inset-0 bg-gradient-to-tr from-purple-950/20 via-blue-950/10 to-transparent opacity-80 pointer-events-none" 
      />
      <div 
        aria-hidden="true"
        className="absolute -right-20 -top-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-purple-500/15 transition-colors duration-700" 
      />
      <div 
        aria-hidden="true"
        className="absolute -left-10 -bottom-10 w-60 h-60 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" 
      />

      {/* Floating Sparkles & Particles with Hardware Acceleration */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 left-1/3 w-1.5 h-1.5 rounded-full bg-purple-400 blur-[0.5px]"
          style={{
            animation: 'heroParticle1 9s ease-in-out infinite',
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-2 h-2 rounded-full bg-cyan-400 blur-[0.5px]"
          style={{
            animation: 'heroParticle2 12s ease-in-out 2s infinite',
          }}
        />
        <div
          className="absolute top-1/3 right-1/3 w-1 h-1 rounded-full bg-indigo-400"
          style={{
            animation: 'heroParticle3 7s ease-in-out 1s infinite',
          }}
        />
        <style>{`
          @keyframes heroParticle1 {
            0%, 100% { transform: translate(-6px, -12px); opacity: 0.3; }
            50% { transform: translate(6px, 12px); opacity: 0.7; }
          }
          @keyframes heroParticle2 {
            0%, 100% { transform: translate(8px, 15px); opacity: 0.1; }
            50% { transform: translate(-8px, -15px); opacity: 0.5; }
          }
          @keyframes heroParticle3 {
            0%, 100% { transform: translateY(-8px); opacity: 0.2; }
            50% { transform: translateY(8px); opacity: 0.8; }
          }
        `}</style>
      </div>

      {/* Left Content Column */}
      <div className="relative z-10 flex flex-col gap-3 max-w-lg">
        <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/5 border border-white/5 w-fit">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span className="text-[10px] uppercase tracking-wider text-purple-300 font-mono font-medium">
            AI-Enhanced Curricular Engine
          </span>
        </div>
        
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl md:text-3.5xl font-sans font-semibold tracking-tight text-white leading-tight">
            Welcome Back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-200 to-cyan-300">{userName}</span>
          </h1>
          <p className="text-zinc-400 text-sm md:text-base font-sans font-light">
            You are outperforming 94% of your peers this semester. Continue your Next.js and React learning pathways to maintain your curriculum milestones.
          </p>
        </div>

        <div className="flex items-center gap-4 mt-2">
          <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
            <Award className="w-4 h-4 text-cyan-400" />
            <span>Classroom Rank: #3</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-zinc-700" />
          <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
            <span>Points: 2,450 XP</span>
          </div>
        </div>
      </div>

      {/* Right Streak Column */}
      <div className="relative z-10 flex shrink-0 items-center justify-start md:justify-end">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          className="relative bg-[#18181B] border border-white/10 rounded-2xl p-5 flex items-center gap-4 shadow-xl shadow-black/40 overflow-hidden cursor-pointer w-full md:w-auto min-w-[200px]"
        >
          {/* Internal card dynamic glow glow */}
          <div className="absolute -inset-10 bg-gradient-to-r from-orange-500/10 to-red-500/10 blur-xl opacity-80 pointer-events-none group-hover:opacity-100 transition-opacity duration-500" />

          <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center relative shrink-0">
            {/* Soft backdrop lighting */}
            <div className="absolute inset-0 bg-orange-500/20 rounded-xl blur-md scale-75 animate-pulse" />
            <Flame className="w-6 h-6 text-orange-400 relative z-10 animate-bounce" style={{ animationDuration: '3s' }} />
          </div>

          <div className="flex flex-col select-none">
            <span className="text-[10px] font-mono uppercase tracking-wider text-orange-400 font-semibold flex items-center gap-1">
              Learning Streak
              <ArrowUpRight className="w-3 h-3 text-orange-400/70" />
            </span>
            <span className="text-2xl font-sans font-bold text-white tracking-tight">
              {streakDays} Days
            </span>
            <span className="text-[11px] text-zinc-500">Next milestone: 15 days</span>
          </div>
        </motion.div>
      </div>
    </article>
  );
}
