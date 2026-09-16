import React from 'react';
import { motion } from 'motion/react';
import {
  LayoutDashboard,
  BookOpen,
  Target,
  FileCheck,
  Award,
  BookMarked,
  PlusCircle,
  ShieldCheck,
  X,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { ThemeToggle } from '../common/ThemeToggle';

interface SidebarProps {
  activeTab: string;
  onSelectTab?: (tab: string) => void;
  setActiveTab?: (tab: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
  onOpenCreateCourse?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  setActiveTab,
  isOpen = false,
  onClose,
  onOpenCreateCourse
}) => {
  const { currentRole, currentUser } = useAuth();
  const { isDark } = useTheme();

  const handleSelect = (tab: string) => {
    if (onSelectTab) onSelectTab(tab);
    if (setActiveTab) setActiveTab(tab);
    if (onClose) onClose();
  };

  const navItems = [
    {
      id: 'dashboard',
      label: currentRole === 'employee' 
        ? 'Dashboard' 
        : currentRole === 'trainer' 
        ? 'Trainer Studio' 
        : currentRole === 'manager' 
        ? 'Manager Hub' 
        : 'Admin Center',
      icon: LayoutDashboard,
    },
    {
      id: 'courses',
      label: 'Course Catalog',
      icon: BookOpen
    },
    {
      id: 'competencies',
      label: 'Skill Gap & Matrix',
      icon: Target
    },
    {
      id: 'assessments',
      label: 'Assessments',
      icon: FileCheck
    },
    {
      id: 'certificates',
      label: 'Certifications',
      icon: Award
    },
    {
      id: 'knowledge',
      label: 'Knowledge Hub',
      icon: BookMarked
    }
  ];

  return (
    <>
      {/* Mobile / Tablet Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/80 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container: normal in desktop, slide-in drawer on mobile/tablet if isOpen */}
      <aside
        id="main-sidebar"
        className={`frosted-glass rounded-[28px] p-4.5 flex flex-col shadow-2xl transition-all duration-300 ${
          isDark ? 'text-zinc-300' : 'text-zinc-800'
        } ${
          isOpen
            ? isDark
              ? 'fixed inset-y-0 left-0 z-50 w-72 m-3 bg-[#0d0f15]/95 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.9)] overflow-y-auto'
              : 'fixed inset-y-0 left-0 z-50 w-72 m-3 bg-white/98 border border-black/10 shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-y-auto'
            : 'w-full'
        }`}
      >
        {/* Mobile Header with Close Button */}
        {isOpen && (
          <div className={`flex items-center justify-between pb-3 mb-2 border-b lg:hidden ${
            isDark ? 'border-white/10' : 'border-black/10'
          }`}>
            <span className={`font-display font-bold text-xs uppercase tracking-wider ${
              isDark ? 'text-white' : 'text-zinc-950'
            }`}>
              Navigation Menu
            </span>
            <button
              onClick={onClose}
              className={`p-1.5 rounded-full transition ${
                isDark ? 'hover:bg-white/10 text-zinc-400 hover:text-white' : 'hover:bg-black/5 text-zinc-600 hover:text-black'
              }`}
              aria-label="Close sidebar menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* User Context Header: Active Workspace with refined padding, border & soft glow */}
        <div className={`p-4 mb-4 rounded-[22px] border transition-all ${
          isDark
            ? 'bg-gradient-to-b from-white/[0.08] to-white/[0.02] border-white/10 shadow-[0_8px_24px_-4px_rgba(0,0,0,0.5),0_0_20px_rgba(194,248,102,0.06)]'
            : 'bg-gradient-to-b from-black/[0.04] to-black/[0.01] border-black/10 shadow-[0_4px_16px_rgba(0,0,0,0.04)]'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-[10px] font-mono tracking-widest uppercase font-semibold ${
              isDark ? 'text-zinc-400' : 'text-zinc-500'
            }`}>
              Active Workspace
            </span>
            <span className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full animate-pulse ${
                isDark
                  ? 'bg-[#c2f866] shadow-[0_0_8px_#c2f866]'
                  : 'bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)]'
              }`} />
              <span className={`text-[9px] font-mono uppercase tracking-wider font-bold ${
                isDark ? 'text-[#c2f866]' : 'text-orange-600'
              }`}>ONLINE</span>
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className={`text-xs font-extrabold uppercase tracking-wider truncate ${
                isDark ? 'text-white' : 'text-zinc-950'
              }`}>
                {currentRole}
              </div>
              <div className={`text-[11px] font-semibold truncate max-w-[140px] mt-0.5 ${
                isDark ? 'text-[#c2f866]' : 'text-orange-600'
              }`}>
                {currentUser.name}
              </div>
            </div>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 border ${
              isDark
                ? 'bg-white/10 border-white/20 text-white'
                : 'bg-black text-white border-black shadow-sm'
            }`}>
              {currentUser.name.charAt(0)}
            </div>
          </div>
        </div>

        {/* Navigation list with breathing room */}
        <nav className="space-y-2.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <motion.button
                key={item.id}
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                id={`sidebar-nav-${item.id}-btn`}
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs transition-all cursor-pointer group ${
                  isActive
                    ? isDark
                      ? 'bg-gradient-to-r from-[#c2f866] to-[#b4f553] text-black font-extrabold shadow-[0_4px_20px_rgba(194,248,102,0.22)]'
                      : 'bg-gradient-to-r from-orange-600 to-amber-500 text-white font-extrabold shadow-[0_4px_16px_rgba(234,88,12,0.28)]'
                    : isDark
                      ? 'text-zinc-300 hover:text-white hover:bg-white/[0.07] border border-transparent hover:border-white/10 font-medium'
                      : 'text-zinc-700 hover:text-black hover:bg-black/[0.05] border border-transparent hover:border-black/10 font-semibold'
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Left accent bar on active item */}
                  {isActive && (
                    <span className={`w-1 h-4 rounded-full shrink-0 ${
                      isDark ? 'bg-black' : 'bg-white'
                    }`} />
                  )}
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive
                        ? isDark ? 'text-black stroke-[2.5]' : 'text-white stroke-[2.5]'
                        : isDark
                          ? 'text-zinc-400 group-hover:text-[#c2f866]'
                          : 'text-zinc-500 group-hover:text-orange-600'
                    }`}
                  />
                  <span className="tracking-wide">{item.label}</span>
                </div>
                {isActive ? (
                  <ChevronRight className={`w-3.5 h-3.5 stroke-[2.5] ${
                    isDark ? 'text-black' : 'text-white'
                  }`} />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                )}
              </motion.button>
            );
          })}
        </nav>

        {/* Quick Trainer / Admin CTA */}
        {(currentRole === 'trainer' || currentRole === 'admin') && onOpenCreateCourse && (
          <div className={`mt-5 pt-3.5 border-t ${isDark ? 'border-white/10' : 'border-black/10'}`}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              onClick={onOpenCreateCourse}
              className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 transition cursor-pointer shadow-sm group ${
                isDark
                  ? 'bg-[#1e2029] hover:bg-[#c2f866] hover:text-black text-white border-white/10'
                  : 'bg-black hover:bg-orange-600 text-white border-black shadow-md'
              }`}
            >
              <PlusCircle className={`w-3.5 h-3.5 transition-colors ${
                isDark ? 'text-[#c2f866] group-hover:text-black' : 'text-white'
              }`} />
              <span>Create Course</span>
            </motion.button>
          </div>
        )}

        {/* In-Sidebar Theme Mode Switcher */}
        <div className={`mt-4 pt-3.5 border-t ${isDark ? 'border-white/10' : 'border-black/10'}`}>
          <ThemeToggle variant="sidebar" />
        </div>

        {/* Footer info: Anchored with increased top spacing and divider */}
        <div className={`mt-auto pt-4 border-t flex items-center justify-between text-[10px] ${
          isDark ? 'border-white/10 text-zinc-400' : 'border-black/10 text-zinc-600'
        }`}>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className={`w-3.5 h-3.5 ${isDark ? 'text-[#c2f866]' : 'text-orange-600'}`} />
            <span className={`font-semibold ${isDark ? 'text-zinc-300' : 'text-zinc-800'}`}>Capacity Connect</span>
          </div>
          <span className={`font-mono px-2 py-0.5 rounded-full border ${
            isDark ? 'text-zinc-500 bg-white/5 border-white/5' : 'text-zinc-700 bg-black/5 border-black/10'
          }`}>
            v3.0
          </span>
        </div>
      </aside>
    </>
  );
};
