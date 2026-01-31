
import React from 'react';
/* Fix: Added missing 'Zap' import from 'lucide-react' */
import { Trophy, Star, Medal, Crown, UserX, Sparkles, RefreshCw, Zap } from 'lucide-react';
import { Student } from '../types';

interface WallOfHonorProps {
  students: Student[];
  isDark?: boolean;
}

const WallOfHonor: React.FC<WallOfHonorProps> = ({ students, isDark }) => {
  // ترتيب الطلاب مع تصفية صارمة للبيانات التالفة
  const topStudents = React.useMemo(() => 
    Array.isArray(students) 
      ? [...students]
          .filter(s => s && s.name && s.id)
          .sort((a, b) => (Number(b.points) || 0) - (Number(a.points) || 0))
          .slice(0, 20)
      : []
  , [students]);

  const isFetching = students.length === 0;

  if (isFetching) {
    return (
      <div className="text-center py-24 bg-slate-100 dark:bg-slate-900/40 rounded-[4rem] border-4 border-dashed border-slate-200 dark:border-slate-800 animate-pulse">
         <RefreshCw size={64} className="mx-auto text-gold mb-6 animate-spin" />
         <h3 className="text-2xl font-black text-slate-400">جاري استدعاء سجلات العظماء...</h3>
         <p className="text-slate-500 font-bold mt-2 italic">مزامنة سحابية مع مركز التابعين</p>
      </div>
    );
  }

  if (topStudents.length === 0) {
    return (
      <div className="text-center py-20 bg-slate-100 dark:bg-slate-900/50 rounded-[3rem] border border-dashed border-slate-300 dark:border-slate-800">
         <UserX size={64} className="mx-auto text-slate-300 dark:text-slate-800 mb-6" />
         <p className="text-slate-400 font-black italic">لوحة الشرف قيد التحديث السحابي...</p>
      </div>
    );
  }

  return (
    <div className="space-y-12 py-10 animate-in fade-in duration-1000">
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-3 bg-gold/10 px-6 py-2 rounded-full border border-gold/20 text-gold mb-2">
           <Crown className="w-8 h-8 animate-bounce" />
           <span className="text-[10px] font-black uppercase tracking-[0.4em]">مجلس الشرف السيادي</span>
        </div>
        <h2 className={`text-5xl md:text-7xl font-black ${isDark ? 'text-white' : 'text-royale'} tracking-tighter`}>فرسان <span className="text-gold">النور</span></h2>
        <p className="text-slate-500 font-bold text-xl leading-relaxed px-6">نحتفي هنا بأبطال القرآن الذين بذلوا الجهد والوقت في سبيل الإتقان والتميز في رحاب مدرسة محمد ﷺ.</p>
      </div>

      {/* المنصة الثلاثية */}
      <div className="flex flex-col md:flex-row items-end justify-center gap-6 mt-24 px-4 md:px-10 mb-20">
        {topStudents[1] && (
          <PodiumPlace student={topStudents[1]} position={2} height="h-64 md:h-72" color="bg-slate-200" iconColor="text-slate-400" isDark={isDark} />
        )}
        {topStudents[0] && (
          <PodiumPlace student={topStudents[0]} position={1} height="h-80 md:h-96" color="bg-gradient-to-t from-gold to-amber-300" iconColor="text-white" special isDark={isDark} />
        )}
        {topStudents[2] && (
          <PodiumPlace student={topStudents[2]} position={3} height="h-56 md:h-64" color="bg-orange-200" iconColor="text-orange-600" isDark={isDark} />
        )}
      </div>

      {/* قائمة الشرف (باقي الـ 20) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 px-2 md:px-0">
        {topStudents.slice(3).map((student, idx) => (
          <div key={student.id} className={`p-6 rounded-[2.5rem] border-2 transition-all duration-500 hover:-translate-y-2 hover:border-gold group flex items-center gap-5 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-50 shadow-xl shadow-slate-200/20'}`}>
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black transition-all shadow-inner ${isDark ? 'bg-slate-800 text-slate-500' : 'bg-slate-50 text-slate-400'} group-hover:bg-gold group-hover:text-royale text-xl`}>
              {idx + 4}
            </div>
            <div className="flex-1 overflow-hidden">
              <h4 className={`font-black text-lg truncate ${isDark ? 'text-white' : 'text-slate-800'}`}>{student.name}</h4>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest truncate">{student.centerName || 'مركز الحافظ'}</p>
            </div>
            <div className="text-left shrink-0">
              <div className="flex items-center gap-1 text-gold">
                 <Sparkles size={12} className="animate-pulse" />
                 <p className="font-black text-xl tracking-tighter">{(Number(student.points) || 0).toLocaleString()}</p>
              </div>
              <p className="text-[8px] text-slate-400 uppercase font-black text-center">XP</p>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-10 flex justify-center">
         <div className="px-8 py-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 text-emerald-600 font-black text-xs flex items-center gap-3">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
            تحديث البيانات السحابية: {new Date().toLocaleTimeString('ar-SA')}
         </div>
      </div>
    </div>
  );
};

const PodiumPlace: React.FC<{ student: Student, position: number, height: string, color: string, iconColor: string, special?: boolean, isDark?: boolean }> = ({ 
  student, position, height, color, iconColor, special, isDark 
}) => (
  <div className="flex flex-col items-center group w-full max-w-[240px] animate-in slide-in-from-bottom-12 duration-1000">
    <div className="relative mb-6">
       <div className={`w-24 h-24 md:w-32 md:h-32 rounded-[3rem] bg-white border-8 ${special ? 'border-gold shadow-[0_0_50px_rgba(180,83,9,0.5)]' : 'border-slate-100'} flex items-center justify-center text-3xl md:text-5xl font-black z-10 relative transition-transform group-hover:scale-110 group-hover:rotate-3 ${isDark ? 'text-royale' : 'text-royale'}`}>
          {(student?.name || '?')[0]}
          {special && <Trophy className="absolute -top-10 text-gold w-16 h-16 drop-shadow-[0_10px_20px_rgba(180,83,9,0.4)] animate-bounce" />}
       </div>
       <div className={`absolute -bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full font-black text-xs shadow-lg ${special ? 'bg-gold text-royale' : 'bg-royale text-white'}`}>
          #{position}
       </div>
    </div>
    
    <div className={`${height} ${color} w-full rounded-t-[4rem] flex flex-col items-center pt-10 shadow-2xl transition-all group-hover:brightness-105 relative overflow-hidden border-x-4 border-t-4 border-white/20`}>
      <span className={`text-6xl md:text-9xl font-black ${iconColor} opacity-20 mb-2 leading-none`}>{position}</span>
      <h4 className={`font-black text-center px-6 leading-tight ${special ? 'text-royale text-xl md:text-2xl' : 'text-slate-700 text-lg'} line-clamp-2 mt-4`}>
        {student?.name?.split(' ')[0] || 'طالب'}
      </h4>
      <div className={`mt-4 flex items-center gap-2 ${special ? 'text-royale/80' : 'text-slate-500'}`}>
         <Zap size={16} fill="currentColor" />
         <p className="text-sm md:text-lg font-black tracking-tighter">
           {(Number(student?.points) || 0).toLocaleString()} XP
         </p>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-t-[3rem]"></div>
      {special && <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')] opacity-10"></div>}
    </div>
  </div>
);

export default WallOfHonor;
