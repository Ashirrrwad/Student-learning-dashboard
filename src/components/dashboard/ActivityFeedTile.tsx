'use client';

import { motion } from "framer-motion"
import { Activity, BookOpen, CheckCircle, FileCode, Flame, MessageSquare, Award, Clock } from 'lucide-react';

interface ActivityEntry {
  id: string;
  type: 'lesson_complete' | 'quiz_pass' | 'streak_milestone' | 'code_submit' | 'discussion';
  title: string;
  course: string;
  timestamp: string;
  timeAgo: string;
}

const RECENT_ACTIVITIES: ActivityEntry[] = [
  {
    id: 'act-1',
    type: 'lesson_complete',
    title: 'Completed "Server Components Deep Dive"',
    course: 'Next.js Mastery',
    timestamp: '2026-06-02T12:45:00',
    timeAgo: '32 min ago',
  },
  {
    id: 'act-2',
    type: 'quiz_pass',
    title: 'Scored 94% on Generics Quiz',
    course: 'TypeScript Fundamentals',
    timestamp: '2026-06-02T11:20:00',
    timeAgo: '2 hours ago',
  },
  {
    id: 'act-3',
    type: 'code_submit',
    title: 'Submitted "Custom Hook Challenge"',
    course: 'Advanced React Patterns',
    timestamp: '2026-06-02T09:15:00',
    timeAgo: '4 hours ago',
  },
  {
    id: 'act-4',
    type: 'streak_milestone',
    title: 'Reached 12-day learning streak! 🔥',
    course: 'System Achievement',
    timestamp: '2026-06-02T08:00:00',
    timeAgo: '5 hours ago',
  },
  {
    id: 'act-5',
    type: 'discussion',
    title: 'Posted in "Spring vs Tween debate"',
    course: 'Framer Motion Essentials',
    timestamp: '2026-06-01T22:30:00',
    timeAgo: 'Yesterday',
  },
  {
    id: 'act-6',
    type: 'lesson_complete',
    title: 'Completed "Layout Animations"',
    course: 'Framer Motion Essentials',
    timestamp: '2026-06-01T20:10:00',
    timeAgo: 'Yesterday',
  },
];

function getActivityIcon(type: ActivityEntry['type']) {
  switch (type) {
    case 'lesson_complete':
      return { icon: BookOpen, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' };
    case 'quiz_pass':
      return { icon: CheckCircle, color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20' };
    case 'code_submit':
      return { icon: FileCode, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20' };
    case 'streak_milestone':
      return { icon: Flame, color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/20' };
    case 'discussion':
      return { icon: MessageSquare, color: 'text-indigo-400', bg: 'bg-indigo-500/10 border-indigo-500/20' };
    default:
      return { icon: Activity, color: 'text-zinc-400', bg: 'bg-white/5 border-white/10' };
  }
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 280,
      damping: 22,
    },
  },
};

export default function ActivityFeedTile() {
  return (
    <section
      id="activity-feed-tile"
      className="rounded-2xl bg-[#111111] border border-white/8 p-6 overflow-hidden flex flex-col group hover:border-emerald-500/15 transition-colors select-none"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <Activity className="w-5 h-5 text-emerald-400" aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <h3 className="text-sm font-sans font-medium text-white tracking-tight">
              Recent Activity
            </h3>
            <span className="text-[11px] text-zinc-500 font-sans">
              Your latest learning actions and milestones
            </span>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded-lg border border-white/5 text-[10px] text-emerald-400 font-mono">
          <Clock className="w-3 h-3" aria-hidden="true" />
          <span>Live Feed</span>
        </div>
      </div>

      {/* Activity Feed List */}
      <motion.ul
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-1.5"
        aria-label="Recent learning activities"
      >
        {RECENT_ACTIVITIES.map((activity, index) => {
          const { icon: Icon, color, bg } = getActivityIcon(activity.type);

          return (
            <motion.li
              key={activity.id}
              variants={itemVariants}
              className="relative flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-white/[0.02] transition-colors cursor-default"
            >
              {/* Timeline line */}
              {index < RECENT_ACTIVITIES.length - 1 && (
                <div
                  aria-hidden="true"
                  className="absolute left-[27px] top-[38px] w-[1px] h-[calc(100%-14px)] bg-white/5"
                />
              )}

              {/* Activity Icon */}
              <div className={`w-7 h-7 rounded-lg ${bg} border flex items-center justify-center shrink-0 relative z-10`}>
                <Icon className={`w-3.5 h-3.5 ${color}`} aria-hidden="true" />
              </div>

              {/* Activity Details */}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-sans text-white leading-snug truncate">
                  {activity.title}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[10px] font-mono text-zinc-500 truncate">
                    {activity.course}
                  </span>
                  <span className="w-0.5 h-0.5 rounded-full bg-zinc-600 shrink-0" aria-hidden="true" />
                  <span className="text-[10px] font-mono text-zinc-600 shrink-0">
                    {activity.timeAgo}
                  </span>
                </div>
              </div>
            </motion.li>
          );
        })}
      </motion.ul>

      {/* Footer */}
      <div className="flex items-center justify-between text-[10px] text-zinc-500 mt-4 border-t border-white/5 pt-3 font-mono">
        <span>Showing last 6 activities</span>
        <span className="text-emerald-400/60">Auto-updating</span>
      </div>
    </section>
  );
}
