import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface ThemeToggleProps {
  variant?: 'pill' | 'icon' | 'sidebar';
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  variant = 'icon',
  className = ''
}) => {
  const { theme, toggleTheme, isDark } = useTheme();

  if (variant === 'sidebar') {
    return (
      <button
        onClick={toggleTheme}
        id="sidebar-theme-toggle-btn"
        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer group ${
          isDark
            ? 'bg-white/[0.04] text-zinc-300 hover:text-white hover:bg-white/[0.08] border border-white/10'
            : 'bg-black/[0.04] text-zinc-700 hover:text-zinc-950 hover:bg-black/[0.08] border border-black/10'
        } ${className}`}
        aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      >
        <div className="flex items-center gap-2.5">
          <div
            className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors ${
              isDark
                ? 'bg-zinc-800 text-amber-300'
                : 'bg-orange-100 text-orange-600'
            }`}
          >
            {isDark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
          </div>
          <span>Theme Mode</span>
        </div>
        <span
          className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
            isDark
              ? 'bg-white/10 text-zinc-300 border border-white/10'
              : 'bg-black/5 text-zinc-800 border border-black/10'
          }`}
        >
          {isDark ? 'Dark (Obsidian)' : 'Light (Clay)'}
        </span>
      </button>
    );
  }

  if (variant === 'pill') {
    return (
      <button
        onClick={toggleTheme}
        id="navbar-theme-toggle-pill"
        className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
          isDark
            ? 'bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 hover:text-white border-white/10 shadow-sm'
            : 'bg-white/80 hover:bg-white text-zinc-800 hover:text-black border-black/10 shadow-sm'
        } ${className}`}
        title={`Switch to ${isDark ? 'Light' : 'Dark'} Mode`}
      >
        <div className="relative w-4 h-4 flex items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.div
                key="dark"
                initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                transition={{ duration: 0.2 }}
                className="text-amber-300"
              >
                <Moon className="w-3.5 h-3.5" />
              </motion.div>
            ) : (
              <motion.div
                key="light"
                initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                transition={{ duration: 0.2 }}
                className="text-orange-500"
              >
                <Sun className="w-3.5 h-3.5" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <span className="text-[11px] font-medium tracking-wide">
          {isDark ? 'Dark' : 'Light'}
        </span>
      </button>
    );
  }

  // Default 'icon' variant
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.94 }}
      onClick={toggleTheme}
      id="theme-toggle-btn"
      className={`relative p-2.5 rounded-full transition-all cursor-pointer border ${
        isDark
          ? 'bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 hover:text-amber-300 border-white/10 hover:border-amber-400/30 shadow-[0_0_12px_rgba(0,0,0,0.5)]'
          : 'bg-[#dedfe1]/90 hover:bg-white text-zinc-700 hover:text-orange-600 border-black/10 hover:border-orange-500/40 shadow-[0_2px_8px_rgba(0,0,0,0.06)]'
      } ${className}`}
      aria-label={`Switch to ${isDark ? 'Light' : 'Dark'} Mode`}
      title={`Switch to ${isDark ? 'Light Mode (Pixel Rise Clay)' : 'Dark Mode (Obsidian)'}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.div
            key="moon"
            initial={{ opacity: 0, rotate: -60, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 60, scale: 0.6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center"
          >
            <Moon className="w-4 h-4 text-amber-300 drop-shadow-[0_0_8px_rgba(252,211,77,0.4)]" />
          </motion.div>
        ) : (
          <motion.div
            key="sun"
            initial={{ opacity: 0, rotate: -60, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 60, scale: 0.6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center"
          >
            <Sun className="w-4 h-4 text-orange-500 drop-shadow-[0_0_8px_rgba(249,115,22,0.4)]" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
};
