import { motion } from "framer-motion"
import * as Icons from 'lucide-react';
import ProgressBar from './ProgressBar';
import { Course } from '../../types/course';

interface CourseCardProps {
  course: Course;
}

// Icon mapper to load dynamic Lucide icons gracefully by name
function getLucideIcon(iconName: string) {
  const normalized = iconName.trim().toLowerCase();
  
  if (normalized.includes('spark') || normalized.includes('react')) return Icons.Sparkles;
  if (normalized.includes('layer') || normalized.includes('next')) return Icons.Layers;
  if (normalized.includes('termin') || normalized.includes('type')) return Icons.Terminal;
  if (normalized.includes('zap') || normalized.includes('motion') || normalized.includes('framer')) return Icons.Zap;
  
  // Try to match the icon directly if present in Lucide
  const IconComp = (Icons as any)[iconName] || (Icons as any)[iconName.charAt(0).toUpperCase() + iconName.slice(1)];
  return IconComp || Icons.BookOpen;
}

export default function CourseCard({ course }: CourseCardProps) {
  const IconComponent = getLucideIcon(course.icon_name);

  // Gradient selection based on icon/id to add premium visual rhythms
  const getGradientThemes = (icon: string) => {
    const normalized = icon.toLowerCase();
    if (normalized.includes('react') || normalized.includes('spark')) {
      return {
        glow: 'from-cyan-500/20 to-blue-500/10',
        badge: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
        accentBg: 'from-cyan-500 to-blue-500',
      };
    }
    if (normalized.includes('next') || normalized.includes('layer')) {
      return {
        glow: 'from-purple-500/20 to-indigo-500/10',
        badge: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
        accentBg: 'from-purple-500 to-indigo-500',
      };
    }
    if (normalized.includes('type') || normalized.includes('termin')) {
      return {
        glow: 'from-blue-600/20 to-cyan-500/10',
        badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        accentBg: 'from-blue-500 to-cyan-500',
      };
    }
    return {
      glow: 'from-fuchsia-500/20 to-purple-500/10',
      badge: 'bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20',
      accentBg: 'from-fuchsia-500 to-purple-500',
    };
  };

  const themeColors = getGradientThemes(course.icon_name || course.title);

  return (
    <motion.article
      id={`course-card-${course.id}`}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative rounded-2xl bg-[#111111] border border-white/8 p-5 overflow-hidden flex flex-col justify-between h-52 group cursor-pointer hover:border-white/15 transition-colors select-none"
    >
      {/* Dynamic Backglow element that lights up on hover */}
      <div 
        aria-hidden="true"
        className={`absolute -inset-20 bg-gradient-to-tr ${themeColors.glow} opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500 pointer-events-none`}
      />

      {/* Subtle animated border frame */}
      <div 
        aria-hidden="true"
        className="absolute inset-0 border border-transparent rounded-2xl group-hover:border-purple-500/25 transition-colors duration-500 pointer-events-none z-10"
      />

      {/* Top Header Row of Card */}
      <div className="relative z-10 flex items-center justify-between w-full">
        {/* Dynamic Icon */}
        <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center group-hover:bg-white/10 group-hover:border-white/10 transition-colors">
          <IconComponent className="w-5 h-5 text-zinc-300 group-hover:text-white transition-colors" aria-hidden="true" />
        </div>

        {/* Dynamic Badge Category */}
        <span className={`text-[10px] uppercase font-mono tracking-wider px-2.5 py-0.5 rounded-full border ${themeColors.badge}`}>
          Academic Route
        </span>
      </div>

      {/* Course Core Details */}
      <div className="relative z-10 flex flex-col gap-1.5 mt-4">
        <h3 className="text-md font-sans font-medium text-white tracking-tight group-hover:text-purple-300 transition-colors line-clamp-1">
          {course.title}
        </h3>
        <p className="text-zinc-500 text-xs font-sans line-clamp-1">
          Curated syllabus and challenge labs
        </p>
      </div>

      {/* Progress Section */}
      <div className="relative z-10 mt-auto pt-3">
        <ProgressBar progress={course.progress} showText={true} />
      </div>
    </motion.article>
  );
}
