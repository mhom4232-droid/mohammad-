
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sparkles, Star, ChevronDown, ChevronUp } from 'lucide-react';

const RamadanTimer: React.FC<{ isDark?: boolean }> = ({ isDark }) => {
  const [isMinimized, setIsMinimized] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isArrived: false
  });

  const targetDate = useMemo(() => new Date('March 1, 2025 00:00:00').getTime(), []);

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft(prev => ({ ...prev, isArrived: true }));
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
          isArrived: false
        });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (timeLeft.isArrived) {
    return (
      <motion.div 
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }}
        className="bg-gradient-to-r from-emerald-900 via-[#004953] to-emerald-900 text-gold py-4 px-6 text-center shadow-xl border-b border-gold/30 relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque-thin.png')]"></div>
        <h3 className="text-xl md:text-2xl font-black flex items-center justify-center gap-4 relative z-10">
          <Sparkles className="animate-pulse" />
          مبارك عليكم شهر رمضان المبارك - صوم مقبول وإفطار شهي
          <Sparkles className="animate-pulse" />
        </h3>
      </motion.div>
    );
  }

  return (
    <div className="relative z-[55]">
      <AnimatePresence>
        {!isMinimized ? (
          <motion.div 
            key="expanded"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            className={`relative w-full overflow-hidden transition-all duration-700 ${isDark ? 'bg-slate-950 border-b border-gold/20' : 'bg-white border-b border-slate-100 shadow-lg'}`}
          >
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]"></div>
            
            <div className="max-w-7xl mx-auto px-6 py-6 md:py-8 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
              
              <div className="flex items-center gap-5 text-right">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-royale rounded-[1.5rem] flex items-center justify-center text-gold shadow-2xl border border-gold/20 shrink-0">
                  <Moon size={32} className="animate-pulse-fast fill-gold" />
                </div>
                <div>
                  <h3 className={`text-xl md:text-2xl font-black tracking-tight ${isDark ? 'text-white' : 'text-royale'}`}>
                    نسائم <span className="text-gold">رمضان</span> تقترب
                  </h3>
                  <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest flex items-center gap-2">
                    <Star size={12} className="text-gold" /> المتبقي على خير الشهور
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 md:gap-6">
                <TimeUnit value={timeLeft.days} label="يوم" isDark={isDark} />
                <TimeUnit value={timeLeft.hours} label="ساعة" isDark={isDark} />
                <TimeUnit value={timeLeft.minutes} label="دقيقة" isDark={isDark} />
                <TimeUnit value={timeLeft.seconds} label="ثانية" isDark={isDark} isSec />
              </div>

              <button 
                onClick={() => setIsMinimized(true)}
                className="absolute top-4 left-4 p-2 text-slate-300 hover:text-gold transition-colors hidden md:block"
                title="تصغير العداد"
              >
                <ChevronUp size={20} />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="minimized"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[60] hidden md:block"
          >
            <button 
              onClick={() => setIsMinimized(false)}
              className="bg-royale text-gold px-6 py-2 rounded-full border border-gold/30 shadow-2xl flex items-center gap-3 font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all"
            >
              <Moon size={14} className="fill-gold" />
              متبقي {timeLeft.days} يوم على رمضان
              <ChevronDown size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const TimeUnit = ({ value, label, isDark, isSec }: any) => (
  <div className="flex flex-col items-center gap-1.5">
    <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl border-2 flex flex-col items-center justify-center shadow-lg transition-all duration-500 ${isSec ? 'border-emerald-500 shadow-emerald-500/10' : 'border-gold shadow-gold/10'} ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
      <span className={`text-xl md:text-2xl font-black tracking-tighter ${isDark ? 'text-white' : 'text-royale'} ${isSec ? 'text-emerald-500' : ''}`}>
        {String(value).padStart(2, '0')}
      </span>
    </div>
    <span className="text-[8px] md:text-[9px] font-black uppercase text-slate-400 tracking-widest">{label}</span>
  </div>
);

export default RamadanTimer;
