import { motion } from "framer-motion"
import { 
  Sparkles, 
  Clock, 
  LineChart, 
  TrendingUp, 
  Zap, 
  Compass, 
  Terminal, 
  Database,
  Search,
  BookOpen
} from 'lucide-react';
import { Course } from '../../types/course';

interface AnalyticsTabProps {
  courses: Course[];
  systemLog: string;
}

export default function AnalyticsTab({ courses, systemLog }: AnalyticsTabProps) {
  // Aggregate stats
  const totalCoursesCount = courses.length;
  const averageProgress = totalCoursesCount > 0 
    ? Math.round(courses.reduce((acc, curr) => acc + curr.progress, 0) / totalCoursesCount)
    : 0;

  // Study hours logs
  const STUDY_DAYS = [
    { day: 'Mon', hours: 4.5, active: true },
    { day: 'Tue', hours: 3.2, active: true },
    { day: 'Wed', hours: 6.0, active: true },
    { day: 'Thu', hours: 2.1, active: false },
    { day: 'Fri', hours: 5.4, active: true },
    { day: 'Sat', hours: 8.5, active: true },
    { day: 'Sun', hours: 4.0, active: true }
  ];

  const maxHours = Math.max(...STUDY_DAYS.map(d => d.hours));

  return (
    <article id="analytics-statistics-panel" className="flex-1 p-6 md:p-8 bg-[#09090B] text-zinc-100 pb-24 md:pb-12 max-w-7xl mx-auto w-full select-none">
      
      {/* Page Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
            <span>AETHER SYSTEM</span>
            <span>/</span>
            <span className="text-zinc-400">ANALYSIS & INSIGHTS</span>
          </div>
          <h2 className="text-lg font-sans font-semibold tracking-tight text-white flex items-center gap-2">
            Real-time Curriculum Analytics
          </h2>
        </div>
      </header>

      {/* Grid of Analytical Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          {
            title: 'Average Progress Rate',
            value: `${averageProgress}%`,
            progress: averageProgress,
            color: 'from-purple-500 to-pink-500',
            icon: TrendingUp,
            comment: 'System learning speed stable.'
          },
          {
            title: 'Aggregated Study Time',
            value: '33.6 Hours',
            progress: 84,
            color: 'from-cyan-500 to-indigo-500',
            icon: Clock,
            comment: 'On track to beat weekly target!'
          },
          {
            title: 'Active Path Channels',
            value: `${totalCoursesCount} Tracks`,
            progress: totalCoursesCount * 25,
            color: 'from-green-500 to-emerald-500',
            icon: Compass,
            comment: 'Maximum system concurrency allocation.'
          },
          {
            title: 'Compiler Success Cycles',
            value: '842 Runs',
            progress: 92,
            color: 'from-yellow-500 to-orange-500',
            icon: Zap,
            comment: '0 Fatal compilation bugs recorded.'
          }
        ].map((stat, i) => {
          const Icon = stat.icon;

          return (
            <motion.section
              key={stat.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 + i }}
              className="bg-[#111111] border border-white/8 rounded-2xl p-5 relative overflow-hidden group"
            >
              <div 
                aria-hidden="true" 
                className="absolute inset-0 bg-gradient-to-br from-white/3 to-transparent opacity-0 group-hover:opacity-10 pointer-events-none transition-opacity" 
              />
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="text-zinc-400 text-xs font-sans font-medium">{stat.title}</span>
                <div className="p-1.5 rounded-lg bg-white/5 border border-white/5">
                  <Icon className="w-4 h-4 text-purple-400" />
                </div>
              </div>

              <div className="text-xl font-sans font-bold tracking-tight text-white mb-2">
                {stat.value}
              </div>

              {/* Progress visual bar */}
              <div className="w-full bg-white/5 h-[3px] rounded-full overflow-hidden mb-1">
                <div 
                  className={`h-full bg-gradient-to-r ${stat.color} transition-all duration-[1000ms]`}
                  style={{ width: `${Math.min(100, Math.max(5, stat.progress))}%` }}
                />
              </div>
              <span className="text-[9px] font-mono text-zinc-500">{stat.comment}</span>
            </motion.section>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Dynamic Activity/Study Hours Bar Chart */}
        <section className="bg-[#111111] border border-white/8 rounded-2xl p-6 lg:col-span-2 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-sans font-semibold text-white tracking-tight flex items-center gap-2">
                <LineChart className="w-4 h-4 text-purple-400" />
                Active Study Hours Allocation
              </h3>
              <p className="text-zinc-500 text-[10px] font-mono mt-0.5">WEEKLY HISTORIC METRIC SYNCS</p>
            </div>
          </div>

          {/* Interactive Responsive Grid Chart bars */}
          <div className="flex justify-between items-end gap-3 h-56 pt-4 px-2">
            {STUDY_DAYS.map((day) => {
              const heightPercent = maxHours > 0 ? (day.hours / maxHours) * 80 : 0;
              
              return (
                <div key={day.day} className="flex-1 flex flex-col items-center gap-2.5 h-full justify-end group cursor-pointer">
                  
                  {/* Tooltip hours display on hover */}
                  <div className="opacity-0 group-hover:opacity-100 bg-[#1e1b4b] border border-purple-500/20 text-purple-300 text-[9px] font-mono py-1 px-1.5 rounded-md -translate-y-1 transition-all pointer-events-none mb-1">
                    {day.hours}h
                  </div>

                  <div className="w-full bg-white/[0.03] rounded-lg h-full flex items-end overflow-hidden border border-white/3">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${heightPercent}%` }}
                      transition={{ type: 'spring', stiffness: 180, damping: 18, delay: 0.1 }}
                      className={`w-full rounded-t-md transition-all ${
                        day.active 
                          ? 'bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500 shadow-md shadow-purple-500/20' 
                          : 'bg-zinc-800'
                      }`}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500">{day.day}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Diagnostic Logs & Meta Information */}
        <section className="bg-[#111111] border border-white/8 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 uppercase mb-4">
              <Terminal className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>Diagnostic Sync logs</span>
            </div>
            
            <div className="bg-black/30 border border-white/5 rounded-xl p-4 space-y-3 font-mono text-[10px] text-zinc-400 max-h-56 overflow-y-auto scrollbar-thin">
              <p className="text-zinc-500">[{new Date().toISOString().substring(11, 19)}] Handshake status active.</p>
              <p className="text-zinc-400">⚡ Decrypting stream: {courses.length} syllabus records online.</p>
              <p className="text-zinc-500">[{new Date().toISOString().substring(11, 19)}] Loaded memory layout in 0.04ms.</p>
              <p className="text-indigo-400">⚛️ Average progress calculated: {averageProgress}% completion state.</p>
              <p className="text-zinc-500">[{new Date().toISOString().substring(11, 19)}] Web Client initialized seamlessly.</p>
            </div>
          </div>

          <div className="mt-6 border-t border-white/5 pt-4">
            <span className="text-[10px] font-mono text-zinc-500 block mb-1">
              CURRENT STORAGE BACKEND TYPE:
            </span>
            <div className="flex items-center gap-2 justify-between bg-black/40 px-3.5 py-2.5 rounded-lg border border-white/3">
              <span className="text-xs text-zinc-300 font-sans flex items-center gap-1.5">
                <Database className="w-4 h-4 text-emerald-400" />
                {courses.length > 0 && !systemLog.includes('CREDENTIALS_MISSING') ? 'Supabase cloud' : 'Mock sandbox state'}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            </div>
          </div>
        </section>

      </div>

    </article>
  );
}
