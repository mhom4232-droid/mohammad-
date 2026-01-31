import React from 'react';
/**
 * Fix: Added missing 'Sparkles' import from 'lucide-react'
 */
import { 
  Zap, Flame, Trophy, Star, BookOpen, 
  ShoppingBag, Target, ShieldCheck, Crown, ArrowUpRight, Sparkles
} from 'lucide-react';
import { Student } from '../types';
import { calculateLevel, getXPForLevel, getNextLevelXP } from '../utils/GamificationEngine';

interface StudentJourneyProps {
  student: Student;
  isDark?: boolean;
}

const StudentJourney: React.FC<StudentJourneyProps> = ({ student, isDark }) => {
  const xp = student.points || student.xp || 0;
  const level = calculateLevel(xp);
  const currentLevelFloor = getXPForLevel(level);
  const nextLevelTarget = getNextLevelXP(level);
  
  // Calculate progress percentage within the current level bracket
  const progressInLevel = ((xp - currentLevelFloor) / (nextLevelTarget - currentLevelFloor)) * 100;
  const xpNeeded = nextLevelTarget - xp;

  return (
    <div className="space-y-10 pb-20 animate-in fade-in slide-in-from-bottom-6 duration-700">
      {/* Imperial Journey Header Card */}
      <div 
        className="bg-royale rounded-[3.5rem] p-8 md:p-14 text-white relative overflow-hidden border-b-[12px] border-gold shadow-[0_40px_100px_-20px_rgba(15,23,42,0.5)] group"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-[100px] -mr-48 -mt-48 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px] -ml-32 -mb-32"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12">
          <div className="relative shrink-0">
            <div className="w-28 h-28 md:w-40 md:h-40 bg-gradient-to-br from-gold via-amber-400 to-amber-700 p-1.5 rounded-[2.8rem] shadow-2xl transform transition-transform duration-700 group-hover:rotate-6">
              <div className="w-full h-full rounded-[2.5rem] bg-royale flex flex-col items-center justify-center border-4 border-white/5">
                <span className="text-[10px] font-black text-gold uppercase tracking-[0.2em]">LEVEL</span>
                <span className="text-5xl md:text-7xl font-black text-white">{level}</span>
              </div>
            </div>
            <div className="absolute -bottom-3 -right-3 bg-emerald-500 p-3.5 rounded-2xl border-4 border-royale shadow-2xl animate-bounce">
              <ShieldCheck className="text-white w-6 h-6" />
            </div>
          </div>

          <div className="flex-1 w-full space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6 text-center md:text-right">
              <div className="space-y-2">
                <h2 className="text-3xl md:text-5xl font-black tracking-tighter leading-none">{student.name}</h2>
                <div className="flex items-center gap-3 justify-center md:justify-start">
                   <Crown className="text-gold w-5 h-5" />
                   <p className="text-gold font-black uppercase text-xs tracking-widest">{student.rank}</p>
                </div>
              </div>
              
              <div className="bg-white/5 backdrop-blur-xl p-6 rounded-[2rem] border border-white/10 min-w-[200px]">
                 <div className="flex items-center justify-between gap-4 mb-2">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">رصيد النقاط</span>
                    <Zap className="text-gold w-4 h-4 fill-gold animate-pulse" />
                 </div>
                 <p className="text-4xl font-black text-white tracking-tighter tabular-nums">{xp.toLocaleString()}</p>
                 <p className="text-[9px] font-bold text-slate-500 mt-1">إجمالي نقاط السيادة المحققة</p>
              </div>
            </div>

            {/* Visual XP Progress Bar - Detailed */}
            <div className="space-y-4">
              <div className="flex justify-between items-end mb-1 px-2">
                <div className="flex items-center gap-3">
                   <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                   <p className="text-[11px] font-black uppercase text-slate-400 tracking-widest">
                     التقدم نحو المستوى <span className="text-gold">{level + 1}</span>
                   </p>
                </div>
                <div className="text-left">
                   <span className="text-2xl font-black text-gold tracking-tight">{Math.floor(progressInLevel)}%</span>
                </div>
              </div>
              
              <div className="relative group/bar">
                 <div className="w-full h-7 bg-white/5 rounded-2xl border border-white/10 overflow-hidden p-1 shadow-inner backdrop-blur-sm">
                   <div 
                     className="h-full bg-gradient-to-r from-gold via-amber-400 to-gold rounded-xl shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all duration-1000 ease-out relative"
                     style={{ width: `${Math.max(progressInLevel, 2)}%` }}
                   >
                     <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')] opacity-20"></div>
                     <div className="absolute top-0 right-0 w-8 h-full bg-white/20 blur-md -skew-x-12 translate-x-4"></div>
                   </div>
                 </div>
                 
                 {/* XP Threshold Labels */}
                 <div className="flex justify-between mt-4 px-1">
                    <div className="flex flex-col items-start gap-1">
                       <span className="text-[8px] font-black text-slate-500 uppercase">مستوى {level}</span>
                       <span className="text-xs font-black text-slate-300 tabular-nums">{currentLevelFloor.toLocaleString()} XP</span>
                    </div>
                    <div className="flex flex-col items-center bg-gold/10 px-4 py-2 rounded-xl border border-gold/10">
                       <span className="text-[8px] font-black text-gold uppercase">متبقي للترقية</span>
                       <span className="text-sm font-black text-white tabular-nums">{xpNeeded.toLocaleString()} XP</span>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                       <span className="text-[8px] font-black text-slate-500 uppercase">مستوى {level + 1}</span>
                       <span className="text-xs font-black text-gold tabular-nums">{nextLevelTarget.toLocaleString()} XP</span>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Quick View */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
         <StatMini icon={<Flame className="text-orange-500" />} value={student.streak} label="يوم متواصل" sub="الالتزام" />
         <StatMini icon={<Star className="text-gold" />} value={Math.floor(xp/1000)} label="أوسمة التميز" sub="إنجازات" />
         <StatMini icon={<BookOpen className="text-blue-500" />} value={student.juzCount} label="أجزاء محفوظة" sub="القرآن الكريم" />
         <StatMini icon={<Target className="text-emerald-500" />} value="94%" label="دقة التجويد" sub="تقييم المعلم" />
      </div>

      {/* Interactive Path Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <JourneyCard 
          icon={<BookOpen size={32} />} 
          title="مصحف الإتقان" 
          desc="تسميع ذكي مع تحليل التجويد الآلي وتصحيح المخارج." 
          color="bg-emerald-600"
          isDark={isDark}
        />
        <JourneyCard 
          icon={<Target size={32} />} 
          title="ميدان التحدي" 
          desc="اختبارات تنافسية في المتون وعلوم القرآن والسيرة." 
          color="bg-blue-600"
          isDark={isDark}
        />
        <JourneyCard 
          icon={<ShoppingBag size={32} />} 
          title="سوق الحسنات" 
          desc="استبدل نقاطك بكوبونات حقيقية وميزات حصرية." 
          color="bg-indigo-600"
          isDark={isDark}
        />
      </div>

      {/* Achievements Section */}
      <div className={`p-10 rounded-[3.5rem] border shadow-2xl relative overflow-hidden transition-all duration-500 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
         <div className="flex items-center justify-between mb-10">
            <h3 className="text-2xl font-black flex items-center gap-4 text-royale dark:text-white">
              <Trophy className="text-gold w-8 h-8" /> سجل أوسمة الفخر
            </h3>
            <button className="text-[10px] font-black text-gold uppercase tracking-widest border-b-2 border-gold/20 pb-1 hover:border-gold transition-all">مشاهدة الكل</button>
         </div>
         <div className="flex flex-wrap gap-8">
            {[
              { id: 1, name: 'فارس الفجر', unlocked: true },
              { id: 2, name: 'درع الإتقان', unlocked: true },
              { id: 3, name: 'سفير الصرح', unlocked: false },
              { id: 4, name: 'خادم الوحي', unlocked: false }
            ].map(b => (
              <div key={b.id} className="flex flex-col items-center gap-3 group cursor-help">
                 <div className={`w-28 h-28 rounded-[2.5rem] border-4 border-dashed flex items-center justify-center transition-all duration-500 relative ${
                   b.unlocked 
                   ? 'bg-gold/10 border-gold text-gold rotate-3 scale-110 shadow-xl' 
                   : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 opacity-30 grayscale'
                 }`}>
                    <Star size={40} className={b.unlocked ? 'fill-gold' : ''} />
                    {b.unlocked && <Sparkles className="absolute -top-2 -right-2 text-gold animate-pulse" size={24} />}
                 </div>
                 <span className={`text-[10px] font-black uppercase tracking-widest ${b.unlocked ? 'text-royale dark:text-white' : 'text-slate-400'}`}>
                   {b.name}
                 </span>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};

const StatMini = ({ icon, value, label, sub }: any) => (
  <div className="bg-white dark:bg-slate-900/60 p-8 rounded-[2.5rem] border-2 border-slate-50 dark:border-slate-800 shadow-xl text-center group hover:border-gold/30 transition-all duration-500">
    <div className="flex justify-center mb-6 transform transition-transform group-hover:scale-110 group-hover:rotate-6">{icon}</div>
    <p className="text-3xl font-black dark:text-white leading-none tabular-nums">{value}</p>
    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mt-3">{label}</p>
    <p className="text-[8px] font-bold text-slate-500 mt-1">{sub}</p>
  </div>
);

const JourneyCard = ({ icon, title, desc, color, isDark }: any) => (
  <button 
    className={`p-10 rounded-[3.5rem] border-2 text-right transition-all group hover:-translate-y-3 hover:shadow-[0_40px_70px_-20px_rgba(0,0,0,0.1)] ${
      isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-50 shadow-xl'
    }`}
  >
    <div className={`w-20 h-20 rounded-[2.2rem] flex items-center justify-center text-white mb-8 shadow-2xl transition-all group-hover:scale-110 group-hover:rotate-12 ${color}`}>
      {icon}
    </div>
    <h4 className="text-2xl font-black mb-3 text-royale dark:text-white leading-tight">{title}</h4>
    <p className="text-sm text-slate-400 font-bold leading-relaxed">{desc}</p>
    <div className="mt-8 flex items-center gap-2 text-gold font-black text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
       دخول الميدان <ArrowUpRight size={14} />
    </div>
  </button>
);

export default StudentJourney;