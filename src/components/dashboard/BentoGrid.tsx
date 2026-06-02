import { motion } from "framer-motion"
import { Course } from '../../types/course';
import HeroTile from './HeroTile';
import CourseCard from './CourseCard';
import ActivityTile from './ActivityTile';
import { Sparkles, Trophy, BookOpen } from 'lucide-react';

interface BentoGridProps {
  courses: Course[];
  userName?: string;
  streakDays?: number;
}

export default function BentoGrid({ courses, userName, streakDays }: BentoGridProps) {
  // Framer Motion staggered container animation configuration
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,  // Cards cascade loading animation delay
        delayChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: 'spring' as const, 
        stiffness: 100, 
        damping: 15 
      } 
    }
  };

  // Select first 4 courses for clean layouts
  const displayCourses = courses.slice(0, 4);

  return (
    <motion.section 
      id="bento-grid-section"
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl mx-auto px-4 md:px-0"
    >
      {/* 1. Hero Welcome Card (Full Width) */}
      <motion.div variants={itemVariants} className="col-span-1 md:col-span-2 lg:col-span-3">
        <HeroTile userName={userName} streakDays={streakDays} />
      </motion.div>

      {/* Mini Stats Banner Block - Beautiful custom fillers to enhance Bento visual diversity */}
      <motion.div 
        variants={itemVariants} 
        className="col-span-1 md:col-span-2 lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        <div className="bg-[#111111] border border-white/8 rounded-2xl p-4 flex items-center gap-3 hover:border-violet-500/20 transition-all">
          <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/25 flex items-center justify-center text-violet-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-zinc-500 text-[10px] uppercase font-mono tracking-wider font-medium">Daily Goals</h4>
            <span className="text-white text-md font-sans font-semibold tracking-tight">4 / 5 Complete</span>
          </div>
        </div>

        <div className="bg-[#111111] border border-white/8 rounded-2xl p-4 flex items-center gap-3 hover:border-cyan-500/20 transition-all">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-zinc-500 text-[10px] uppercase font-mono tracking-wider font-medium">Monthly XP</h4>
            <span className="text-white text-md font-sans font-semibold tracking-tight">18,450 XP (+24%)</span>
          </div>
        </div>

        <div className="bg-[#111111] border border-white/8 rounded-2xl p-4 flex items-center gap-3 hover:border-emerald-500/20 transition-all">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-zinc-500 text-[10px] uppercase font-mono tracking-wider font-medium">Topic Completion</h4>
            <span className="text-white text-md font-sans font-semibold tracking-tight">78% Overall Average</span>
          </div>
        </div>
      </motion.div>

      {/* 2. Course Cards Tiles (Responsive Grid within grid) */}
      <div className="col-span-1 md:col-span-2 lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {displayCourses.map((course) => (
          <motion.div key={course.id} variants={itemVariants}>
            <CourseCard course={course} />
          </motion.div>
        ))}
      </div>

      {/* 3. Github-style Activity Heatmap (Full Width) */}
      <motion.div variants={itemVariants} className="col-span-1 md:col-span-2 lg:col-span-3">
        <ActivityTile />
      </motion.div>
    </motion.section>
  );
}
