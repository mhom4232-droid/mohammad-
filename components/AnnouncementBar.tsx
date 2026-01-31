import React, { useState, useEffect, useRef } from 'react';
import { Megaphone, Sparkles, X, ChevronRight, ChevronLeft, Pause, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AnnouncementBarProps {
  messages: string[];
  onClose: () => void;
}

const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ messages, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  /* Fix: Using ReturnType<typeof setInterval> for timer reference to avoid NodeJS namespace issues in browser environment */
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = () => {
    if (messages.length <= 1) return;
    stopTimer();
    timerRef.current = setInterval(() => {
      if (!isPaused) {
        setCurrentIndex((prev) => (prev + 1) % messages.length);
      }
    }, 6000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, [messages, isPaused]);

  if (!messages || messages.length === 0 || (messages.length === 1 && !messages[0])) return null;

  return (
    <div 
      className="bg-[#d4af37] text-[#0f172a] relative z-[60] border-b border-black/5 shadow-xl font-black overflow-hidden h-12 flex items-center group/bar"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]"></div>
      
      <div className="max-w-7xl mx-auto px-4 w-full flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1 overflow-hidden">
          <div className="bg-royale/10 p-1.5 rounded-lg shrink-0 flex items-center gap-2">
            <Megaphone className="w-4 h-4" />
            {messages.length > 1 && (
              <span className="text-[9px] bg-royale/20 px-1.5 py-0.5 rounded-md hidden md:inline">
                {currentIndex + 1}/{messages.length}
              </span>
            )}
          </div>

          <div className="relative flex-1 h-6 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute inset-0 flex items-center gap-3 whitespace-nowrap"
              >
                <span className="text-xs md:text-sm uppercase tracking-wider truncate">
                  {messages[currentIndex]}
                </span>
                <Sparkles className="w-4 h-4 text-royale/40 shrink-0" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 mr-4">
          <div className="hidden md:flex items-center gap-1 opacity-0 group-hover/bar:opacity-100 transition-opacity">
            {isPaused ? <Pause size={10} className="text-royale/40" /> : <Play size={10} className="text-royale/40 animate-pulse" />}
          </div>
          
          {messages.length > 1 && (
            <div className="flex gap-1 ml-2">
              <button 
                onClick={(e) => { e.stopPropagation(); setCurrentIndex((prev) => (prev - 1 + messages.length) % messages.length); }}
                className="p-1 hover:bg-royale/10 rounded-md transition-colors"
                title="السابق"
              >
                <ChevronRight size={16} />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); setCurrentIndex((prev) => (prev + 1) % messages.length); }}
                className="p-1 hover:bg-royale/10 rounded-md transition-colors"
                title="التالي"
              >
                <ChevronLeft size={16} />
              </button>
            </div>
          )}
          
          <div className="w-px h-6 bg-royale/10 mx-1"></div>
          
          <button 
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="p-1.5 hover:bg-royale/10 rounded-lg transition-colors group"
            title="إغلاق الشريط"
          >
            <X className="w-4 h-4 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>

      {/* Progress Line for Auto-cycle */}
      {messages.length > 1 && !isPaused && (
        <motion.div 
          key={`progress-${currentIndex}`}
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 6, ease: "linear" }}
          className="absolute bottom-0 left-0 h-0.5 bg-royale/20"
        />
      )}
    </div>
  );
};

export default AnnouncementBar;