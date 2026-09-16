import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Filter,
  BookOpen,
  Clock,
  Star,
  CheckCircle2,
  Play,
  Award,
  Sparkles,
  PlusCircle,
  ChevronDown,
  ArrowUpRight,
  RotateCcw,
  Users,
  Compass,
  Zap,
  Layers
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { dataService } from '../../services/dataService';
import { Course, CourseEnrollment } from '../../types';

interface CourseCatalogProps {
  onSelectCourse: (course: Course) => void;
  onLaunchQuiz: (course: Course) => void;
  onOpenCreateCourse: () => void;
}

// Category-specific color accents
interface CategoryVisual {
  accent: string;
  badge: string;
  dot: string;
  glow: string;
  borderHover: string;
  progressBar: string;
}

const getCategoryVisual = (category: string): CategoryVisual => {
  if (category.includes('AI') || category.includes('Machine Learning')) {
    return {
      accent: '#38bdf8', // Sky/Cyan
      badge: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
      dot: 'bg-sky-400 shadow-[0_0_8px_#38bdf8]',
      glow: 'rgba(56, 189, 248, 0.18)',
      borderHover: 'group-hover:border-sky-500/40',
      progressBar: 'bg-sky-400'
    };
  }
  if (category.includes('Cloud') || category.includes('DevOps') || category.includes('Infrastructure')) {
    return {
      accent: '#a855f7', // Purple/Violet
      badge: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
      dot: 'bg-purple-400 shadow-[0_0_8px_#a855f7]',
      glow: 'rgba(168, 85, 247, 0.18)',
      borderHover: 'group-hover:border-purple-500/40',
      progressBar: 'bg-purple-400'
    };
  }
  if (category.includes('Leadership') || category.includes('Culture') || category.includes('Agile')) {
    return {
      accent: '#f59e0b', // Amber/Orange
      badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      dot: 'bg-amber-400 shadow-[0_0_8px_#f59e0b]',
      glow: 'rgba(245, 158, 11, 0.18)',
      borderHover: 'group-hover:border-amber-500/40',
      progressBar: 'bg-amber-400'
    };
  }
  if (category.includes('Cybersecurity') || category.includes('Governance') || category.includes('Security')) {
    return {
      accent: '#10b981', // Emerald/Teal
      badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
      dot: 'bg-emerald-400 shadow-[0_0_8px_#10b981]',
      glow: 'rgba(16, 185, 129, 0.18)',
      borderHover: 'group-hover:border-emerald-500/40',
      progressBar: 'bg-emerald-400'
    };
  }
  if (category.includes('Full-Stack') || category.includes('Development')) {
    return {
      accent: '#f43f5e', // Rose/Pink
      badge: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
      dot: 'bg-rose-400 shadow-[0_0_8px_#f43f5e]',
      glow: 'rgba(244, 63, 94, 0.18)',
      borderHover: 'group-hover:border-rose-500/40',
      progressBar: 'bg-rose-400'
    };
  }
  if (category.includes('Data')) {
    return {
      accent: '#6366f1', // Indigo
      badge: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
      dot: 'bg-indigo-400 shadow-[0_0_8px_#6366f1]',
      glow: 'rgba(99, 102, 241, 0.18)',
      borderHover: 'group-hover:border-indigo-500/40',
      progressBar: 'bg-indigo-400'
    };
  }
  return {
    accent: '#c2f866', // Lime Default
    badge: 'bg-[#c2f866]/15 text-[#c2f866] border-[#c2f866]/30',
    dot: 'bg-[#c2f866] shadow-[0_0_8px_#c2f866]',
    glow: 'rgba(194, 248, 102, 0.18)',
    borderHover: 'group-hover:border-[#c2f866]/40',
    progressBar: 'bg-[#c2f866]'
  };
};

