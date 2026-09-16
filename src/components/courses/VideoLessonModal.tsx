import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  RotateCcw,
  Sparkles,
  BookOpen,
  ArrowRight,
  Clock,
  Eye,
  CheckCircle2
} from 'lucide-react';
import { Course } from '../../types';

export interface VideoLessonItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  views: string;
  thumbnail: string;
  videoUrl?: string;
  courseIndex: number;
}

interface VideoLessonModalProps {
  lesson: VideoLessonItem | null;
  isOpen: boolean;
  onClose: () => void;
  onLaunchCourse: (course: Course) => void;
  targetCourse?: Course;
}

export const VideoLessonModal: React.FC<VideoLessonModalProps> = ({
  lesson,
  isOpen,
  onClose,
  onLaunchCourse,
  targetCourse
}) => {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = React.useState(true);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  const [volume, setVolume] = React.useState(0.9);
  const [isMuted, setIsMuted] = React.useState(false);
  const [playbackSpeed, setPlaybackSpeed] = React.useState(1);
  const [isFullscreen, setIsFullscreen] = React.useState(false);
  const [hasCompleted, setHasCompleted] = React.useState(false);
  const [videoError, setVideoError] = React.useState(false);

  // Fallback demo stream if primary encounters an issue
  const streamUrl = lesson?.videoUrl || 'https://vjs.zencdn.net/v/oceans.mp4';
  const fallbackStream = 'https://media.w3.org/2010/05/sintel/trailer.mp4';

  React.useEffect(() => {
    if (isOpen && videoRef.current) {
      videoRef.current.currentTime = 0;
      setCurrentTime(0);
      setIsPlaying(true);
      setHasCompleted(false);
      setVideoError(false);
      videoRef.current.play().catch(() => {
        setIsPlaying(false);
      });
    }
  }, [isOpen, lesson?.id]);

  if (!isOpen || !lesson) return null;

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      setDuration(videoRef.current.duration || 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    setIsMuted(val === 0);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    if (isMuted) {
      videoRef.current.muted = false;
      videoRef.current.volume = volume || 0.8;
      setIsMuted(false);
    } else {
      videoRef.current.muted = true;
      setIsMuted(true);
    }
  };

  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return '00:00';
    const mins = Math.floor(secs / 60);
    const remainingSecs = Math.floor(secs % 60);
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md animate-in fade-in">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        id="video-lesson-modal-dialog"
        className="bg-[#12131a] border border-white/10 rounded-[32px] shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden text-white"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-white/[0.04] border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#c2f866]/10 text-[#c2f866] border border-[#c2f866]/20 flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" />
              Featured Masterclass
            </span>
            <span className="text-xs text-zinc-400 hidden sm:inline">• Free Enterprise Access</span>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-white rounded-full hover:bg-white/10 transition cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Box */}
        <div ref={containerRef} className="relative aspect-video bg-black group overflow-hidden shrink-0">
          <video
            ref={videoRef}
            src={videoError ? fallbackStream : streamUrl}
            poster={lesson.thumbnail}
            playsInline
            onTimeUpdate={handleTimeUpdate}
            onEnded={() => {
              setIsPlaying(false);
              setHasCompleted(true);
            }}
            onError={() => {
              if (!videoError) setVideoError(true);
            }}
            className="w-full h-full object-contain cursor-pointer"
            onClick={togglePlay}
          />

          {/* Central Play/Pause Watermark on click */}
          {!isPlaying && (
            <div
              onClick={togglePlay}
              className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer transition-opacity"
            >
              <div className="w-16 h-16 rounded-full bg-[#c2f866] text-black flex items-center justify-center shadow-xl shadow-lime-500/20 hover:scale-110 transition-transform">
                <Play className="w-8 h-8 fill-current ml-1" />
              </div>
            </div>
          )}

          {/* Video Control Bar */}
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 space-y-2 opacity-95 group-hover:opacity-100 transition-opacity">
            {/* Scrubber */}
            <div className="relative flex items-center">
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-1.5 bg-white/20 rounded-full appearance-none cursor-pointer accent-[#c2f866] focus:outline-hidden"
              />
            </div>

            <div className="flex items-center justify-between text-xs text-zinc-300">
              {/* Left Controls */}
              <div className="flex items-center gap-3">
                <button
                  onClick={togglePlay}
                  className="p-1 hover:text-white transition cursor-pointer"
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current" />
                  )}
                </button>

                <div className="flex items-center gap-1.5">
                  <button onClick={toggleMute} className="p-1 hover:text-white transition cursor-pointer">
                    {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-16 h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-[#c2f866]"
                  />
                </div>

                <span className="font-mono text-[11px] text-zinc-400 ml-1">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>

              {/* Right Controls */}
              <div className="flex items-center gap-2.5">
                {/* Speed Controls */}
                <div className="flex items-center gap-1 bg-white/10 rounded-full px-1.5 py-0.5 text-[10px] font-bold">
                  {[1, 1.25, 1.5, 2].map((s) => (
                    <button
                      key={s}
                      onClick={() => handleSpeedChange(s)}
                      className={`px-1.5 py-0.5 rounded-full transition cursor-pointer ${
                        playbackSpeed === s ? 'bg-[#c2f866] text-black font-extrabold' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {s}x
                    </button>
                  ))}
                </div>

                <span className="font-mono text-[10px] text-zinc-400 bg-white/10 px-2 py-0.5 rounded">
                  1080p HD
                </span>

                <button
                  onClick={toggleFullscreen}
                  className="p-1 hover:text-white transition cursor-pointer"
                  aria-label="Toggle Fullscreen"
                >
                  {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Video Info & Curriculum Jump */}
        <div className="p-6 space-y-4 overflow-y-auto flex-1">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-1.5 flex-1">
              <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                {lesson.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {lesson.description}
              </p>
            </div>

            {targetCourse && (
              <button
                id="modal-launch-full-course-btn"
                onClick={() => {
                  onClose();
                  onLaunchCourse(targetCourse);
                }}
                className="px-5 py-3 bg-[#c2f866] hover:bg-[#b0f34c] text-black rounded-full text-xs font-extrabold transition flex items-center justify-center gap-2 shadow-lg shadow-lime-500/20 shrink-0 cursor-pointer self-start sm:self-auto"
              >
                <BookOpen className="w-4 h-4" />
                <span>Start Full Course</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/5 text-xs text-zinc-400">
            <div className="flex items-center gap-2 p-3 bg-white/[0.03] rounded-2xl border border-white/5">
              <Clock className="w-4 h-4 text-[#c2f866]" />
              <div>
                <div className="text-[10px] text-zinc-500 uppercase font-bold">Duration</div>
                <div className="text-white font-bold">{lesson.duration}</div>
              </div>
            </div>

            <div className="flex items-center gap-2 p-3 bg-white/[0.03] rounded-2xl border border-white/5">
              <Eye className="w-4 h-4 text-cyan-400" />
              <div>
                <div className="text-[10px] text-zinc-500 uppercase font-bold">Audience</div>
                <div className="text-white font-bold">{lesson.views}</div>
              </div>
            </div>

            <div className="flex items-center gap-2 p-3 bg-white/[0.03] rounded-2xl border border-white/5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <div>
                <div className="text-[10px] text-zinc-500 uppercase font-bold">Status</div>
                <div className="text-white font-bold">{hasCompleted ? 'Watched' : 'Streaming Live'}</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
