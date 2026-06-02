import { motion } from "framer-motion"

interface ProgressBarProps {
  progress: number;
  showText?: boolean;
}

export default function ProgressBar({ progress, showText = false }: ProgressBarProps) {
  const sanitizedProgress = Math.min(100, Math.max(0, progress));

  return (
    <div id="progress-container" className="w-full flex flex-col gap-1.5 select-none">
      {showText && (
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-zinc-500">Progress</span>
          <span className="text-indigo-400 font-semibold">{sanitizedProgress}%</span>
        </div>
      )}
      
      <div 
        id="progress-track"
        className="relative w-full h-2 rounded-full bg-white/5 overflow-hidden border border-white/[0.03]"
      >
        {/* Glow effect matching the progress */}
        <div 
          className="absolute inset-0 bg-gradient-to-r from-purple-600/25 to-cyan-500/25 blur-sm"
          style={{ transform: `scaleX(${sanitizedProgress / 100})`, transformOrigin: 'left' }}
        />

        {/* Dynamic Accelerated Indicator */}
        <motion.div
          id="progress-indicator"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: sanitizedProgress / 100 }}
          transition={{ type: 'spring', stiffness: 80, damping: 15, delay: 0.1 }}
          className="h-full w-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 rounded-full origin-left"
          style={{ WebkitTransformOrigin: 'left' }}
        />
      </div>
    </div>
  );
}
