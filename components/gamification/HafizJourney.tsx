
import React from 'react';
import { 
  Trophy, Star, Flame, Target, Map, Award, 
  ChevronRight, Sparkles, Crown, Zap
} from 'lucide-react';
import { Student } from '../../types';

interface JourneyProps {
  student: Student;
  isDark: boolean;
}

const HafizJourney: React.FC<JourneyProps> = ({ student, isDark }) => {
  // Gamification Engine (Logic for Feature 11)
  const xpForNextLevel = 10000;
  const progress = (student.xp % xpForNextLevel) / xpForNextLevel * 100;
  const level = Math.floor(student.xp / xpForNextLevel) + 1;

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      
      {/* Module 2: Imperial XP Bar */}
      <div className="bg-royale rounded-[3.5rem] p-10 text-white relative overflow-hidden border-b-[10px] border-gold shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[100px] -mr-48 -mt-48 animate-pulse"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex items-center gap-8">
            <div className="relative group">
              <div className="w-32 h-32 bg-gradient-to-br from-gold to-amber-800 rounded-[2.5rem] flex items-center justify-center text-5xl font-black shadow-2xl group-hover:rotate-6 transition-transform">
                {level}
              </div>
              <div className="absolute -top-4 -right-4 bg-white text-royale p-2 rounded-xl font-black text-xs shadow-xl ring-4 ring-royale">
                LEVEL
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Crown className="text-gold w-6 h-6" />
                <h2 className="text-3xl font-black tracking-tight">{student.rank}</h2>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl border border-white/10">
                  <Flame className="text-orange-500 w-4 h-4" />
                  <span className="text-sm font-black">{student.streak} يوم متواصل</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl border border-white/10">
                  <Zap className="text-gold w-4 h-4" />
                  <span className="text-sm font-black">{student.xp.toLocaleString()} XP</span>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-96 space-y-3">
             <div className="flex justify-between items-end mb-1">
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">التقدم نحو الرتبة التالية</p>
                <p className="text-xs font-black text-gold">{Math.floor(progress)}%</p>
             </div>
             <div className="w-full h-5 bg-white/5 rounded-full border border-white/5 overflow-hidden p-1">
                <div 
                  className="h-full bg-gradient-to-r from-gold via-amber-400 to-gold rounded-full shadow-[0_0_15px_rgba(180,83,9,0.5)] transition-all duration-1000" 
                  style={{ width: `${progress}%` }}
                ></div>
             </div>
             <p className="text-[9px] font-bold text-slate-500 text-center italic">تحتاج إلى {(xpForNextLevel - (student.xp % xpForNextLevel)).toLocaleString()} XP للترقية القادمة</p>
          </div>
        </div>
      </div>

      {/* Module 2: Interactive Journey Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* Feature 13: 3D Map Preview */}
        <div className={`p-8 rounded-[3rem] border shadow-xl group transition-all hover:scale-[1.02] ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
          <div className="flex justify-between items-start mb-8">
            <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500 rounded-2xl flex items-center justify-center">
              <Map size={28} />
            </div>
            <Sparkles className="text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <h4 className={`text-xl font-black mb-2 ${isDark ? 'text-white' : 'text-royale'}`}>خريطة الرحلة</h4>
          <p className="text-xs font-bold text-slate-400 leading-relaxed mb-8">استعرض مسارك من مكة إلى المدينة عبر حفظ القرآن الكريم.</p>
          <div className="h-40 bg-slate-50 dark:bg-slate-800 rounded-[2rem] flex items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-700">
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest animate-pulse">جاري تحميل الخريطة التفاعلية...</p>
          </div>
        </div>

        {/* Feature 15: Trophy Case */}
        <div className={`p-8 rounded-[3rem] border shadow-xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
          <div className="flex justify-between items-center mb-8">
             <h4 className={`text-xl font-black ${isDark ? 'text-white' : 'text-royale'}`}>خزانة الأوسمة</h4>
             <Trophy className="text-gold" />
          </div>
          <div className="grid grid-cols-4 gap-4">
             {['حافظ الفجر', 'المجتهد', 'بطل المسابقات', 'النجم الصاعد'].map((badge, i) => (
               <div key={i} className="flex flex-col items-center gap-2 group cursor-help">
                  <div className={`w-14 h-14 rounded-2xl border-2 border-dashed flex items-center justify-center transition-all ${i < 2 ? 'bg-gold/10 border-gold/40 text-gold scale-110 rotate-3 shadow-lg' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-300'}`}>
                    <Award size={24} />
                  </div>
                  <span className="text-[8px] font-black text-center text-slate-400 uppercase line-clamp-1">{badge}</span>
               </div>
             ))}
          </div>
        </div>

        {/* Feature 17: Hasana Shop Preview */}
        <div className={`p-8 rounded-[3rem] border shadow-xl relative overflow-hidden group ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
           <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gold/5 rounded-full blur-2xl"></div>
           <h4 className={`text-xl font-black mb-4 flex items-center gap-3 ${isDark ? 'text-white' : 'text-royale'}`}>
             متجر الحسنات <span className="text-[10px] bg-gold text-royale px-2 py-0.5 rounded-full">قريباً</span>
           </h4>
           <p className="text-xs font-bold text-slate-400 mb-8 leading-relaxed">استبدل نقاطك بأشكال رائعة لملفك الشخصي وخلفيات نادرة.</p>
           <button className="w-full py-4 bg-slate-50 dark:bg-slate-800 rounded-2xl font-black text-xs text-slate-500 hover:bg-gold hover:text-royale transition-all flex items-center justify-center gap-2">
              تصفح المتجر <ChevronRight size={16} />
           </button>
        </div>

      </div>
    </div>
  );
};

export default HafizJourney;
