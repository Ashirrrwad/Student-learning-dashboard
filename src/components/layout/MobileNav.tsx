import { motion } from "framer-motion"
import { 
  LayoutDashboard, 
  BookOpen, 
  Flame, 
  Settings 
} from 'lucide-react';

interface MobileNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function MobileNav({ activeTab, setActiveTab }: MobileNavProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'analytics', label: 'Stats', icon: Flame },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav 
      id="mobile-navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#09090B]/85 backdrop-blur-xl border-t border-white/8 px-6 pb-2 pt-1.5 z-50 flex items-center justify-around select-none"
      aria-label="Mobile Navigation"
    >
      {menuItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            id={`mobile-nav-${item.id}`}
            onClick={() => setActiveTab(item.id)}
            className="relative flex flex-col items-center justify-center gap-1 py-1 px-4 text-center cursor-pointer focus:outline-none"
            aria-label={`Go to ${item.label}`}
          >
            {/* Animated background shape to emphasize active selection */}
            {isActive && (
              <motion.span
                layoutId="activeTabUnderlineMobile"
                className="absolute inset-0 bg-white/5 border border-white/5 rounded-2xl"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}

            <div className={`relative z-10 transition-transform duration-200 ${
              isActive ? 'text-purple-400 scale-110' : 'text-zinc-500 hover:text-zinc-300'
            }`}>
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>

            <span className={`relative z-10 text-[10px] font-sans font-medium transition-colors ${
              isActive ? 'text-white' : 'text-zinc-500'
            }`}>
              {item.label}
            </span>

            {/* Top dot to emphasize active status */}
            {isActive && (
              <span className="absolute top-0 w-1 h-1 rounded-full bg-purple-500 shadow-lg shadow-purple-500/50" />
            )}
          </button>
        );
      })}
    </nav>
  );
}
