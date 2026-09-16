import React from 'react';
import { motion } from 'motion/react';
import {
  BookOpen,
  Award,
  TrendingUp,
  Target,
  Clock,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Play,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Star,
  Quote,
  Layers,
  Network,
  Compass,
  MessageSquareCode
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
  Legend
} from 'recharts';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { dataService } from '../../services/dataService';
import { Course, CourseEnrollment, UserSkillProficiency } from '../../types';
import { CyberneticOrb } from '../common/CyberneticOrb';
import { IridescentCylinder, IridescentSpiral } from '../common/IridescentShapes';
import { VideoLessonModal, VideoLessonItem } from '../courses/VideoLessonModal';

interface EmployeeDashboardProps {
  onSelectCourse: (course: Course) => void;
  onNavigateTab: (tab: string) => void;
  onLaunchQuiz: (course: Course) => void;
}

export const EmployeeDashboard: React.FC<EmployeeDashboardProps> = ({
  onSelectCourse,
  onNavigateTab,
  onLaunchQuiz
}) => {
  const { currentUser, dataVersion } = useAuth();
  const { isDark } = useTheme();

  const [courses, setCourses] = React.useState<Course[]>([]);
  const [enrollments, setEnrollments] = React.useState<CourseEnrollment[]>([]);
  const [skills, setSkills] = React.useState<UserSkillProficiency[]>([]);
  const [certificatesCount, setCertificatesCount] = React.useState(0);
  const [activeLessonIndex, setActiveLessonIndex] = React.useState(0);
  const [modalLesson, setModalLesson] = React.useState<VideoLessonItem | null>(null);

  React.useEffect(() => {
    setCourses(dataService.getCourses());
    setEnrollments(dataService.getUserEnrollments(currentUser.id));
    setSkills(dataService.getUserSkills(currentUser.id));
    setCertificatesCount(dataService.getUserCertificates(currentUser.id).length);
  }, [currentUser.id, dataVersion]);

  // Derived metrics
  const completedEnrollments = enrollments.filter((e) => e.status === 'completed');
  const inProgressEnrollments = enrollments.filter((e) => e.status === 'in_progress');
  const activeEnrollment = inProgressEnrollments[0];
  const activeCourse = activeEnrollment ? courses.find((c) => c.id === activeEnrollment.courseId) : courses[0];

  const avgProficiency = skills.length > 0
    ? Math.round(skills.reduce((acc, s) => acc + s.currentProficiency, 0) / skills.length)
    : 0;

  // Radar chart data: Current vs Target benchmark
  const radarData = skills.map((s) => ({
    subject: s.skillName.split(' ')[0] + ' ' + (s.skillName.split(' ')[1] || ''),
    Current: s.currentProficiency,
    Target: s.targetProficiency,
    fullMark: 100
  }));

  // Identify highest skill gaps
  const largestGaps = [...skills]
    .filter((s) => s.gap > 0)
    .sort((a, b) => b.gap - a.gap);

  // Video lessons data for Screenshot 3 carousel with real streaming video links
  const videoLessons: VideoLessonItem[] = [
    {
      id: 'vl-1',
      title: 'Innovative Leadership Strategies for Tomorrow’s Challenges',
      description: 'Discover the secrets of effective leadership and elevate your managerial prowess to new heights.',
      duration: '45 min',
      views: '150 views',
      thumbnail: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80',
      videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4',
      courseIndex: 4
    },
    {
      id: 'vl-2',
      title: 'Enterprise Multi-Region Cloud & Ingress Routing',
      description: 'Master mission-critical cloud networking, global load balancers, and multi-region failover topologies.',
      duration: '50 min',
      views: '210 views',
      thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80',
      videoUrl: 'https://media.w3.org/2010/05/video/movie_300.mp4',
      courseIndex: 0
    },
    {
      id: 'vl-3',
      title: 'Production Kubernetes & GitOps Continuous Delivery',
      description: 'Deploy resilient microservices with Helm, ArgoCD, automated pod autoscaling, and Istio security.',
      duration: '35 min',
      views: '235 views',
      thumbnail: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=600&auto=format&fit=crop&q=80',
      videoUrl: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
      courseIndex: 1
    }
  ];

  // Testimonials matching Screenshot 3
  const testimonials = [
    {
      quote: "Absolutely impressed with the top-notch service provided by the LEARNME team! They guided me through every step of the course, and their expertise made the learning experience smooth and enjoyable. Highly recommend!",
      author: "Alex Johnson",
      rating: 5
    },
    {
      quote: "I'm beyond satisfied with the expertise shared in these courses. LEARNME truly delivers excellence in their educational platform. I gained valuable management tools and now feel more confident leading my team effectively.",
      author: "David Martinez",
      rating: 5
    },
    {
      quote: "Enrolling in LEARNME courses was the best decision I made for my career growth. The content was comprehensive, and the instructors were knowledgeable and supportive. I gained valuable insights that I immediately applied.",
      author: "Elena Rostova",
      rating: 5
    }
  ];

  return (
    <div className="space-y-12 sm:space-y-16 animate-in fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      {/* 
        ========================================================================
        SCREENSHOT 1: HERO SECTION ("Keep Learning On Track")
        ========================================================================
      */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`relative rounded-[36px] sm:rounded-[48px] p-7 sm:p-11 lg:p-14 overflow-hidden border transition-all duration-700 backdrop-blur-2xl ${
          isDark
            ? 'border-white/[0.08] hover:border-[#c2f866]/25 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85),0_0_80px_-20px_rgba(194,248,102,0.06)] bg-[#0c0f17]/90 text-white'
            : 'border-black/10 hover:border-orange-500/30 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] bg-white/95 text-zinc-950'
        }`}
      >
        {/* Subtle grid background accent with ambient refraction */}
        <div className="absolute inset-0 opacity-[0.035] pointer-events-none bg-[radial-gradient(#000000_1px,transparent_1px)] dark:bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:22px_22px]" />
        
        {/* Ambient radial glow highlights */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(194,248,102,0.12)_0%,rgba(56,189,248,0.07)_35%,transparent_70%)] pointer-events-none blur-3xl" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(ellipse_at_top_right,rgba(168,85,247,0.08),transparent_60%)] pointer-events-none blur-2xl" />

        {/* Top Header Row */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-start justify-between gap-8 lg:gap-12">
          {/* Main Hero Headline */}
          <div className="space-y-3 max-w-xl">
            <h1 className={`font-display text-4xl sm:text-6xl lg:text-7xl xl:text-[76px] font-extrabold tracking-[-0.04em] leading-[1.03] ${
              isDark ? 'text-white' : 'text-zinc-950'
            }`}>
              Keep Learning <br />
              <span className={`bg-clip-text text-transparent font-black tracking-[-0.035em] ${
                isDark
                  ? 'bg-gradient-to-r from-white via-[#f3ffdf] to-[#c2f866]'
                  : 'bg-gradient-to-r from-zinc-950 via-zinc-800 to-orange-600'
              }`}>
                On Track
              </span>
            </h1>
          </div>

          {/* Subtitle & CTA Button */}
          <div className="space-y-7 max-w-md lg:text-left flex flex-col sm:items-start">
            <p className={`text-sm sm:text-base lg:text-[17px] leading-[1.65] font-normal ${
              isDark ? 'text-zinc-300' : 'text-zinc-600'
            }`}>
              Elevate your management skills with our cutting-edge courses. Join our courses for comprehensive capacity building.
            </p>

            <button
              id="hero-start-now-btn"
              onClick={() => {
                if (activeCourse) {
                  onSelectCourse(activeCourse);
                } else {
                  onNavigateTab('courses');
                }
              }}
              className={`inline-flex items-center justify-center gap-3 font-black px-8 sm:px-9 py-4 rounded-full text-sm sm:text-base transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] cursor-pointer group ${
                isDark
                  ? 'bg-[#c2f866] hover:bg-[#b5f54f] text-black shadow-[0_10px_30px_rgba(194,248,102,0.3)] hover:shadow-[0_12px_40px_rgba(194,248,102,0.5)]'
                  : 'bg-black hover:bg-orange-600 text-white shadow-[0_10px_30px_rgba(0,0,0,0.2)] hover:shadow-[0_12px_40px_rgba(234,88,12,0.35)]'
              }`}
            >
              <span>{activeEnrollment ? 'Continue Now' : 'Start Now'}</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Center: Cybernetic Holographic Orb Visual */}
        <div className="relative z-10 my-6 sm:my-8 lg:my-10 flex items-center justify-center">
          <CyberneticOrb className="transform scale-100 sm:scale-105 transition-transform duration-700 hover:scale-110" />
        </div>

        {/* Bottom Bar: Stacked Interactive Floating Cards (Left) & Metrics (Right) */}
        <div className="relative z-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-6 border-t border-white/[0.06]">
          {/* Stack of 3 Cards with standardized dimensions, high WCAG AA contrast, and accent-matched border glows */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 w-full lg:w-auto">
            {/* Card 1: Coral / Peach Card ("Essentials of Leadership") */}
            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 350, damping: 24 }}
              onClick={() => {
                const leadCourse = courses.find((c) => c.category === 'Leadership') || courses[0];
                if (leadCourse) onSelectCourse(leadCourse);
              }}
              className="w-full sm:w-52 bg-gradient-to-br from-[#fca5a5] to-[#f87171] border border-red-300/40 hover:border-white/70 text-zinc-950 rounded-[24px] p-5 shadow-[0_16px_36px_-8px_rgba(248,113,113,0.35),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:shadow-[0_22px_45px_-8px_rgba(248,113,113,0.5),0_0_20px_rgba(248,113,113,0.3)] transition-all duration-300 cursor-pointer select-none flex flex-col justify-between"
            >
              <div>
                <div className="w-8 h-8 rounded-full bg-black/15 flex items-center justify-center mb-3.5 backdrop-blur-xs">
                  <Compass className="w-4 h-4 text-black stroke-[2.5]" />
                </div>
                <div className="font-extrabold text-[13px] text-black leading-snug mb-1.5">
                  Essentials of Leadership
                </div>
                <p className="text-[11px] text-zinc-950 font-medium line-clamp-2 mb-4 leading-relaxed">
                  Learn the fundamentals of effective leadership and develop your managerial skills.
                </p>
              </div>
              <div>
                <div className="inline-block bg-black hover:bg-zinc-900 text-white text-[10px] font-bold tracking-wide uppercase px-3.5 py-1.5 rounded-full shadow-xs transition-colors">
                  Explore
                </div>
              </div>
            </motion.div>

            {/* Card 2: Bright Mint/Turquoise Card ("Management Mastery") */}
            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 350, damping: 24 }}
              onClick={() => {
                const mgmtCourse = courses.find((c) => c.title.toLowerCase().includes('management')) || courses[1] || courses[0];
                if (mgmtCourse) onSelectCourse(mgmtCourse);
              }}
              className="w-full sm:w-52 bg-gradient-to-br from-[#5eead4] to-[#2dd4bf] border border-teal-200/40 hover:border-white/70 text-zinc-950 rounded-[24px] p-5 shadow-[0_16px_36px_-8px_rgba(45,212,191,0.35),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:shadow-[0_22px_45px_-8px_rgba(45,212,191,0.5),0_0_20px_rgba(45,212,191,0.3)] transition-all duration-300 cursor-pointer select-none flex flex-col justify-between"
            >
              <div>
                <div className="w-8 h-8 rounded-full bg-black/15 flex items-center justify-center mb-3.5 backdrop-blur-xs">
                  <Network className="w-4 h-4 text-black stroke-[2.5]" />
                </div>
                <div className="font-extrabold text-[13px] text-black leading-snug mb-1.5">
                  Management Mastery
                </div>
                <p className="text-[11px] text-zinc-950 font-medium line-clamp-2 mb-4 leading-relaxed">
                  Learn the fundamentals of effective leadership and develop your managerial skills.
                </p>
              </div>
              <div>
                <div className="inline-block bg-black hover:bg-zinc-900 text-white text-[10px] font-bold tracking-wide uppercase px-3.5 py-1.5 rounded-full shadow-xs transition-colors">
                  Explore
                </div>
              </div>
            </motion.div>

            {/* Card 3: Sleek Silver Card ("Strategic Planning") with circular badge */}
            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 350, damping: 24 }}
              onClick={() => onNavigateTab('courses')}
              className="w-full sm:w-52 bg-gradient-to-br from-white to-[#cbd5e1] border border-white/60 hover:border-white text-zinc-950 rounded-[24px] p-5 shadow-[0_16px_36px_-8px_rgba(255,255,255,0.25),inset_0_1px_1px_rgba(255,255,255,0.8)] hover:shadow-[0_22px_45px_-8px_rgba(255,255,255,0.4),0_0_20px_rgba(255,255,255,0.25)] transition-all duration-300 cursor-pointer select-none flex flex-col justify-between"
            >
              <div>
                <div className="w-8 h-8 rounded-full bg-black/15 flex items-center justify-center mb-3.5 backdrop-blur-xs">
                  <Layers className="w-4 h-4 text-black stroke-[2.5]" />
                </div>
                <div className="font-extrabold text-[13px] text-black leading-snug mb-1.5">
                  Strategic Planning
                </div>
                <p className="text-[11px] text-zinc-950 font-medium line-clamp-2 mb-4 leading-relaxed">
                  Master adaptive frameworks and organizational roadmaps.
                </p>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-[10px] shadow-xs">
                  ↓
                </div>
                <span className="text-[10px] font-extrabold text-black uppercase tracking-wider">
                  Explore more
                </span>
              </div>
            </motion.div>
          </div>

          {/* Metric Block: "1.2K" + Avatars matching Screenshot 1 */}
          <div className="flex flex-col sm:items-end space-y-2.5">
            <div className="flex items-center gap-4">
              <span className={`font-display text-4xl sm:text-5xl font-black tracking-tight ${
                isDark ? 'text-white' : 'text-zinc-950'
              }`}>
                1.2K
              </span>
              <div className="flex -space-x-2.5 overflow-hidden">
                <img
                  className={`inline-block h-9 w-9 rounded-full ring-2 object-cover ${
                    isDark ? 'ring-[#0c0f17]' : 'ring-white'
                  }`}
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                  alt="Learner 1"
                />
                <img
                  className={`inline-block h-9 w-9 rounded-full ring-2 object-cover ${
                    isDark ? 'ring-[#0c0f17]' : 'ring-white'
                  }`}
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                  alt="Learner 2"
                />
                <img
                  className={`inline-block h-9 w-9 rounded-full ring-2 object-cover ${
                    isDark ? 'ring-[#0c0f17]' : 'ring-white'
                  }`}
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
                  alt="Learner 3"
                />
              </div>
            </div>
            <div className={`flex items-center gap-2 text-xs ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
              <span className={`w-2 h-2 rounded-full animate-pulse ${
                isDark ? 'bg-[#c2f866] shadow-[0_0_8px_#c2f866]' : 'bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)]'
              }`} />
              <span>Total number of users completed the training</span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 
        ========================================================================
        SCREENSHOT 2 (TOP): ADVANCED LEADERSHIP STRATEGIES (3 DARK CARDS)
        ========================================================================
      */}
      <motion.section 
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight ${
              isDark ? 'text-white' : 'text-zinc-950'
            }`}>
              Advanced Leadership Strategies
            </h2>
          </div>
          <p className={`text-xs sm:text-sm max-w-md leading-relaxed font-normal ${
            isDark ? 'text-zinc-300' : 'text-zinc-600'
          }`}>
            Explore case studies and real-world examples that illustrate the application of advanced leadership strategies in various industries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Adaptive Leadership Framework (with subtle Cyan accent) */}
          <motion.div
            whileHover={{ y: -6, scale: 1.015 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            onClick={() => onNavigateTab('courses')}
            className="frosted-glass-card hover:border-cyan-400/40 hover:shadow-[0_16px_36px_-8px_rgba(56,189,248,0.2)] rounded-[28px] p-6 relative flex flex-col justify-between h-60 group cursor-pointer transition-all duration-300"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                  isDark ? 'bg-cyan-500/15 border border-cyan-500/30 text-cyan-300' : 'bg-cyan-50 border border-cyan-200 text-cyan-600'
                }`}>
                  <Compass className="w-5 h-5 stroke-[2.2]" />
                </div>
                <button
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-md cursor-pointer ${
                    isDark
                      ? 'bg-white/10 group-hover:bg-[#c2f866] text-white group-hover:text-black'
                      : 'bg-black/5 group-hover:bg-black text-zinc-700 group-hover:text-white'
                  }`}
                  aria-label="Open Adaptive Leadership"
                >
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                </button>
              </div>
              <h3 className={`font-display font-bold text-lg leading-snug pt-1 ${
                isDark ? 'text-white group-hover:text-cyan-300' : 'text-zinc-950 group-hover:text-cyan-600'
              } transition-colors`}>
                Adaptive Leadership Framework
              </h3>
              <p className={`text-xs leading-relaxed font-normal ${
                isDark ? 'text-zinc-300' : 'text-zinc-600'
              }`}>
                Learn to navigate and lead through complex and rapidly changing environments.
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2 text-[11px] font-mono text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>MODULE 01 • STRATEGIC</span>
            </div>
          </motion.div>

          {/* Card 2: Transformational Leadership Techniques with Emerald/Lime Accent */}
          <motion.div
            whileHover={{ y: -6, scale: 1.015 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            onClick={() => onNavigateTab('courses')}
            className={`rounded-[28px] p-6 relative flex flex-col justify-between h-60 transition-all duration-300 group cursor-pointer shadow-lg ${
              isDark
                ? 'bg-gradient-to-b from-emerald-950/40 to-[#0f131a]/80 backdrop-blur-xl border border-emerald-500/30 hover:border-[#c2f866]/60 hover:shadow-[0_16px_36px_-8px_rgba(194,248,102,0.22)]'
                : 'bg-gradient-to-b from-emerald-50/70 to-white/95 border border-emerald-200/80 hover:border-emerald-400 hover:shadow-[0_16px_36px_-8px_rgba(16,185,129,0.15)]'
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <div className={`w-10 h-10 rounded-2xl border flex items-center justify-center ${
                  isDark
                    ? 'bg-emerald-500/15 border-emerald-500/30 text-[#c2f866] shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-600'
                }`}>
                  <Network className="w-5 h-5 stroke-[2.2]" />
                </div>
                <button
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-md cursor-pointer ${
                    isDark
                      ? 'bg-white/10 group-hover:bg-[#c2f866] text-white group-hover:text-black'
                      : 'bg-black/5 group-hover:bg-black text-zinc-700 group-hover:text-white'
                  }`}
                  aria-label="Open Transformational Leadership"
                >
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                </button>
              </div>

              <h3 className={`font-display font-bold text-lg leading-snug pt-1 ${
                isDark ? 'text-white group-hover:text-[#c2f866]' : 'text-zinc-950 group-hover:text-emerald-700'
              } transition-colors`}>
                Transformational Leadership Techniques
              </h3>
              <p className={`text-xs leading-relaxed font-normal ${
                isDark ? 'text-zinc-300' : 'text-zinc-600'
              }`}>
                Discover powerful strategies to inspire and drive positive organizational change.
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2 text-[11px] font-mono text-zinc-400">
              <span className={`w-1.5 h-1.5 rounded-full ${isDark ? 'bg-[#c2f866]' : 'bg-emerald-500'}`} />
              <span>MODULE 02 • TRANSFORMATION</span>
            </div>
          </motion.div>

          {/* Card 3: Influential Communication Mastery (with subtle Violet accent) */}
          <motion.div
            whileHover={{ y: -6, scale: 1.015 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            onClick={() => onNavigateTab('courses')}
            className="frosted-glass-card hover:border-purple-400/40 hover:shadow-[0_16px_36px_-8px_rgba(168,85,247,0.2)] rounded-[28px] p-6 relative flex flex-col justify-between h-60 group cursor-pointer transition-all duration-300"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                  isDark ? 'bg-purple-500/15 border border-purple-500/30 text-purple-300' : 'bg-purple-50 border border-purple-200 text-purple-600'
                }`}>
                  <MessageSquareCode className="w-5 h-5 stroke-[2.2]" />
                </div>
                <button
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-md cursor-pointer ${
                    isDark
                      ? 'bg-white/10 group-hover:bg-[#c2f866] text-white group-hover:text-black'
                      : 'bg-black/5 group-hover:bg-black text-zinc-700 group-hover:text-white'
                  }`}
                  aria-label="Open Influential Communication"
                >
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                </button>
              </div>

              <h3 className={`font-display font-bold text-lg leading-snug pt-1 ${
                isDark ? 'text-white group-hover:text-purple-300' : 'text-zinc-950 group-hover:text-purple-700'
              } transition-colors`}>
                Influential Communication Mastery
              </h3>
              <p className={`text-xs leading-relaxed font-normal ${
                isDark ? 'text-zinc-300' : 'text-zinc-600'
              }`}>
                Develop advanced communication skills to effectively engage and influence stakeholders.
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2 text-[11px] font-mono text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              <span>MODULE 03 • COMMUNICATION</span>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* 
        ========================================================================
        SCREENSHOT 2 (BOTTOM): PRISTINE LIGHT PANEL ("Foundational Courses")
        ========================================================================
      */}
      <motion.section 
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="bg-[#fcfcfa] border border-zinc-200/90 rounded-[32px] sm:rounded-[44px] p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.4)] text-zinc-900"
      >
        <div className="mb-8">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-950 tracking-tight leading-snug max-w-2xl">
            Foundational Courses: <br />
            <span className="text-zinc-800">Transformational Leadership Techniques</span>
          </h2>
        </div>

        {/* Table Rows matching Screenshot 2 */}
        <div className="divide-y divide-zinc-200/90">
          {[
            {
              id: 'fc-1',
              title: 'Project Management Fundamentals',
              desc: 'Develop advanced communication skills to effectively engage and influence stakeholders.',
              tags: ['Planning', 'Execution', 'Teamwork'],
              date: 'Sep 15, 2024',
              category: 'Management'
            },
            {
              id: 'fc-2',
              title: 'Effective Communication Skills',
              desc: 'Develop advanced communication skills to effectively engage and influence stakeholders.',
              tags: ['Interpersonal', 'Presentation', 'Influence'],
              date: 'Sep 21, 2024',
              category: 'Leadership'
            },
            {
              id: 'fc-3',
              title: 'Strategic Leadership & Roadmaps',
              desc: 'Develop advanced communication skills to effectively engage and influence stakeholders.',
              tags: ['Strategy', 'Leadership', 'Vision'],
              date: 'Oct 9, 2024',
              category: 'Strategy'
            },
            {
              id: 'fc-4',
              title: 'Data–Driven Decision Making',
              desc: 'Develop advanced analytical skills to leverage business metrics for high-impact organizational decisions.',
              tags: ['Analysis', 'Problem Solving', 'Data'],
              date: 'Nov 12, 2024',
              category: 'Analytics'
            }
          ].map((item, idx) => {
            // Find corresponding course if available
            const matchingCourse = courses[idx] || courses[0];
            return (
              <div
                key={item.id}
                className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-zinc-100/70 px-4 rounded-2xl transition duration-200"
              >
                {/* Left: Icon & Titles */}
                <div className="flex items-start gap-4 max-w-xl">
                  <div className="w-11 h-11 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-800 shrink-0 mt-0.5 shadow-xs">
                    {idx === 0 ? (
                      <Layers className="w-5 h-5" />
                    ) : idx === 1 ? (
                      <MessageSquareCode className="w-5 h-5" />
                    ) : idx === 2 ? (
                      <Compass className="w-5 h-5" />
                    ) : (
                      <Network className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-zinc-950">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-600 mt-1 leading-relaxed font-medium">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Center & Right: Chips, Date & Explore Button */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 md:justify-end">
                  {/* Tags */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-zinc-100/95 border border-zinc-300/80 text-zinc-700 text-[11px] font-semibold rounded-full shadow-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Date */}
                  <span className="text-xs text-zinc-600 font-semibold whitespace-nowrap">
                    {item.date}
                  </span>

                  {/* Explore Pill Button */}
                  <button
                    onClick={() => {
                      if (matchingCourse) {
                        onSelectCourse(matchingCourse);
                      } else {
                        onNavigateTab('courses');
                      }
                    }}
                    className="bg-zinc-950 hover:bg-black text-white text-xs font-bold px-6 py-2.5 rounded-full transition-transform active:scale-95 shadow-sm"
                  >
                    Explore
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Large Button matching bottom of Screenshot 2 */}
        <div className="mt-8 pt-4">
          <button
            onClick={() => onNavigateTab('courses')}
            className={`w-full font-extrabold text-base py-4 px-8 rounded-full flex items-center justify-center gap-2 transition cursor-pointer shadow-lg ${
              isDark
                ? 'bg-gradient-to-r from-[#b5f464] to-[#7af09c] hover:opacity-95 text-black shadow-lime-500/20 hover:shadow-lime-500/35'
                : 'bg-black hover:bg-orange-600 text-white shadow-black/10 hover:shadow-orange-500/25'
            }`}
          >
            <span>Show All Courses</span>
            <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>
      </motion.section>

      {/* 
        ========================================================================
        SCREENSHOT 3 (TOP): "Watch the free lessons" Video Carousel
        ========================================================================
      */}
      <motion.section 
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="frosted-glass rounded-[32px] sm:rounded-[44px] p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden"
      >
        {/* Header with Title & Iridescent Cylinder Asset */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="space-y-2 max-w-lg">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Watch the free lessons
            </h2>
            <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
              Equip yourself with innovative leadership strategies to tackle tomorrow’s business landscape with confidence.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <IridescentCylinder className="hidden sm:block transform scale-90" />
            {/* Carousel navigation controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  setActiveLessonIndex((prev) => (prev > 0 ? prev - 1 : videoLessons.length - 1))
                }
                className={`w-10 h-10 rounded-full flex items-center justify-center transition cursor-pointer ${
                  isDark ? 'frosted-glass-pill hover:bg-white/20 text-white' : 'bg-black/5 hover:bg-black/10 text-zinc-800'
                }`}
                aria-label="Previous lesson"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() =>
                  setActiveLessonIndex((prev) => (prev < videoLessons.length - 1 ? prev + 1 : 0))
                }
                className={`w-10 h-10 rounded-full flex items-center justify-center transition cursor-pointer ${
                  isDark ? 'frosted-glass-pill hover:bg-white/20 text-white' : 'bg-black/5 hover:bg-black/10 text-zinc-800'
                }`}
                aria-label="Next lesson"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {videoLessons.map((lesson) => {
            return (
              <motion.div
                key={lesson.id}
                whileHover={{ y: -6, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                onClick={() => setModalLesson(lesson)}
                className="frosted-glass-card rounded-[24px] overflow-hidden transition-all duration-300 group cursor-pointer flex flex-col"
              >
                {/* Thumbnail with Play Button Overlay */}
                <div className="relative h-44 w-full overflow-hidden bg-zinc-900">
                  <img
                    src={lesson.thumbnail}
                    alt={lesson.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-[#c2f866] group-hover:text-black transition-all shadow-lg">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                  </div>
                  <div className="absolute bottom-2.5 right-2.5 bg-black/70 backdrop-blur-xs px-2 py-0.5 rounded text-[10px] font-mono text-zinc-300">
                    Watch Masterclass
                  </div>
                </div>

                {/* Lesson Info */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <h4 className={`font-display font-bold text-sm leading-snug transition ${
                      isDark ? 'text-white group-hover:text-[#c2f866]' : 'text-zinc-900 group-hover:text-orange-600'
                    }`}>
                      {lesson.title}
                    </h4>
                    <p className={`text-xs line-clamp-2 leading-relaxed ${
                      isDark ? 'text-zinc-300' : 'text-zinc-600'
                    }`}>
                      {lesson.description}
                    </p>
                  </div>

                  <div className={`pt-2 border-t flex items-center justify-between text-[11px] ${
                    isDark ? 'border-white/10 text-zinc-300' : 'border-zinc-200 text-zinc-600'
                  }`}>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-zinc-400" />
                        {lesson.duration}
                      </span>
                      <span>•</span>
                      <span>{lesson.views}</span>
                    </div>
                    <span className={`text-xs font-bold group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1 ${
                      isDark ? 'text-[#c2f866]' : 'text-orange-600'
                    }`}>
                      Play Demo <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* 
        ========================================================================
        COMPETENCY INTELLIGENCE & SKILL RADAR MATRIX (CORE PRESERVED FEATURE)
        ========================================================================
      */}
      <motion.section 
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="frosted-glass rounded-[32px] sm:rounded-[44px] p-6 sm:p-10 lg:p-12 shadow-2xl"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-2 ${
              isDark ? 'bg-[#c2f866]/10 text-[#c2f866] border border-[#c2f866]/30' : 'bg-orange-50 text-orange-600 border border-orange-200'
            }`}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>Diagnostic Benchmark</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Skill Gap &amp; Competency Intelligence
            </h2>
          </div>
          <button
            onClick={() => onNavigateTab('competencies')}
            className={`inline-flex items-center gap-2 text-xs font-bold hover:underline cursor-pointer ${
              isDark ? 'text-[#c2f866]' : 'text-orange-600'
            }`}
          >
            <span>Open Interactive Matrix</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Radar Chart (6 cols) */}
          <div className={`lg:col-span-6 p-6 rounded-[28px] border ${
            isDark ? 'bg-white/[0.03] backdrop-blur-md border-white/10' : 'bg-white border-zinc-200 shadow-sm'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-xs font-bold uppercase tracking-widest ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                Multi-Axial Proficiency Radar
              </h3>
              <span className={`text-xs font-mono px-2.5 py-0.5 rounded-full border ${
                isDark ? 'text-[#c2f866] bg-[#c2f866]/15 border-[#c2f866]/30' : 'text-orange-700 bg-orange-50 border-orange-200'
              }`}>
                Avg: {avgProficiency}%
              </span>
            </div>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke={isDark ? '#374151' : '#e2e8f0'} />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: isDark ? '#cbd5e1' : '#475569', fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke={isDark ? '#475569' : '#94a3b8'} />
                  <Radar
                    name="Target Benchmark"
                    dataKey="Target"
                    stroke={isDark ? '#94a3b8' : '#64748b'}
                    fill={isDark ? '#94a3b8' : '#94a3b8'}
                    fillOpacity={isDark ? 0.15 : 0.2}
                  />
                  <Radar
                    name="Current Proficiency"
                    dataKey="Current"
                    stroke={isDark ? '#c2f866' : '#ea580c'}
                    fill={isDark ? '#c2f866' : '#f97316'}
                    fillOpacity={isDark ? 0.4 : 0.45}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? 'rgba(18, 20, 28, 0.95)' : 'rgba(255, 255, 255, 0.98)',
                      borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.12)',
                      backdropFilter: 'blur(16px)',
                      borderRadius: '16px',
                      color: isDark ? '#ffffff' : '#0f172a'
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Skill Gap List (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            <div className={`text-xs font-bold uppercase tracking-widest ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
              Active Targeted Competencies
            </div>
            <div className="space-y-3">
              {skills.slice(0, 4).map((skill) => (
                <div
                  key={skill.skillId}
                  className={`p-4 rounded-2xl border space-y-2 ${
                    isDark ? 'bg-white/[0.04] backdrop-blur-md border-white/10' : 'bg-white border-zinc-200/80 shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className={`font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>{skill.skillName}</span>
                    <div className="flex items-center gap-2">
                      <span className={`font-mono text-[11px] ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                        {skill.currentProficiency}% / {skill.targetProficiency}%
                      </span>
                      {skill.gap > 0 ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-red-500/15 text-red-500 border border-red-500/30">
                          -{skill.gap}% Gap
                        </span>
                      ) : (
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                          isDark ? 'bg-[#c2f866]/15 text-[#c2f866] border border-[#c2f866]/30' : 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                        }`}>
                          Target Met
                        </span>
                      )}
                    </div>
                  </div>
                  {/* Progress Bar */}
                  <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-[#252834]' : 'bg-zinc-200'}`}>
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        skill.gap === 0 
                          ? (isDark ? 'bg-[#c2f866]' : 'bg-emerald-500') 
                          : (isDark ? 'bg-cyan-400' : 'bg-orange-500')
                      }`}
                      style={{ width: `${skill.currentProficiency}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* 
        ========================================================================
        SCREENSHOT 3 (MIDDLE): "What our students are saying about us:"
        ========================================================================
      */}
      <motion.section 
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`border rounded-[32px] sm:rounded-[44px] p-6 sm:p-10 lg:p-12 shadow-2xl transition-colors ${
          isDark
            ? 'bg-[#10131d]/90 border-white/10 text-white'
            : 'bg-[#fcfcfa] border-zinc-200/90 text-zinc-900'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <h2 className={`font-display text-2xl sm:text-3xl font-bold tracking-tight ${
            isDark ? 'text-white' : 'text-zinc-950'
          }`}>
            What our students are saying about us:
          </h2>
          <button
            onClick={() => onNavigateTab('knowledge')}
            className={`font-extrabold text-xs sm:text-sm px-6 py-3 rounded-full flex items-center gap-2 transition shadow-md self-start sm:self-auto cursor-pointer ${
              isDark
                ? 'bg-[#c2f866] hover:bg-[#b0f34c] text-black shadow-lime-500/20'
                : 'bg-black hover:bg-orange-600 text-white shadow-black/10'
            }`}
          >
            <span>Leave Feedback</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className={`rounded-[24px] p-6 shadow-xs flex flex-col justify-between space-y-4 border transition-colors ${
                isDark
                  ? 'bg-white/[0.04] border-white/10 text-white'
                  : 'bg-white border-zinc-200/90 text-zinc-900'
              }`}
            >
              <div className="space-y-3">
                <Quote className={`w-7 h-7 ${isDark ? 'text-zinc-600' : 'text-zinc-300'}`} />
                <p className={`text-xs leading-relaxed font-medium ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  {item.quote}
                </p>
              </div>

              <div className={`pt-4 border-t flex items-center justify-between ${
                isDark ? 'border-white/10' : 'border-zinc-100'
              }`}>
                <span className={`font-display font-bold text-xs ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                  {item.author}
                </span>
                <div className="flex items-center gap-0.5 text-amber-500">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 
        ========================================================================
        SCREENSHOT 3 (BOTTOM): "Achievements and Accolades"
        ========================================================================
      */}
      <motion.section 
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="frosted-glass rounded-[32px] sm:rounded-[44px] p-6 sm:p-10 lg:p-12 shadow-2xl"
      >
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left: 3D Iridescent Spiral Graphic */}
          <div className="shrink-0 flex items-center justify-center">
            <IridescentSpiral />
          </div>

          {/* Right: Accolades Copy & Prestigious Award Badges */}
          <div className="space-y-6 flex-1 text-center lg:text-left">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Achievements and Accolades
              </h2>
              <p className={`text-xs sm:text-sm max-w-xl leading-relaxed font-normal ${
                isDark ? 'text-zinc-300' : 'text-zinc-600'
              }`}>
                At LEARNME, we take immense pride in the accomplishments of our students. Join our transformative courses and embark on a journey of continuous growth. From industry recognition to personal triumphs, our learners shine with excellence.
              </p>
            </div>

            {/* Award Brands matching Screenshot 3 */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 pt-2">
              <div className={`flex items-center gap-2 font-bold text-xs uppercase tracking-wider ${
                isDark ? 'text-zinc-200' : 'text-zinc-800'
              }`}>
                <span className={`text-[10px] block font-normal ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>cayuse</span>
                Post-Award
              </div>
              <div className={`flex items-center gap-1.5 font-bold text-sm ${
                isDark ? 'text-zinc-200' : 'text-zinc-800'
              }`}>
                <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
                <span>reddot</span>
              </div>
              <div className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${
                isDark ? 'text-zinc-200' : 'text-zinc-800'
              }`}>
                <Award className="w-4 h-4 text-amber-400" />
                <span>WORLD BRANDING AWARDS</span>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Video Lesson Interactive Modal */}
      <VideoLessonModal
        lesson={modalLesson}
        isOpen={!!modalLesson}
        onClose={() => setModalLesson(null)}
        onLaunchCourse={onSelectCourse}
        targetCourse={modalLesson ? courses[modalLesson.courseIndex] || courses[0] : undefined}
      />
    </div>
  );
};
