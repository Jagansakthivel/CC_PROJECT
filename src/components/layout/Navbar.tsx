import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bell,
  Shield,
  GraduationCap,
  Users,
  Sparkles,
  LogOut,
  ChevronDown,
  BookOpen,
  Target,
  FileCheck,
  Award,
  BookMarked,
  Menu
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { ThemeToggle } from '../common/ThemeToggle';
import { UserRole } from '../../types';

interface NavbarProps {
  activeTab?: string;
  onNavigateTab?: (tab: string) => void;
  setActiveTab?: (tab: string) => void;
  onToggleSidebar?: () => void;
  onOpenNotifications: () => void;
  onOpenAuthModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab = 'dashboard',
  onNavigateTab,
  setActiveTab,
  onToggleSidebar,
  onOpenNotifications,
  onOpenAuthModal
}) => {
  const { currentUser, currentRole, switchRole, unreadCount } = useAuth();
  const { isDark } = useTheme();
  const [roleDropdownOpen, setRoleDropdownOpen] = React.useState(false);

  const navigate = (tab: string) => {
    if (onNavigateTab) onNavigateTab(tab);
    if (setActiveTab) setActiveTab(tab);
  };

  const navLinks = [
    { id: 'dashboard', label: 'Home' },
    { id: 'courses', label: 'Courses' },
    { id: 'competencies', label: 'Skills' },
    { id: 'assessments', label: 'Assessments' },
    { id: 'certificates', label: 'Certifications' },
    { id: 'knowledge', label: 'Knowledge' }
  ];

  const roleConfig: Record<UserRole, { label: string; icon: any; color: string }> = {
    employee: {
      label: 'Learner',
      icon: GraduationCap,
      color: isDark
        ? 'text-emerald-300 border-emerald-500/40 bg-emerald-950/50 hover:bg-emerald-900/60 hover:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30 shadow-[0_0_15px_rgba(16,185,129,0.15)]'
        : 'text-emerald-900 border-emerald-300 bg-emerald-100/70 hover:bg-emerald-100 hover:border-emerald-400 shadow-sm'
    },
    trainer: {
      label: 'Instructor',
      icon: BookOpen,
      color: isDark
        ? 'text-cyan-300 border-cyan-500/40 bg-cyan-950/50 hover:bg-cyan-900/60 hover:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
        : 'text-cyan-900 border-cyan-300 bg-cyan-100/70 hover:bg-cyan-100 hover:border-cyan-400 shadow-sm'
    },
    manager: {
      label: 'Manager',
      icon: Users,
      color: isDark
        ? 'text-purple-300 border-purple-500/40 bg-purple-950/50 hover:bg-purple-900/60 hover:border-purple-400 focus:ring-2 focus:ring-purple-400/30 shadow-[0_0_15px_rgba(168,85,247,0.15)]'
        : 'text-purple-900 border-purple-300 bg-purple-100/70 hover:bg-purple-100 hover:border-purple-400 shadow-sm'
    },
    admin: {
      label: 'Admin',
      icon: Shield,
      color: isDark
        ? 'text-amber-300 border-amber-500/40 bg-amber-950/50 hover:bg-amber-900/60 hover:border-amber-400 focus:ring-2 focus:ring-amber-400/30 shadow-[0_0_15px_rgba(245,158,11,0.15)]'
        : 'text-amber-900 border-amber-300 bg-amber-100/70 hover:bg-amber-100 hover:border-amber-400 shadow-sm'
    }
  };

  const currentRoleInfo = roleConfig[currentRole];
  const RoleIcon = currentRoleInfo.icon;

  const handleRoleSelect = (role: UserRole) => {
    switchRole(role);
    setRoleDropdownOpen(false);
    navigate('dashboard');
  };

  return (
    <header className={`sticky top-0 z-40 px-4 sm:px-8 lg:px-12 py-3.5 backdrop-blur-2xl ${
      isDark
        ? 'bg-[#07080b]/85 border-b border-white/[0.08] shadow-[0_12px_40px_-16px_rgba(0,0,0,0.85)]'
        : 'bg-[#ececee]/90 border-b border-black/[0.08] shadow-[0_4px_24px_-6px_rgba(0,0,0,0.06)]'
    } transition-colors duration-300`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 lg:gap-8">
        {/* Left: Brand / Logo & Mobile Menu Toggle */}
        <div className="flex items-center gap-3 sm:gap-6">
          {onToggleSidebar && (
            <button
              onClick={onToggleSidebar}
              className={`lg:hidden p-2 rounded-xl transition cursor-pointer border ${
                isDark
                  ? 'text-zinc-300 hover:text-white hover:bg-white/10 border-white/5'
                  : 'text-zinc-700 hover:text-black hover:bg-black/5 border-black/5'
              }`}
              aria-label="Toggle navigation drawer"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          <button
            onClick={() => navigate('dashboard')}
            className="flex items-center gap-3 group text-left focus:outline-none cursor-pointer"
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-base transition-all group-hover:scale-105 ${
              isDark
                ? 'bg-[#c2f866] text-black shadow-[0_0_20px_rgba(194,248,102,0.5)] group-hover:shadow-[0_0_25px_rgba(194,248,102,0.7)]'
                : 'bg-gradient-to-tr from-orange-600 to-amber-500 text-white shadow-[0_0_16px_rgba(234,88,12,0.4)]'
            }`}>
              <span className="font-display">C</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className={`font-display font-extrabold tracking-tight text-xl uppercase ${
                isDark ? 'text-white' : 'text-zinc-950'
              }`}>
                LEARN<span className={isDark ? 'text-[#c2f866]' : 'text-orange-600'}>ME</span>
              </span>
              <span className={`hidden lg:inline-block text-[10px] uppercase font-mono tracking-widest pl-2 border-l ${
                isDark ? 'text-zinc-400 border-white/15' : 'text-zinc-500 border-black/15'
              }`}>
                CAPACITY CONNECT
              </span>
            </div>
          </button>
        </div>

        {/* Center: Desktop Navigation Links (Smooth clay pill bar matching image.png) */}
        <nav className={`hidden md:flex items-center gap-1.5 p-1.5 rounded-full ${
          isDark
            ? 'bg-white/[0.03] border border-white/[0.08] shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]'
            : 'bg-[#dedfe1]/90 border border-black/10 shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)]'
        }`}>
          {navLinks.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`navbar-link-${item.id}`}
                onClick={() => navigate(item.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer ${
                  isActive
                    ? isDark
                      ? 'bg-white text-zinc-950 font-bold shadow-[0_2px_12px_rgba(255,255,255,0.25),0_1px_2px_rgba(0,0,0,0.15)] border border-white'
                      : 'bg-white text-zinc-950 font-extrabold shadow-[0_2px_8px_rgba(0,0,0,0.1)] border border-black/5'
                    : isDark
                      ? 'text-zinc-300 hover:text-white hover:bg-white/[0.08]'
                      : 'text-zinc-700 hover:text-black hover:bg-white/60 font-semibold'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Actions, Theme Toggle, Role Selector & User Profile */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {/* Theme Mode Toggle (Sun/Moon) */}
          <ThemeToggle />

          {/* Quick Demo Role Switcher Dropdown */}
          <div className="relative">
            <button
              id="role-switcher-dropdown-btn"
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold backdrop-blur-xl transition-all cursor-pointer focus:outline-none ${currentRoleInfo.color}`}
              title="Switch role view"
            >
              <RoleIcon className="w-3.5 h-3.5" />
              <span className="font-bold uppercase tracking-wider">{currentRoleInfo.label}</span>
              <ChevronDown className="w-3 h-3 opacity-70 ml-0.5" />
            </button>

            <AnimatePresence>
              {roleDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: -6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className={`absolute right-0 mt-2 w-56 rounded-2xl shadow-2xl py-2 z-50 origin-top-right overflow-hidden border ${
                    isDark
                      ? 'bg-[#0f1118]/95 border-white/15 text-zinc-200'
                      : 'bg-white/98 border-black/10 text-zinc-800 shadow-[0_20px_40px_rgba(0,0,0,0.12)]'
                  }`}
                  id="role-switcher-menu"
                >
                  <div className={`px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest border-b ${
                    isDark ? 'text-zinc-400 border-white/10' : 'text-zinc-500 border-black/10'
                  }`}>
                    Select Perspective
                  </div>
                  {(['employee', 'trainer', 'manager', 'admin'] as UserRole[]).map((role) => {
                    const info = roleConfig[role];
                    const Icon = info.icon;
                    const isSelected = currentRole === role;
                    return (
                      <button
                        key={role}
                        id={`switch-role-${role}-btn`}
                        onClick={() => handleRoleSelect(role)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 text-left text-xs transition cursor-pointer ${
                          isSelected
                            ? isDark
                              ? 'bg-[#c2f866]/15 text-[#c2f866] font-bold border-l-2 border-[#c2f866]'
                              : 'bg-orange-50 text-orange-700 font-bold border-l-2 border-orange-600'
                            : isDark
                              ? 'text-zinc-300 hover:bg-white/10 hover:text-white'
                              : 'text-zinc-700 hover:bg-black/5 hover:text-black'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className={`w-4 h-4 ${
                            isSelected
                              ? isDark ? 'text-[#c2f866]' : 'text-orange-600'
                              : isDark ? 'text-zinc-400' : 'text-zinc-500'
                          }`} />
                          <span>{info.label} View</span>
                        </div>
                        {isSelected && (
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            isDark
                              ? 'bg-[#c2f866] shadow-[0_0_6px_#c2f866]'
                              : 'bg-orange-600 shadow-[0_0_6px_rgba(234,88,12,0.6)]'
                          }`} />
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Notifications Button */}
          <button
            id="navbar-notifications-btn"
            onClick={onOpenNotifications}
            className={`relative p-2.5 rounded-full transition cursor-pointer border ${
              isDark
                ? 'text-zinc-300 hover:text-white hover:bg-white/10 border-transparent hover:border-white/10'
                : 'text-zinc-700 hover:text-black hover:bg-black/5 border-transparent hover:border-black/10'
            }`}
            aria-label="View notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className={`absolute top-1.5 right-1.5 flex items-center justify-center min-w-[16px] h-[16px] px-1 text-[9px] font-bold rounded-full ring-2 ${
                isDark
                  ? 'text-black bg-[#c2f866] ring-[#07080b]'
                  : 'text-white bg-orange-600 ring-white'
              } animate-pulse`}>
                {unreadCount}
              </span>
            )}
          </button>

          {/* User Profile Pill (Adapted for light mode like image.png's sleek black pill) */}
          <button
            id="switch-account-modal-btn"
            onClick={onOpenAuthModal}
            className={`flex items-center gap-2.5 rounded-full pl-2 pr-3.5 py-1.5 text-xs font-semibold transition shadow-sm group cursor-pointer border ${
              isDark
                ? 'bg-white/[0.05] hover:bg-white/[0.09] border-white/10 hover:border-white/20 text-white'
                : 'bg-black hover:bg-zinc-800 text-white border-black shadow-md'
            }`}
          >
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className={`w-6 h-6 rounded-full object-cover ring-1 ${
                isDark ? 'ring-white/30' : 'ring-white/50'
              }`}
            />
            <span className="max-w-[120px] truncate hidden sm:inline-block font-semibold">
              {currentUser.name}
            </span>
            <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
              isDark
                ? 'text-zinc-400 group-hover:text-white bg-white/10'
                : 'text-zinc-300 group-hover:text-white bg-zinc-800'
            }`}>
              Profile
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
