
import React, { useState, useEffect } from 'react';
import { ErrorBoundary } from '../shared/ErrorBoundary';
import AnnouncementBar from '../AnnouncementBar';
import RamadanTimer from '../RamadanTimer';
import FloatingChatbot from '../FloatingChatbot';
import Footer from './Footer';
import { Sun, Moon, Bell, User, Heart, Sparkles, HandCoins, RefreshCw, Crown } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  isDark: boolean;
  toggleDark: () => void;
  announcement: string;
  onAnnouncementClose?: () => void;
  siteTitle?: string;
  logoUrl?: string;
  hideHeader?: boolean;
  onWaqfClick?: () => void;
  onRefresh?: () => void;
  isRefreshing?: boolean;
  onHomeClick?: () => void;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, isDark, toggleDark, announcement, onAnnouncementClose, siteTitle, 
  logoUrl, hideHeader = false, onWaqfClick, onRefresh, isRefreshing, onHomeClick
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);

  const announcementList = React.useMemo(() => {
    return announcement ? announcement.split('|').map(s => s.trim()).filter(Boolean) : [];
  }, [announcement]);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      if (totalScroll > 0) setScrollProgress((currentScroll / totalScroll) * 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`min-h-screen transition-colors duration-500 quran-font ${isDark ? 'dark bg-[#0a0f1d]' : 'bg-slate-50'}`} dir="rtl">
      {!hideHeader && (
        <div 
          className="fixed top-0 left-0 h-2 bg-gradient-to-r from-gold to-amber-300 z-[100] transition-all duration-150 shadow-[0_0_15px_rgba(212,175,55,0.5)]" 
          style={{ width: `${scrollProgress}%` }} 
        />
      )}

      {/* 1. Global Announcement Bar */}
      {!hideHeader && announcementList.length > 0 && (
        <AnnouncementBar 
          messages={announcementList} 
          onClose={() => onAnnouncementClose?.()} 
        />
      )}

      {/* 2. Global Ramadan Countdown Banner */}
      {!hideHeader && (
        <RamadanTimer isDark={isDark} />
      )}

      {/* 3. Main Navigation Header */}
      {!hideHeader && (
        <header className="sticky top-0 z-50 w-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between gap-8">
            <div 
              onClick={onHomeClick}
              className="flex items-center gap-5 shrink-0 cursor-pointer group"
            >
              <div className="w-14 h-14 bg-[#004953] rounded-[1.8rem] flex items-center justify-center text-[#D4AF37] font-black shadow-xl border border-white/10 group-hover:rotate-12 transition-transform">
                <span className="text-2xl italic">ﷺ</span>
              </div>
              <div className="flex flex-col text-right">
                <h1 className={`text-2xl font-black leading-none ${isDark ? 'text-white' : 'text-slate-900'} tracking-tight group-hover:text-gold transition-colors`}>{siteTitle || "مدرسة محمد ﷺ"}</h1>
                <span className="text-[11px] font-black text-gold uppercase tracking-[0.3em] mt-1.5 hidden sm:block">الصرح القرآني السيادي - النصيرات</span>
              </div>
            </div>
            
            <div className="flex-1"></div>
            
            <div className="flex items-center gap-3 md:gap-5 shrink-0">
              {onRefresh && (
                <button 
                  onClick={onRefresh} 
                  disabled={isRefreshing}
                  className={`p-3.5 rounded-2xl transition-all hover:scale-110 active:scale-95 border-2 ${isDark ? 'bg-slate-800 border-slate-700 text-gold' : 'bg-white border-slate-100 text-royale shadow-md'}`}
                  title="مزامنة البيانات السحابية"
                >
                  <RefreshCw size={22} className={isRefreshing ? 'animate-spin' : ''} />
                </button>
              )}
              <button 
                onClick={onWaqfClick}
                className="hidden md:flex items-center gap-3 bg-rose-50 dark:bg-rose-900/20 text-rose-600 px-6 py-2.5 rounded-2xl border border-rose-100 dark:border-rose-800 font-black text-xs hover:bg-rose-500 hover:text-white transition-all shadow-sm"
              >
                <HandCoins size={18} /> رواق الوقف
              </button>
              <button onClick={toggleDark} className={`p-3.5 rounded-2xl transition-all hover:scale-110 active:scale-95 border-2 ${isDark ? 'bg-slate-800 border-slate-700 text-gold' : 'bg-white border-slate-100 text-gold shadow-md'}`}>
                {isDark ? <Sun size={22} /> : <Moon size={22} />}
              </button>
            </div>
          </div>
        </header>
      )}

      <main className={`${hideHeader ? '' : 'max-w-7xl mx-auto px-4 md:px-6 py-10'}`}>
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </main>

      {!hideHeader && <Footer isDark={isDark} />}
      {!hideHeader && <FloatingChatbot isDark={isDark} />}
    </div>
  );
};

export default Layout;
