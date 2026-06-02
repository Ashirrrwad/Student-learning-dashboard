import { motion } from "framer-motion"
import { Calendar, Info } from 'lucide-react';

export default function ActivityTile() {
  // Generate 20 columns over 7 days = 140 elements
  const columns = 20;
  const days = 7;
  const totalCells = columns * days;

  // Let's seed a deterministic pseudo-random sequence for learning engagement, higher on recent and certain cycles
  const cellActivity = Array.from({ length: totalCells }).map((_, idx) => {
    const factor = (Math.sin(idx / 5) + Math.cos(idx / 12) + 2) / 4;
    const randomIntensity = Math.abs(factor);
    if (randomIntensity < 0.25) return 0; // No activity
    if (randomIntensity < 0.5) return 1;  // Low activity
    if (randomIntensity < 0.75) return 2; // Medium activity
    return 3;                             // High activity
  });

  const getIntensityColor = (level: number) => {
    switch (level) {
      case 1:
        return 'bg-purple-950/40 border-purple-900/40 hover:bg-purple-900/60 hover:scale-125';
      case 2:
        return 'bg-purple-800/50 border-purple-700/50 hover:bg-purple-600/70 hover:scale-125';
      case 3:
        return 'bg-purple-500 border-purple-400 hover:bg-purple-400 hover:scale-125 hover:shadow-lg hover:shadow-purple-500/50';
      default:
        return 'bg-white/[0.02] border-white/5 hover:bg-white/10 hover:scale-125';
    }
  };

  const dayLabels = ['Mon', '', 'Wed', '', 'Fri', '', 'Sun'];

  return (
    <section 
      id="activity-tile-card"
      className="col-span-1 lg:col-span-3 rounded-2xl bg-[#111111] border border-white/8 p-6 overflow-hidden flex flex-col justify-between group hover:border-indigo-500/20 transition-all duration-500 shadow-xl select-none"
    >
      {/* Top Details */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-indigo-400" aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <h3 className="text-sm font-sans font-medium text-white tracking-tight">
              Curriculum Activity History
            </h3>
            <span className="text-[11px] text-zinc-500 font-sans">
              Daily syllabus milestones and challenge completion submissions
            </span>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 bg-white/5 px-2.5 py-1 rounded-lg border border-white/5 text-[11px] text-zinc-400 font-mono">
          <Info className="w-3.5 h-3.5 text-indigo-400" />
          <span>92 Commits this month</span>
        </div>
      </div>

      {/* Contribution Calendar Wrapper */}
      <div className="flex items-start gap-3 overflow-x-auto py-2 scrollbar-none">
        {/* Day labels column */}
        <div className="flex flex-col justify-between h-[104px] text-[10px] font-mono text-zinc-500 pr-1 select-none pt-0.5">
          {dayLabels.map((lbl, idx) => (
            <span key={idx} className="h-3 text-right">
              {lbl}
            </span>
          ))}
        </div>

        {/* Contribution grid box */}
        <div 
          className="grid grid-flow-col gap-1.5"
          style={{ gridTemplateRows: `repeat(${days}, minmax(0, 1fr))` }}
        >
          {cellActivity.map((density, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ 
                type: 'spring', 
                stiffness: 450, 
                damping: 25, 
                delay: (idx % columns) * 0.01 + (idx % days) * 0.005 
              }}
              className={`w-3.5 h-3.5 rounded-[3px] border transition-all duration-200 cursor-help ${getIntensityColor(density)}`}
              title={`Day ${Math.floor(idx / days) + 1}, week ${idx % days + 1}: ${density === 3 ? 'Heavy' : density === 2 ? 'Medium' : density === 1 ? 'Light' : 'No'} academic commitment`}
            />
          ))}
        </div>
      </div>

      {/* Grid Legend Footer */}
      <div className="flex items-center justify-between text-[11px] text-zinc-500 mt-4 border-t border-white/5 pt-3 select-none">
        <span className="font-sans">Showing last 20 academic weeks</span>
        <div className="flex items-center gap-1.5 font-mono">
          <span>Less</span>
          <span className="w-3 h-3 rounded-[2.5px] bg-[#111111] border border-white/5" />
          <span className="w-3 h-3 rounded-[2.5px] bg-purple-950/40 border border-purple-900/40" />
          <span className="w-3 h-3 rounded-[2.5px] bg-purple-800/50 border border-purple-700/50" />
          <span className="w-3 h-3 rounded-[2.5px] bg-purple-500 border border-purple-400" />
          <span>More</span>
        </div>
      </div>
    </section>
  );
}
