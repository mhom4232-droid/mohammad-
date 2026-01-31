
import React, { useMemo, useEffect } from 'react';
import { 
  Trophy, Star, ShieldCheck, Zap, Download, Map, 
  BookOpen, Users, Sparkles, Quote, History, Award, 
  Calendar, CheckCircle2, TrendingUp, Crown, ImageIcon,
  FileText, ExternalLink, Gift, Heart, ArrowRight, User
} from 'lucide-react';
import { Student, Rank } from '../types';
import { audioService } from '../services/audioService';

interface StudentPortalProps {
  student: Student;
  isDark?: boolean;
}

const StudentPortal: React.FC<StudentPortalProps> = ({ student, isDark }) => {
  if (!student) return null;

  // تشغيل نغمة عند تحميل البوابة احتفاءً بالطالب
  useEffect(() => {
    const timer = setTimeout(() => audioService.playAchievement(), 500);
    return () => clearTimeout(timer);
  }, []);

  // XP Progress Calculation
  // Fix: Added missing SILVER_CROWN to satisfy Record<Rank, ...> requirement
  const nextRankMap: Record<Rank, { name: string, xp: number }> = {
    [Rank.BUD]: { name: 'مجتهد', xp: 5000 },
    [Rank.STRIVER]: { name: 'نجم الحلقات', xp: 15000 },
    [Rank.STAR]: { name: 'نجم متميز', xp: 25000 },
    [Rank.SILVER_CROWN]: { name: 'تاج الوقار الفضي', xp: 40000 },
    [Rank.MAHER]: { name: 'ماهر بالقرآن', xp: 60000 },
    [Rank.MASTER]: { name: 'متقن مجاز', xp: 80000 },
    [Rank.AMBASSADOR]: { name: 'سفير الوحي', xp: 100000 },
  };

  const currentRankInfo = nextRankMap[student.rank] || nextRankMap[Rank.BUD];
  const xpProgress = Math.min((student.points / currentRankInfo.xp) * 100, 100);

  const stats = useMemo(() => [
    { label: 'الأجزاء', value: student.juzCount || 0, icon: <BookOpen />, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'الرصيد XP', value: (student.points || 0).toLocaleString(), icon: <Zap />, color: 'text-gold', bg: 'bg-amber-50 dark:bg-amber-900/20' },
    { label: 'أيام الالتزام', value: '142', icon: <Calendar />, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
    { label: 'الرتبة الحالية', value: student.rank || 'برعم', icon: <Crown />, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
  ], [student]);

  return (
    <div className={`space-y-8 pb-24 animate-in fade-in slide-in-from-bottom-6 duration-1000 ${isDark ? 'text-white' : ''}`}>
      
      {/* Imperial Profile Header */}
      <div className="bg-royale rounded-[3rem] p-10 text-white shadow-[0_30px_60px_-15px_rgba(15,23,42,0.5)] relative overflow-hidden border-b-[10px] border-gold group">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] -mr-48 -mt-48 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[80px] -ml-32 -mb-32"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
          <div className="relative">
            <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-gold to-amber-700 p-1.5 rounded-[2.5rem] shadow-2xl transform group-hover:rotate-6 transition-transform duration-700">
               <div className="w-full h-full rounded-[2.2rem] bg-royale flex items-center justify-center text-5xl font-black text-gold">
                 {student.name[0]}
               </div>
            </div>
            <div className="absolute -bottom-2 -right-2 bg-emerald-500 p-4 rounded-2xl border-4 border-royale shadow-xl animate-bounce">
               <ShieldCheck className="text-white w-6 h-6" />
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-right space-y-4">
            <div className="inline-flex items-center gap-2 bg-white/10 px-5 py-2 rounded-full border border-white/5">
               <Sparkles className="w-4 h-4 text-gold" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em]">بوابة التميز الرقمية</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter leading-tight">{student.name}</h1>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
               <span className="text-xs font-bold text-slate-400">ID: {student.id}</span>
               <div className="w-1.5 h-1.5 bg-gold rounded-full"></div>
               <span className="text-xs font-bold text-gold">{student.centerName}</span>
            </div>
          </div>

          <div className="hidden lg:block w-px h-32 bg-white/10 mx-4"></div>

          <div className="w-full md:w-80 space-y-4">
             <div className="flex justify-between items-end mb-1">
                <p className="text-[10px] font-black uppercase text-slate-400">التقدم نحو رتبة: <span className="text-gold">{currentRankInfo.name}</span></p>
                <p className="text-xs font-black text-gold">{Math.floor(xpProgress)}%</p>
             </div>
             <div className="w-full h-4 bg-white/5 rounded-full border border-white/5 overflow-hidden p-1 shadow-inner">
                <div className="h-full bg-gradient-to-r from-gold via-amber-400 to-gold rounded-full shadow-[0_0_15px_rgba(180,83,9,0.5)] transition-all duration-1000" style={{ width: `${xpProgress}%` }}></div>
             </div>
             <p className="text-[9px] font-bold text-slate-500 text-center italic">تحتاج إلى {(currentRankInfo.xp - student.points).toLocaleString()} XP إضافية للترقية</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className={`p-8 rounded-[2.5rem] border shadow-xl flex flex-col items-center text-center transition-all duration-500 hover:scale-105 hover:-translate-y-1 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
             <div className={`w-14 h-14 ${s.bg} rounded-2xl flex items-center justify-center ${s.color} mb-5 shadow-lg`}>
                {React.cloneElement(s.icon as React.ReactElement<any>, { className: 'w-7 h-7' })}
             </div>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{s.label}</p>
             <p className={`text-2xl font-black ${isDark ? 'text-white' : 'text-royale'}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Achievements & Milestones */}
        <div className={`rounded-[3rem] p-10 border shadow-2xl relative overflow-hidden ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
          <div className="flex items-center justify-between mb-10">
              <h3 className={`text-2xl font-black flex items-center gap-4 ${isDark ? 'text-white' : 'text-royale'}`}>
                  <Trophy className="text-gold w-8 h-8" /> سجل الإنجازات
              </h3>
          </div>
          
          <div className="space-y-6">
             <Milestone label="إتمام 5 أجزاء متتالية" status="completed" date="12 رمضان 2024" isDark={isDark} />
             <Milestone label="المشاركة في مسابقة الفرسان" status="completed" date="20 شوال 2024" isDark={isDark} />
             <Milestone label="إتقان مخارج الحروف الشجرية" status="pending" isDark={isDark} />
             <Milestone label="إتمام نصف القرآن الكريم" status="pending" isDark={isDark} />
          </div>
        </div>

        {/* Certificates & Rewards */}
        <div className={`rounded-[3rem] p-10 border shadow-2xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
           <h3 className={`text-2xl font-black flex items-center gap-4 mb-10 ${isDark ? 'text-white' : 'text-royale'}`}>
              <Award className="text-sky-500 w-8 h-8" /> الجوائز والشهادات
           </h3>
           
           <div className="grid grid-cols-1 gap-4">
              <RewardCard title="شهادة تفوق - سورة البقرة" type="cert" date="2024/05/10" isDark={isDark} onClick={() => audioService.playSuccess()} />
              <RewardCard title="وسام النشاط الأسبوعي" type="medal" date="2024/06/15" isDark={isDark} onClick={() => audioService.playSuccess()} />
              <RewardCard title="بطاقة شكر من المدير العام" type="cert" date="2024/07/01" isDark={isDark} onClick={() => audioService.playSuccess()} />
           </div>
        </div>
      </div>
    </div>
  );
};

const Milestone = ({ label, status, date, isDark }: any) => (
  <div 
    onClick={() => status === 'completed' && audioService.playSuccess()}
    className={`flex items-center gap-5 p-5 rounded-2xl border transition-all cursor-pointer ${
    status === 'completed' 
    ? (isDark ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-emerald-50 border-emerald-100') 
    : (isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-100')
  }`}>
    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
      status === 'completed' ? 'bg-emerald-500 text-white' : 'bg-slate-300 dark:bg-slate-600'
    }`}>
      {status === 'completed' ? <CheckCircle2 className="w-4 h-4" /> : <div className="w-2 h-2 bg-white rounded-full"></div>}
    </div>
    <div className="flex-1">
      <p className={`text-sm font-black ${isDark ? 'text-white' : 'text-royale'} ${status === 'pending' ? 'opacity-40' : ''}`}>{label}</p>
      {date && <p className="text-[9px] font-bold text-slate-400 mt-1">{date}</p>}
    </div>
  </div>
);

const RewardCard = ({ title, type, date, isDark, onClick }: any) => (
  <div 
    onClick={onClick}
    className={`p-5 rounded-2xl border flex items-center gap-5 group transition-all cursor-pointer ${
    isDark ? 'bg-slate-800/50 border-slate-700 hover:border-gold/30' : 'bg-slate-50 border-slate-100 hover:bg-white hover:shadow-xl hover:-translate-x-2'
  }`}>
    <div className={`w-14 h-14 rounded-xl flex items-center justify-center shadow-md ${
      type === 'cert' ? 'bg-sky-100 text-sky-600' : 'bg-amber-100 text-amber-600'
    }`}>
      {type === 'cert' ? <FileText className="w-7 h-7" /> : <Star className="w-7 h-7" />}
    </div>
    <div className="flex-1">
       <h4 className={`text-sm font-black ${isDark ? 'text-white' : 'text-royale'}`}>{title}</h4>
       <p className="text-[9px] font-bold text-slate-400 mt-1">{date}</p>
    </div>
    <ExternalLink className="w-5 h-5 text-slate-300 group-hover:text-gold transition-colors" />
  </div>
);

export default StudentPortal;