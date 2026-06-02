'use client';

import { motion } from "framer-motion"
import { Trophy, Medal, Crown, TrendingUp, Star } from 'lucide-react';

interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  xp: number;
  trend: 'up' | 'down' | 'same';
  isCurrentUser?: boolean;
}

const LEADERBOARD_DATA: LeaderboardEntry[] = [
  { rank: 1, name: 'Priya M.', avatar: 'PM', xp: 24800, trend: 'same' },
  { rank: 2, name: 'Rahul K.', avatar: 'RK', xp: 22150, trend: 'up' },
  { rank: 3, name: 'Ashirwad S.', avatar: 'AS', xp: 18450, trend: 'up', isCurrentUser: true },
  { rank: 4, name: 'Sneha D.', avatar: 'SD', xp: 16320, trend: 'down' },
  { rank: 5, name: 'Arjun V.', avatar: 'AV', xp: 14890, trend: 'up' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -12 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 260,
      damping: 20,
    },
  },
};

function getRankIcon(rank: number) {
  if (rank === 1) return <Crown className="w-4 h-4 text-yellow-400" aria-hidden="true" />;
  if (rank === 2) return <Medal className="w-4 h-4 text-zinc-300" aria-hidden="true" />;
  if (rank === 3) return <Medal className="w-4 h-4 text-amber-600" aria-hidden="true" />;
  return <span className="text-[10px] font-mono text-zinc-500 font-bold">#{rank}</span>;
}

function getRankGradient(rank: number) {
  if (rank === 1) return 'from-yellow-500/15 to-amber-500/5 border-yellow-500/20 hover:border-yellow-500/40';
  if (rank === 2) return 'from-zinc-400/10 to-zinc-500/5 border-zinc-400/15 hover:border-zinc-400/30';
  if (rank === 3) return 'from-amber-700/10 to-orange-600/5 border-amber-600/15 hover:border-amber-600/30';
  return 'from-white/[0.02] to-transparent border-white/5 hover:border-white/10';
}

function getAvatarGradient(rank: number) {
  if (rank === 1) return 'from-yellow-400 to-amber-500';
  if (rank === 2) return 'from-zinc-300 to-zinc-400';
  if (rank === 3) return 'from-amber-500 to-orange-500';
  return 'from-purple-500 to-indigo-500';
}

export default function LeaderboardTile() {
  return (
    <section
      id="leaderboard-tile"
      className="rounded-2xl bg-[#111111] border border-white/8 p-6 overflow-hidden flex flex-col group hover:border-yellow-500/15 transition-colors select-none"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
            <Trophy className="w-5 h-5 text-yellow-400" aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <h3 className="text-sm font-sans font-medium text-white tracking-tight">
              Classroom Leaderboard
            </h3>
            <span className="text-[11px] text-zinc-500 font-sans">
              Top 5 performing students this semester
            </span>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded-lg border border-white/5 text-[10px] text-yellow-400 font-mono">
          <Star className="w-3 h-3" aria-hidden="true" />
          <span>Live Rankings</span>
        </div>
      </div>

      {/* Leaderboard List */}
      <motion.ol
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-2"
        aria-label="Student leaderboard rankings"
      >
        {LEADERBOARD_DATA.map((entry) => (
          <motion.li
            key={entry.rank}
            variants={itemVariants}
            whileHover={{ scale: 1.01 }}
            transition={{ type: 'spring' as const, stiffness: 400, damping: 25 }}
            className={`relative flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r ${getRankGradient(entry.rank)} border transition-colors cursor-default ${
              entry.isCurrentUser ? 'ring-1 ring-purple-500/30' : ''
            }`}
          >
            {/* Rank Badge */}
            <div className="w-8 h-8 rounded-lg bg-black/30 border border-white/5 flex items-center justify-center shrink-0">
              {getRankIcon(entry.rank)}
            </div>

            {/* Avatar */}
            <div className={`relative w-9 h-9 rounded-full bg-gradient-to-br ${getAvatarGradient(entry.rank)} p-[2px] shrink-0`}>
              <div className="w-full h-full rounded-full bg-[#111111] flex items-center justify-center text-[10px] font-bold text-white uppercase font-mono">
                {entry.avatar}
              </div>
              {entry.isCurrentUser && (
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-[#111111] rounded-full" />
              )}
            </div>

            {/* Name & Details */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-sans font-medium truncate ${entry.isCurrentUser ? 'text-purple-300' : 'text-white'}`}>
                  {entry.name}
                </span>
                {entry.isCurrentUser && (
                  <span className="text-[8px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-purple-500/15 text-purple-400 border border-purple-500/20">
                    You
                  </span>
                )}
              </div>
              <span className="text-[10px] font-mono text-zinc-500">
                {entry.xp.toLocaleString()} XP earned
              </span>
            </div>

            {/* Trend Indicator */}
            <div className="shrink-0">
              {entry.trend === 'up' && (
                <div className="flex items-center gap-0.5 text-emerald-400">
                  <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="text-[9px] font-mono">↑</span>
                </div>
              )}
              {entry.trend === 'down' && (
                <div className="flex items-center gap-0.5 text-red-400">
                  <TrendingUp className="w-3.5 h-3.5 rotate-180" aria-hidden="true" />
                  <span className="text-[9px] font-mono">↓</span>
                </div>
              )}
              {entry.trend === 'same' && (
                <span className="text-[9px] font-mono text-zinc-500">—</span>
              )}
            </div>
          </motion.li>
        ))}
      </motion.ol>

      {/* Footer */}
      <div className="flex items-center justify-between text-[10px] text-zinc-500 mt-4 border-t border-white/5 pt-3 font-mono">
        <span>Updated every 24 hours</span>
        <span className="text-yellow-400/60">Summer 2026 Term</span>
      </div>
    </section>
  );
}