const getDifficultyVisual = (difficulty: string) => {
  switch (difficulty?.toLowerCase()) {
    case 'beginner':
      return {
        badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
        dot: 'bg-emerald-400'
      };
    case 'intermediate':
      return {
        badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
        dot: 'bg-amber-400'
      };
    case 'advanced':
      return {
        badge: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
        dot: 'bg-purple-400'
      };
    default:
      return {
        badge: 'bg-white/10 text-zinc-300 border-white/20',
        dot: 'bg-zinc-400'
      };
  }
};

export const CourseCatalog: React.FC<CourseCatalogProps> = ({
  onSelectCourse,
  onLaunchQuiz,
  onOpenCreateCourse
}) => {
  const { isDark } = useTheme();
  const { currentUser, currentRole, dataVersion, refreshAppData } = useAuth();
  const [courses, setCourses] = React.useState<Course[]>([]);
  const [enrollments, setEnrollments] = React.useState<CourseEnrollment[]>([]);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = React.useState<string>('All');
  const [statusFilter, setStatusFilter] = React.useState<'All' | 'Enrolled' | 'Completed'>('All');
  const [enrollingId, setEnrollingId] = React.useState<string | null>(null);

  React.useEffect(() => {
    setCourses(dataService.getCourses());
    setEnrollments(dataService.getUserEnrollments(currentUser.id));
  }, [currentUser.id, dataVersion]);

  const categories = [
    'All',
    'Leadership',
    'Cloud & DevOps',
    'AI & Machine Learning',
    'Cybersecurity & Governance',
    'Full-Stack Development',
    'Data Engineering'
  ];

  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  // Filter courses
  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructorName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      course.category === selectedCategory ||
      (selectedCategory === 'Leadership' && course.category.includes('Leadership'));

    const matchesDifficulty =
      selectedDifficulty === 'All' || course.difficulty === selectedDifficulty;

    const enr = enrollments.find((e) => e.courseId === course.id);
    let matchesStatus = true;
    if (statusFilter === 'Enrolled') {
      matchesStatus = Boolean(enr && enr.status === 'in_progress');
    } else if (statusFilter === 'Completed') {
      matchesStatus = Boolean(enr && enr.status === 'completed');
    }

    return matchesSearch && matchesCategory && matchesDifficulty && matchesStatus;
  });

  // Calculate live stats
  const totalEnrolledLearners = React.useMemo(() => {
    return courses.reduce((acc, c) => acc + (c.enrolledCount || 0), 0);
  }, [courses]);

  // In-progress courses for "Continue Learning" section
  const inProgressCourses = React.useMemo(() => {
    return enrollments
      .filter((e) => e.status === 'in_progress')
      .map((e) => {
        const c = courses.find((course) => course.id === e.courseId);
        return c ? { course: c, enrollment: e } : null;
      })
      .filter(Boolean) as { course: Course; enrollment: CourseEnrollment }[];
  }, [enrollments, courses]);

  const handleEnroll = async (courseId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setEnrollingId(courseId);
    try {
      await dataService.enrollCourse(currentUser.id, courseId);
      refreshAppData();
    } finally {
      setEnrollingId(null);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedDifficulty('All');
    setStatusFilter('All');
  };

  return (
    <div className="space-y-9 animate-in fade-in max-w-6xl mx-auto pb-16">
      {/* 1. Page Header with Expanded Spacing & Balanced Right Action Area */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-2">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${
              isDark
                ? 'bg-[#c2f866]/10 text-[#c2f866] border border-[#c2f866]/30 shadow-[0_0_12px_rgba(194,248,102,0.15)]'
                : 'bg-orange-50 text-orange-700 border border-orange-200'
            }`}>
              <Sparkles className="w-3 h-3" />
              Verified Enterprise Curricula
            </span>
          </div>
          <h1 className={`font-display text-2xl sm:text-4xl font-extrabold tracking-tight ${
            isDark ? 'text-white' : 'text-zinc-950'
          }`}>
            Enterprise Course Catalog
          </h1>
          <p className={`text-xs sm:text-sm mt-2.5 sm:mt-3.5 max-w-2xl leading-relaxed ${
            isDark ? 'text-zinc-300' : 'text-zinc-600'
          }`}>
            Industry-aligned technical curricula, practical hands-on modules, and verified certification assessments to advance organizational capabilities.
          </p>
        </div>

        {/* Right Action & Stats Area */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0 self-start lg:self-end">
          {/* Quick Metrics Bar */}
          <div className={`hidden sm:flex items-center gap-3 px-4 py-2 rounded-2xl text-xs backdrop-blur-md border ${
            isDark
              ? 'bg-[#13151f]/80 border-white/10 shadow-sm'
              : 'bg-white border-zinc-200/90 shadow-sm'
          }`}>
            <div className={`flex items-center gap-1.5 ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
              <BookOpen className={`w-3.5 h-3.5 ${isDark ? 'text-[#c2f866]' : 'text-orange-600'}`} />
              <span>
                <strong className={`font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>{courses.length}</strong> Courses
              </span>
            </div>
            <span className={`w-1 h-1 rounded-full ${isDark ? 'bg-zinc-600' : 'bg-zinc-300'}`} />
            <div className={`flex items-center gap-1.5 ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
              <Users className="w-3.5 h-3.5 text-sky-500" />
              <span>
                <strong className={`font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>{totalEnrolledLearners || 142}</strong> Learners
              </span>
            </div>
            <span className={`w-1 h-1 rounded-full ${isDark ? 'bg-zinc-600' : 'bg-zinc-300'}`} />
            <div className={`flex items-center gap-1.5 ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
              <Award className="w-3.5 h-3.5 text-amber-500" />
              <span>
                <strong className={`font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>98.4%</strong> Completion
              </span>
            </div>
          </div>

          {(currentRole === 'trainer' || currentRole === 'admin') && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              id="catalog-create-course-btn"
              onClick={onOpenCreateCourse}
              className={`px-5 py-2.5 font-extrabold rounded-2xl text-xs transition flex items-center gap-2 shadow-lg cursor-pointer group ${
                isDark
                  ? 'bg-[#c2f866] hover:bg-[#b0f34c] text-black shadow-lime-500/20'
                  : 'bg-black hover:bg-orange-600 text-white shadow-black/15'
              }`}
            >
              <PlusCircle className="w-4 h-4 transition-transform group-hover:rotate-90 duration-300" />
              <span>Add New Course</span>
            </motion.button>
          )}
        </div>
      </div>

      {/* 2. Search & Filter Bar */}
      <div className={`rounded-[26px] border p-5 shadow-2xl backdrop-blur-xl space-y-4.5 ${
        isDark ? 'bg-[#10121a]/95 border-white/10' : 'bg-white/95 border-zinc-200/80 shadow-md'
      }`}>
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          {/* Search Input with Focus Glow */}
          <div className="relative flex-1 group">
            <Search className={`w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
              isDark ? 'text-zinc-400 group-focus-within:text-[#c2f866]' : 'text-zinc-400 group-focus-within:text-orange-600'
            }`} />
            <input
              id="course-catalog-search-input"
              type="text"
              placeholder="Search courses, instructors, or technical keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full h-11 pl-11 pr-10 text-xs border rounded-2xl transition-all duration-200 focus:outline-none focus:ring-2 ${
                isDark
                  ? 'bg-[#161822] border-white/10 text-white placeholder-zinc-500 focus:border-[#c2f866]/70 focus:ring-[#c2f866]/20'
                  : 'bg-zinc-50 border-zinc-200 text-zinc-900 placeholder-zinc-400 focus:border-orange-500 focus:ring-orange-500/20'
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className={`absolute right-3.5 top-1/2 -translate-y-1/2 text-xs p-1 ${
                  isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-400 hover:text-zinc-900'
                }`}
                title="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          {/* Difficulty Dropdown with Consistent Height & Visible Chevron Hover State */}
          <div className="relative group shrink-0">
            <div className={`flex items-center h-11 px-3.5 border rounded-2xl transition-colors ${
              isDark
                ? 'bg-[#161822] border-white/10 group-hover:border-white/20'
                : 'bg-zinc-50 border-zinc-200 group-hover:border-zinc-300'
            }`}>
              <span className={`text-xs font-semibold mr-2 whitespace-nowrap ${
                isDark ? 'text-zinc-400' : 'text-zinc-500'
              }`}>
                Level:
              </span>
              <select
                id="course-difficulty-select"
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className={`h-full bg-transparent text-xs font-bold focus:outline-none cursor-pointer pr-6 appearance-none ${
                  isDark ? 'text-white' : 'text-zinc-900'
                }`}
              >
                {difficulties.map((d) => (
                  <option key={d} value={d} className={isDark ? 'bg-[#161822] text-white' : 'bg-white text-zinc-900'}>
                    {d}
                  </option>
                ))}
              </select>
              <ChevronDown className={`w-3.5 h-3.5 absolute right-3 pointer-events-none transition-colors duration-200 ${
                isDark ? 'text-zinc-400 group-hover:text-[#c2f866]' : 'text-zinc-400 group-hover:text-orange-600'
              }`} />
            </div>
          </div>

          {/* Segmented Control for Status Filter with Animated Sliding Indicator */}
          <div className={`flex items-center p-1 border rounded-2xl relative h-11 shrink-0 ${
            isDark ? 'bg-[#161822] border-white/10' : 'bg-zinc-100/90 border-zinc-200'
          }`}>
            {(['All', 'Enrolled', 'Completed'] as const).map((status) => {
              const isSelected = statusFilter === status;
              return (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`relative px-4 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer z-10 ${
                    isSelected
                      ? (isDark ? 'text-black' : 'text-white')
                      : (isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-600 hover:text-black')
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="catalog-status-active-pill"
                      className={`absolute inset-0 rounded-xl -z-10 ${
                        isDark
                          ? 'bg-[#c2f866] shadow-[0_2px_12px_rgba(194,248,102,0.35)]'
                          : 'bg-black shadow-[0_2px_12px_rgba(0,0,0,0.25)]'
                      }`}
                      transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                    />
                  )}
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Pills Row with Horizontal Gradient Scroll Hint */}
        <div className="relative pt-1">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin scroll-smooth pr-10">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              const style = getCategoryVisual(cat);
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                    isSelected
                      ? (isDark
                          ? 'bg-[#c2f866] text-black font-extrabold shadow-[0_4px_16px_rgba(194,248,102,0.25)] border border-[#c2f866]'
                          : 'bg-black text-white font-extrabold shadow-sm border border-black')
                      : (isDark
                          ? 'bg-white/[0.04] text-zinc-300 hover:text-white hover:bg-white/[0.08] border border-white/10'
                          : 'bg-white text-zinc-700 hover:text-black hover:bg-zinc-100 border border-zinc-200/80 shadow-xs')
                  }`}
                >
                  {cat !== 'All' && (
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: isSelected ? (isDark ? '#000000' : '#ffffff') : style.accent }}
                    />
                  )}
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Right-edge Scroll Fade Hint */}
          <div className={`pointer-events-none absolute right-0 top-1 bottom-1 w-12 bg-gradient-to-l to-transparent z-10 ${
            isDark ? 'from-[#10121a]' : 'from-white'
          }`} />
        </div>
      </div>

      {/* 3. "Continue Learning" Row Prioritizing In-Progress Courses */}
      {inProgressCourses.length > 0 && statusFilter !== 'Completed' && (
        <div className="space-y-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full animate-pulse ${
                isDark ? 'bg-[#c2f866] shadow-[0_0_8px_#c2f866]' : 'bg-emerald-500 shadow-[0_0_8px_#10b981]'
              }`} />
              <h2 className={`font-display text-sm font-extrabold tracking-wide uppercase ${
                isDark ? 'text-white' : 'text-zinc-900'
              }`}>
                Continue Learning
              </h2>
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                isDark ? 'text-zinc-400 bg-white/5 border-white/5' : 'text-zinc-600 bg-zinc-100 border-zinc-200'
              }`}>
                {inProgressCourses.length} in progress
              </span>
            </div>
            <span className={`text-xs hidden sm:inline-block ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
              Resume your current progress
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {inProgressCourses.slice(0, 2).map(({ course, enrollment }) => {
              const catVisual = getCategoryVisual(course.category);
              const progress = enrollment.progressPercent;
              return (
                <motion.div
                  key={`continue-${course.id}`}
                  whileHover={{ y: -3, scale: 1.01 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  onClick={() => onSelectCourse(course)}
                  className={`p-4.5 rounded-[22px] border shadow-xl flex items-center justify-between gap-4 cursor-pointer group transition-all ${
                    isDark
                      ? 'bg-gradient-to-r from-[#12141e] to-[#181b28] border-white/10 hover:border-white/20'
                      : 'bg-white border-zinc-200/90 hover:border-zinc-300 shadow-sm hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={course.thumbnailUrl}
                      alt={course.title}
                      className={`w-14 h-14 rounded-xl object-cover ring-1 shrink-0 group-hover:scale-105 transition-transform ${
                        isDark ? 'ring-white/10' : 'ring-black/5'
                      }`}
                    />
                    <div className="min-w-0">
                      <span
                        className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${catVisual.badge}`}
                      >
                        {course.category}
                      </span>
                      <h4 className={`font-display text-sm font-bold truncate mt-1 transition-colors ${
                        isDark ? 'text-white group-hover:text-[#c2f866]' : 'text-zinc-900 group-hover:text-orange-600'
                      }`}>
                        {course.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1.5">
                        <div className={`w-24 h-1.5 rounded-full overflow-hidden ${
                          isDark ? 'bg-white/10' : 'bg-zinc-200'
                        }`}>
                          <div
                            className={`h-full rounded-full ${catVisual.progressBar}`}
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <span className={`text-[11px] font-mono ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
                          {progress}%
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectCourse(course);
                    }}
                    className={`p-2.5 rounded-xl hover:scale-105 transition-transform shadow-md shrink-0 cursor-pointer ${
                      isDark
                        ? 'bg-[#c2f866] text-black shadow-lime-500/20'
                        : 'bg-black text-white shadow-black/15 hover:bg-orange-600'
                    }`}
                    title="Resume Course"
                  >
                    <Play className="w-4 h-4 fill-current" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. Active Filters Indicator & Results Count */}
      <div className={`flex items-center justify-between text-xs px-1 ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
        <div className="flex items-center gap-2">
          <span>
            Showing <strong className={`font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>{filteredCourses.length}</strong> of{' '}
            {courses.length} courses
          </span>
          {(selectedCategory !== 'All' || selectedDifficulty !== 'All' || searchQuery !== '' || statusFilter !== 'All') && (
            <button
              onClick={handleResetFilters}
              className={`flex items-center gap-1 hover:underline ml-2 cursor-pointer font-semibold ${
                isDark ? 'text-[#c2f866]' : 'text-orange-600'
              }`}
            >
              <RotateCcw className="w-3 h-3" />
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* 5. Course Cards Grid with Standardized Padding & Heights */}
      {filteredCourses.length === 0 ? (
        <div className={`p-12 text-center rounded-[28px] border shadow-xl space-y-4 ${
          isDark ? 'bg-[#12141c] border-white/10' : 'bg-white border-zinc-200 shadow-sm'
        }`}>
          <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center mx-auto ${
            isDark ? 'bg-white/5 border-white/10 text-zinc-400' : 'bg-zinc-100 border-zinc-200 text-zinc-500'
          }`}>
            <Compass className="w-7 h-7" />
          </div>
          <h3 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>No matching courses found</h3>
          <p className={`text-xs max-w-md mx-auto ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
            Try adjusting your search terms, changing selected category or level, or resetting all filters.
          </p>
          <button
            onClick={handleResetFilters}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer inline-flex items-center gap-2 ${
              isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-900 border border-zinc-200'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7 sm:gap-8">
          {filteredCourses.map((course, index) => {
            const enr = enrollments.find((e) => e.courseId === course.id);
            const isCompleted = enr?.status === 'completed';
            const isEnrolled = Boolean(enr);
            const progress = enr ? enr.progressPercent : 0;
            const catVisual = getCategoryVisual(course.category);
            const diffVisual = getDifficultyVisual(course.difficulty);

            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.3) }}
                whileHover={{ y: -5, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectCourse(course)}
                className={`rounded-[28px] border ${catVisual.borderHover} overflow-hidden transition-all duration-300 flex flex-col justify-between cursor-pointer group h-full ${
                  isDark
                    ? 'bg-[#12141c] border-white/10 shadow-xl hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.8)]'
                    : 'bg-white border-zinc-200/90 shadow-sm hover:shadow-xl'
                }`}
                style={{
                  boxShadow: isDark
                    ? `0 10px 30px -10px rgba(0,0,0,0.5)`
                    : `0 4px 20px -4px rgba(0,0,0,0.06)`
                }}
              >
                <div>
                  {/* Thumbnail Banner with Multi-stop Gradient Overlay for Legibility */}
                  <div className="relative h-48 w-full bg-[#181a24] overflow-hidden">
                    <img
                      src={course.thumbnailUrl}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85"
                    />

                    {/* Gradient overlay so text/badges always stay 100% legible */}
                    <div className={`absolute inset-0 ${
                      isDark
                        ? 'bg-gradient-to-t from-[#12141c] via-[#12141c]/40 to-black/30'
                        : 'bg-gradient-to-t from-black/70 via-black/20 to-black/20'
                    }`} />

                    {/* Category Badge with Category Accent */}
                    <div className="absolute top-4 left-4">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-mono font-extrabold uppercase tracking-wider backdrop-blur-md shadow-md border ${catVisual.badge}`}
                      >
                        {course.category}
                      </span>
                    </div>

                    {/* Duration & Rating Metadata Row */}
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs">
                      <span className="flex items-center gap-1.5 font-semibold text-zinc-200 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                        <Clock className="w-3.5 h-3.5 text-zinc-400" />
                        {course.durationHours} hrs
                      </span>
                      <span className="flex items-center gap-1.5 font-bold text-amber-300 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {course.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>

                  {/* Standardized Card Content with Generous Padding */}
                  <div className="p-6 space-y-4">
                    {/* Level Badge + Right-Aligned Module Count */}
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-3 py-1 rounded-full border ${diffVisual.badge}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${diffVisual.dot}`} />
                        {course.difficulty}
                      </span>

                      <span className={`text-xs font-mono flex items-center gap-1.5 ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                        <BookOpen className={`w-3.5 h-3.5 ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`} />
                        {course.modules.length} {course.modules.length === 1 ? 'Module' : 'Modules'}
                      </span>
                    </div>

                    {/* Title with Fixed Height / Vertical Rhythm */}
                    <h3 className={`font-display text-base font-bold leading-snug transition-colors min-h-[44px] flex items-center ${
                      isDark
                        ? 'text-white group-hover:text-[#c2f866]'
                        : 'text-zinc-950 group-hover:text-orange-600'
                    }`}>
                      {course.title}
                    </h3>

                    {/* Description: WCAG AA Compliant High Contrast */}
                    <p className={`text-xs line-clamp-2 leading-relaxed h-10 ${
                      isDark ? 'text-zinc-300' : 'text-zinc-600'
                    }`}>
                      {course.description}
                    </p>

                    {/* Trainer & Learners Row */}
                    <div className={`pt-3 text-xs flex items-center justify-between border-t ${
                      isDark ? 'text-zinc-400 border-white/[0.08]' : 'text-zinc-500 border-zinc-100'
                    }`}>
                      <span>
                        Trainer: <strong className={`font-semibold ${isDark ? 'text-zinc-200' : 'text-zinc-800'}`}>{course.instructorName}</strong>
                      </span>
                      <span className={`font-medium font-mono ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                        {course.enrolledCount} learners
                      </span>
                    </div>

                    {/* Progress Bar (if enrolled) */}
                    {isEnrolled && (
                      <div className="pt-2 space-y-1.5">
                        <div className="flex items-center justify-between text-[11px] font-semibold">
                          <span className={isDark ? 'text-zinc-400' : 'text-zinc-500'}>Curriculum Progress</span>
                          <span
                            className={
                              isCompleted
                                ? (isDark ? 'text-[#c2f866] font-bold' : 'text-emerald-600 font-bold')
                                : 'text-sky-500 font-bold'
                            }
                          >
                            {progress}% {isCompleted ? '• Completed' : ''}
                          </span>
                        </div>
                        <div className={`w-full h-2 rounded-full overflow-hidden ${
                          isDark ? 'bg-[#1e202c]' : 'bg-zinc-100'
                        }`}>
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.7, ease: 'easeOut' }}
                            className={`h-full rounded-full ${
                              isCompleted ? (isDark ? 'bg-[#c2f866]' : 'bg-emerald-500') : catVisual.progressBar
                            }`}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className={`p-5 border-t flex items-center justify-between gap-3 ${
                  isDark ? 'bg-[#161824]/90 border-white/[0.08]' : 'bg-zinc-50/80 border-zinc-100'
                }`}>
                  {isCompleted ? (
                    <>
                      <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                        isDark ? 'text-[#c2f866]' : 'text-emerald-600'
                      }`}>
                        <CheckCircle2 className={`w-4 h-4 ${isDark ? 'text-[#c2f866]' : 'text-emerald-600'}`} />
                        Completed
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onLaunchQuiz(course);
                        }}
                        className={`px-4.5 py-2 font-extrabold rounded-xl text-xs transition flex items-center gap-1.5 shadow-sm cursor-pointer ${
                          isDark
                            ? 'bg-[#c2f866] hover:bg-[#b0f34c] text-black hover:shadow-[0_0_15px_rgba(194,248,102,0.3)]'
                            : 'bg-black hover:bg-orange-600 text-white shadow-black/10'
                        }`}
                      >
                        <Award className="w-3.5 h-3.5" />
                        <span>Certificate</span>
                      </motion.button>
                    </>
                  ) : isEnrolled ? (
                    <>
                      <span className={`text-xs font-semibold flex items-center gap-1.5 ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                        In Progress
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectCourse(course);
                        }}
                        className={`px-4.5 py-2 font-extrabold rounded-xl text-xs transition flex items-center gap-1.5 shadow-sm cursor-pointer ${
                          isDark
                            ? 'bg-[#c2f866] hover:bg-[#b0f34c] text-black hover:shadow-[0_0_15px_rgba(194,248,102,0.3)]'
                            : 'bg-black hover:bg-orange-600 text-white shadow-black/10'
                        }`}
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Resume</span>
                      </motion.button>
                    </>
                  ) : (
                    <>
                      <span className={`text-xs font-semibold ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                        Enterprise Access
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={(e) => handleEnroll(course.id, e)}
                        disabled={enrollingId === course.id}
                        className={`px-4.5 py-2 font-extrabold rounded-xl text-xs transition flex items-center gap-1.5 shadow-sm cursor-pointer border ${
                          isDark
                            ? 'bg-white/10 hover:bg-[#c2f866] hover:text-black text-white border-white/10 hover:border-transparent'
                            : 'bg-zinc-100 hover:bg-black hover:text-white text-zinc-900 border-zinc-200/80 hover:border-black'
                        }`}
                      >
                        {enrollingId === course.id ? (
                          'Enrolling...'
                        ) : (
                          <>
                            <span>Enroll</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </motion.button>
                    </>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};
