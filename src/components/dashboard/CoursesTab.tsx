import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Trash2, 
  Database, 
  BookOpen, 
  Layers, 
  Sparkles, 
  Terminal, 
  Zap, 
  Check, 
  ArrowRight,
  HelpCircle,
  FileCode,
  GraduationCap
} from 'lucide-react';
import { Course } from '../../types/course';
import ProgressBar from './ProgressBar';

interface CoursesTabProps {
  courses: Course[];
  setCourses: React.Dispatch<React.SetStateAction<Course[]>>;
  isSandboxMode: boolean;
  onAddCourse: (course: Course) => Promise<boolean>;
  onDeleteCourse: (id: string) => Promise<boolean>;
  onUpdateCourseProgress?: (id: string, progress: number) => Promise<boolean>;
}

function getLucideIcon(iconName: string) {
  const normalized = iconName.trim().toLowerCase();
  if (normalized.includes('spark') || normalized.includes('react')) return Sparkles;
  if (normalized.includes('layer') || normalized.includes('next')) return Layers;
  if (normalized.includes('termin') || normalized.includes('type')) return Terminal;
  if (normalized.includes('zap') || normalized.includes('motion') || normalized.includes('framer')) return Zap;
  return BookOpen;
}

export default function CoursesTab({ 
  courses, 
  setCourses, 
  isSandboxMode,
  onAddCourse,
  onDeleteCourse,
  onUpdateCourseProgress
}: CoursesTabProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [progress, setProgress] = useState(50);
  const [iconName, setIconName] = useState('Sparkles');
  const [isInserting, setIsInserting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  // Custom syllabus structures for detailed analysis accordion views
  const SYLLABUS_OUTLINES: Record<string, string[]> = {
    'advanced-react-patterns': [
      'Compound Component Structures and Logic Sharing',
      'Control Props & Custom Hooks Integration',
      'Ref Allocation and Forwarding Ciphers',
      'High-performance Render Bailouts with useMemo'
    ],
    'nextjs-mastery': [
      'Server-Components and Client Hydration Boundaries',
      'Parallel and Intercepting Navigation Structures',
      'Incremental Static Regeneration Paths (ISR)',
      'Route Handlers and Server Action Security Rules'
    ],
    'typescript-fundamentals': [
      'Generics and Structured Type Parameters',
      'Conditional Types and Template Literal Modifiers',
      'Mapped Types and Utility Mappings',
      'Declaration Merging and Global Scope Modules'
    ],
    'framer-motion-essentials': [
      'AnimatePresence and Mounting/Unmounting Cycles',
      'Custom Spring Physics Configuration',
      'Shared Layout Animations (layoutId)',
      'Hardware-accelerated Transform and Opacity Rules'
    ]
  };

  const getSyllabusForCourse = (course: Course) => {
    const key = (course.icon_name || course.title || '').toLowerCase();
    if (key.includes('react') || key.includes('spark')) return SYLLABUS_OUTLINES['advanced-react-patterns'];
    if (key.includes('next') || key.includes('layer')) return SYLLABUS_OUTLINES['nextjs-mastery'];
    if (key.includes('type') || key.includes('termin')) return SYLLABUS_OUTLINES['typescript-fundamentals'];
    if (key.includes('motion') || key.includes('framer') || key.includes('zap')) return SYLLABUS_OUTLINES['framer-motion-essentials'];
    
    // Generic syllabus fallback
    return [
      'Core Fundamentals and Architecture Sync',
      'Challenge Lab: Build and Deploy',
      'Performance Profiling and Layout Optimization',
      'Final Term Evaluation Exercise'
    ];
  };

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMessage('Please declare a valid syllabus title.');
      return;
    }

    setIsInserting(true);
    setErrorMessage('');

    const newCourse: Course = {
      id: `course-temp-${Date.now()}`,
      title: title.trim(),
      progress: Math.min(100, Math.max(0, progress)),
      icon_name: iconName,
      created_at: new Date().toISOString()
    };

    const succeeded = await onAddCourse(newCourse);
    setIsInserting(false);

    if (succeeded) {
      setTitle('');
      setProgress(50);
      setIconName('Sparkles');
      setShowAddForm(false);
    } else {
      setErrorMessage('Failed to push courses to DB. Table is missing or unauthorized. Using Local Sandbox instead.');
      // Fallback local save to remain highly interactive
      setCourses(prev => [...prev, { ...newCourse, id: `course-sandbox-${Date.now()}` }]);
      setTitle('');
      setProgress(50);
      setShowAddForm(false);
    }
  };

  const handleIncrementProgress = async (id: string, current: number) => {
    // Highly engaging: lets user click to change bar progress natively
    const nextProgress = current >= 100 ? 0 : Math.min(100, current + 15);
    setCourses(prev => prev.map(c => {
      if (c.id === id) {
        return { ...c, progress: nextProgress };
      }
      return c;
    }));
    if (onUpdateCourseProgress) {
      await onUpdateCourseProgress(id, nextProgress);
    }
  };

  return (
    <article id="courses-manager-panel" className="flex-1 p-6 md:p-8 bg-[#09090B] text-zinc-100 pb-24 md:pb-12 max-w-7xl mx-auto w-full">
      
      {/* Dynamic Breadcrumbs */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
            <span>AETHER SYSTEM</span>
            <span>/</span>
            <span className="text-zinc-400">COURSES COMPILE</span>
          </div>
          <h2 className="text-lg font-sans font-semibold tracking-tight text-white flex items-center gap-2">
            Active Syllabus Controls
          </h2>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="cursor-pointer font-mono text-xs px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-medium transition-colors flex items-center justify-center gap-1.5 self-start shadow-md shadow-purple-500/10 focus:outline-none"
        >
          {showAddForm ? '✕ Close Composer' : '＋ Add Custom Course'}
        </button>
      </header>

      {/* Advanced Drawer/Form to Add Custom Course */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="mb-8"
          >
            <form 
              onSubmit={handleCreateCourse}
              className="bg-[#111111] border border-white/8 rounded-2xl p-6 relative"
            >
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
              
              <h3 className="text-sm font-sans font-semibold text-white tracking-tight mb-4 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-cyan-400" />
                Initialize New Academic Path Catalog
              </h3>

              {errorMessage && (
                <div className="bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs py-2 px-3 rounded-lg mb-4 font-mono">
                  {errorMessage}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Title */}
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-[10px] tracking-wider uppercase font-mono text-zinc-500 block">Syllabus Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Docker Fundamentals or VueJS Advanced"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-white/[0.02] border border-white/8 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50"
                  />
                </div>

                {/* Progress */}
                <div className="space-y-1.5">
                  <label className="text-[10px] tracking-wider uppercase font-mono text-zinc-500 block">Current Progress ({progress}%)</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={progress}
                    onChange={(e) => setProgress(Number(e.target.value))}
                    className="w-full h-1 bg-white/5 rounded-lg appearance-none cursor-pointer accent-purple-500"
                  />
                </div>

                {/* Icon selection */}
                <div className="space-y-2 md:col-span-3">
                  <label className="text-[10px] tracking-wider uppercase font-mono text-zinc-500 block">System Design Badge Emblem</label>
                  <div className="flex gap-4">
                    {[
                      { name: 'Sparkles', icon: Sparkles, label: 'Standard sparkles font' },
                      { name: 'Layers', icon: Layers, label: 'Multi-layer system' },
                      { name: 'Terminal', icon: Terminal, label: 'Compiler terminal' },
                      { name: 'Zap', icon: Zap, label: 'Energy speed tracking' }
                    ].map((badge) => {
                      const Icon = badge.icon;
                      const isSelected = iconName === badge.name;

                      return (
                        <button
                          key={badge.name}
                          type="button"
                          onClick={() => setIconName(badge.name)}
                          className={`flex-1 p-3 rounded-xl border flex flex-col items-center gap-2 transition-all cursor-pointer ${
                            isSelected 
                              ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500' 
                              : 'bg-white/[0.02] text-zinc-400 border-white/5 hover:border-white/10'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                          <span className="text-[9px] font-mono tracking-wider">{badge.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-6">
                <span className="text-[10px] text-zinc-500 font-mono flex items-center gap-2">
                  <Database className="w-4 h-4 text-zinc-600" />
                  {isSandboxMode ? 'Sandbox storage route enabled' : 'Supabase SQL tables active'}
                </span>
                
                <button
                  type="submit"
                  disabled={isInserting}
                  className="cursor-pointer bg-cyan-500 hover:bg-cyan-600 font-sans text-xs font-semibold py-2 px-5 rounded-lg text-white transition-all flex items-center gap-1"
                >
                  {isInserting ? 'Syncing...' : 'Sync Active Route'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Courses List - Staggered Card View */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6 select-none">
        {courses.map((course) => {
          const syllabus = getSyllabusForCourse(course);

          return (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 22 }}
              className="bg-[#111111] border border-white/8 rounded-2xl p-6 flex flex-col justify-between hover:border-white/12 transition-all group relative overflow-hidden"
            >
              <div 
                aria-hidden="true" 
                className="absolute inset-0 bg-gradient-to-br from-purple-950/5 to-transparent pointer-events-none" 
              />
              
              {/* Card headers */}
              <div className="relative z-10 flex items-start justify-between w-full">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center">
                    {React.createElement(getLucideIcon(course.icon_name), { className: "w-5 h-5 text-indigo-400" })}
                  </div>
                  <div>
                    <h3 className="text-md font-sans font-semibold text-white tracking-tight group-hover:text-purple-300 transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-wider">
                      Course Reference ID: {course.id.substring(0, 10)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleIncrementProgress(course.id, course.progress)}
                    title="Simulate complete tasks (+15% Progress)"
                    className="p-1.5 rounded-lg hover:bg-purple-500/10 text-zinc-400 hover:text-purple-400 border border-transparent hover:border-purple-500/20 transition-all cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onDeleteCourse(course.id)}
                    title="Deregister this course"
                    className="p-1.5 rounded-lg hover:bg-red-500/10 text-zinc-500 hover:text-red-400 border border-transparent hover:border-red-500/20 transition-all cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Dynamic Interactive Progress Track */}
              <div className="relative z-10 my-4 bg-black/30 border border-white/5 p-4 rounded-xl">
                <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 mb-2">
                  <span>CURRICULUM PROGRESS COMPLETIONS</span>
                  <span className="text-cyan-400 font-semibold">{course.progress}% Completed</span>
                </div>
                <ProgressBar progress={course.progress} />
                <span className="text-[10px] text-zinc-650 mt-2 block font-sans">
                  💡 Tip: Click the check icon above to simulate completing lessons
                </span>
              </div>

              {/* Accordion Lists of Course Syllabus Topics */}
              <div className="relative z-10 flex flex-col gap-2 border-t border-white/5 pt-4 mt-2">
                <h4 className="text-[10px] uppercase font-mono font-semibold tracking-wider text-zinc-500 block mb-1">
                  Syllabus Deliverables Index
                </h4>
                
                <div className="space-y-1.5">
                  {syllabus.map((topic, i) => (
                    <div 
                      key={i} 
                      className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/15 border border-white/3 text-xs text-zinc-400"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-500/60 shrink-0" />
                      <span className="truncate">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}

        {courses.length === 0 && (
          <div className="col-span-1 xl:col-span-2 bg-[#111111] border border-dashed border-white/10 rounded-2xl py-16 px-6 text-center select-none flex flex-col items-center">
            <HelpCircle className="w-10 h-10 text-zinc-600 mb-4" />
            <h3 className="text-sm font-sans font-medium text-white mb-1">No Academic Pathways Loaded</h3>
            <p className="text-zinc-500 text-xs max-w-sm mb-4">
              Your curriculum is currently empty. Click "Add Custom Course" to compile subjects into your dynamic workspace dashboard.
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="cursor-pointer font-mono text-xs px-3.5 py-1.5 rounded-lg bg-purple-500/20 text-purple-300 border border-purple-500/30 hover:bg-purple-500/30 hover:text-white transition-all focus:outline-none"
            >
              ＋ Compile Course Now
            </button>
          </div>
        )}
      </section>

    </article>
  );
}
