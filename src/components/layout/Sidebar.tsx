import { motion } from "framer-motion"
import { 
  LayoutDashboard, 
  BookOpen, 
  Flame, 
  Settings, 
  Sparkles, 
  GraduationCap,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: { email: string; name: string; avatar: string } | null;
  onSignOut: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, user, onSignOut }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'analytics', label: 'Analytics', icon: Flame },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside 
      id="dashboard-sidebar"
      className="hidden md:flex flex-col w-20 lg:w-64 shrink-0 h-screen sticky top-0 bg-[#111111] border-r border-white/8 py-6 px-4 z-40 transition-all duration-300 select-none justify-between"
    >
      <div className="flex flex-col gap-8">
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-purple-500/20 active:scale-95 transition-all">
            <GraduationCap className="w-5 h-5 text-white" aria-hidden="true" />
          </div>
          <span className="hidden lg:block text-md font-sans font-semibold tracking-tight text-white">
            Aether Academic
          </span>
        </div>

        {/* Menu Items */}
        <nav className="flex flex-col gap-1.5" aria-label="Main Navigation">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                id={`sidebar-item-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`relative flex items-center gap-3 px-3 py-3 rounded-xl transition-colors font-sans text-sm font-medium w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/50 ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
                aria-label={`Go to ${item.label}`}
              >
                {/* Active Tab Background Animation using Framer Motion's layoutId */}
                {isActive && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute inset-0 bg-white/[0.06] border border-white/[0.04] rounded-xl"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}

                <div className={`relative z-10 flex items-center ${isActive ? 'text-purple-400' : ''}`}>
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                
                <span className="relative z-10 hidden lg:block overflow-hidden text-ellipsis whitespace-nowrap">
                  {item.label}
                </span>

                {isActive && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-purple-500 shadow-md shadow-purple-500/50 hidden lg:block" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* User Mini Profile / Brand Note */}
      <div className="flex flex-col gap-4 border-t border-white/5 pt-6">
        {user ? (
          <div className="flex flex-col gap-3">
            <div className="flex flex-col lg:flex-row items-center gap-2 px-1">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="relative w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-500 p-0.5 shadow-md shrink-0">
                  <div className="w-full h-full rounded-full bg-[#111111] flex items-center justify-center font-bold text-xs text-white uppercase">
                    {user.avatar.substring(0, 3)}
                  </div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[#111111] rounded-full" />
                </div>
                <div className="hidden lg:flex flex-col overflow-hidden">
                  <span className="text-xs font-semibold text-white truncate">{user.name}</span>
                  <span className="text-[10px] text-zinc-500 font-mono tracking-tight truncate">{user.email}</span>
                </div>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-2 px-2 py-2 bg-purple-500/5 border border-purple-500/20 rounded-xl">
              <Sparkles className="w-4 h-4 text-purple-400 shrink-0 animate-pulse" />
              <span className="text-[10px] text-purple-300 font-medium">Aether Pro Active</span>
            </div>
          </div>
        ) : (
          <div className="hidden lg:block text-center text-xs text-zinc-500 font-mono">
            Unauthenticated profile
          </div>
        )}
      </div>
    </aside>
  );
}
