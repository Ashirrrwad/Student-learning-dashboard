import BentoGrid from './BentoGrid';
import { Course } from '../../types/course';
import { Sparkles, Calendar, BookOpen, Clock } from 'lucide-react';

interface DashboardTabProps {
  courses: Course[];
  userName?: string;
  streakDays?: number;
  onRefresh?: () => void;
  onTriggerError?: () => void;
  isLoading?: boolean;
}

export default function DashboardTab({ 
  courses, 
  userName = "Ashirwad", 
  streakDays = 12, 
  onRefresh, 
  onTriggerError,
  isLoading 
}: DashboardTabProps) {
  
  // Quick course stats aggregation
  const averageProgress = courses.length > 0 
    ? Math.round(courses.reduce((sum, c) => sum + c.progress, 0) / courses.length) 
    : 0;

  return (
    <div id="learning-dashboard-content" className="flex-1 min-h-screen bg-[#09090B] text-zinc-100 pb-24 md:pb-12">
      {/* Premium Dashboard Header Grid */}
      <header className="sticky top-0 z-30 bg-[#09090B]/85 backdrop-blur-md border-b border-white/5 py-4 px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Breadcrumb Information */}
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
            <span>AETHER SYSTEM</span>
            <span>/</span>
            <span className="text-zinc-400">DASHBOARD</span>
          </div>
          <h2 className="text-lg font-sans font-semibold tracking-tight text-white flex items-center gap-2">
            Academic Performance Control Desk
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 blur-[0.5px]" title="Online" />
          </h2>
        </div>

        {/* Action controls for the preview interactive experience */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <button
            onClick={onRefresh}
            id="control-btn-refresh"
            disabled={isLoading}
            className="cursor-pointer font-mono text-xs px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/8 text-zinc-300 hover:text-white hover:bg-white/10 transition-all flex items-center gap-1.5 focus:outline-none focus:ring-1 focus:ring-purple-500"
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Resync Database</span>
          </button>
          
          <button
            onClick={onTriggerError}
            id="control-btn-error"
            className="cursor-pointer font-mono text-xs px-3.5 py-1.5 rounded-lg bg-red-500/10 border border-red-500/15 text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all flex items-center gap-1.5 focus:outline-none focus:ring-1 focus:ring-red-500"
          >
            <span>Force DB Failure</span>
          </button>
        </div>
      </header>

      {/* Hero Header Aggregator Row */}
      <main className="p-6 md:p-8 flex flex-col gap-8 max-w-7xl mx-auto">
        
        {/* Real-time statistics banner block */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#111111]/80 border border-white/5 font-mono text-xs text-zinc-400 select-none">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-purple-400" />
            <span>Active Enrollments: <b className="text-white">{courses.length} Standard Courses</b></span>
          </div>
          
          <div className="hidden md:block w-px h-4 bg-white/10" />

          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Average Progress Rate: <b className="text-white">{averageProgress}%</b></span>
          </div>

          <div className="hidden md:block w-px h-4 bg-white/10" />

          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-indigo-400" />
            <span>Current Term: <b className="text-white">Summer 2026 Term</b></span>
          </div>
        </div>

        {/* Primary Dashboard Bento Grid layout */}
        <BentoGrid 
          courses={courses} 
          userName={userName} 
          streakDays={streakDays} 
        />
      </main>
    </div>
  );
}
