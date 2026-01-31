
import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, Lock, BookOpen, Crown, Zap, Milestone, Sparkles, ShieldCheck, Trophy, Star, ChevronLeft, ArrowRight
} from 'lucide-react';
import { Student } from '../../types';
import { TRACKS } from '../../constants';

const Roadmap: React.FC<{ student: Student; isDark: boolean }> = ({ student, isDark }) => {
  return (
    <div className="space-y-16 pb-32 quran-font animate-in fade-in duration-1000">
      <div className="text-center md:text-right relative max-w-4xl mx-auto space-y-4">
         <div className="inline-flex items-center gap-3 bg-gold/10 px-6 py-2 rounded-full border border-gold/20 text-gold text-xs font-black uppercase tracking-[0.3em]">
            <Milestone className="w-4 h-4" /> سُلم الارتقاء القرآني v2
         </div>
         <h3 className="text-4xl md:text-7xl font-black text-royale dark:text-gold leading-tight tracking-tighter">معارج الإتقان <br /><span className="text-emerald-600">لأهل المخيم الجديد</span></h3>
         <p className="text-slate-500 font-bold text-xl leading-relaxed">ستة مراحل ملكية؛ من برعم الهدى حتى تاج السند الماسي.</p>
      </div>

      <div className="relative max-w-5xl mx-auto px-4">
         {/* Vertical Decorative Path */}
         <div className="absolute top-0 right-1/2 md:right-10 w-1 h-full bg-gradient-to-b from-emerald-500 via-gold to-slate-200 dark:to-slate-800 -translate-x-1/2 rounded-full opacity-20 hidden md:block"></div>
         
         <div className="space-y-24 relative">
            {TRACKS.map((track, idx) => {
              const isCompleted = (student.juzCount || 0) >= (track.requiredJuz || 0);
              const isLocked = (student.xp || 0) < (track.minXp || 0) && !isCompleted;
              const isCurrent = !isCompleted && !isLocked;
              
              return (
                <div key={track.id} className={`flex flex-col md:flex-row items-center gap-12 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                   {/* Timeline Marker */}
                   <div className="relative z-10 shrink-0">
                      <motion.div 
                        initial={{ scale: 0.8 }}
                        whileInView={{ scale: 1 }}
                        className={`w-28 h-28 rounded-[2.8rem] flex flex-col items-center justify-center shadow-2xl transition-all duration-700 border-4 ${
                          isCompleted ? 'bg-emerald-500 border-white text-white' : 
                          isCurrent ? 'bg-gold border-royale text-royale animate-pulse shadow-gold/50' : 
                          'bg-slate-200 border-slate-300 text-slate-400 dark:bg-slate-800 dark:border-slate-700'
                        }`}
                      >
                         {isLocked ? <Lock size={32} /> : <div className="text-4xl">{(track.badgeName || '?').split(' ')[0]}</div>}
                      </motion.div>
                      <div className="absolute -top-3 -right-3 bg-royale text-gold px-4 py-1.5 rounded-xl text-[10px] font-black border border-gold/20 shadow-lg">المرحلة {idx + 1}</div>
                   </div>

                   {/* Content Card */}
                   <motion.div 
                     whileHover={{ y: -10, scale: 1.02 }}
                     className={`w-full md:w-[55%] p-10 rounded-[3.5rem] border-2 shadow-2xl relative overflow-hidden transition-all duration-500 ${
                       isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-100'
                     } ${isLocked ? 'opacity-50 grayscale shadow-none' : 'ring-8 ring-gold/5 shadow-amber-200/20'}`}
                   >
                      <div className="absolute top-0 left-0 w-24 h-24 bg-gold/5 rounded-br-[100%]"></div>
                      
                      <div className="flex justify-between items-start mb-6">
                        <div>
                           <h4 className="text-3xl font-black text-royale dark:text-gold leading-tight mb-2">
                              {track.name || 'مستوى تعليمي'}
                           </h4>
                           <span className={`text-xs font-black uppercase tracking-widest ${track.id === 't5' ? 'text-blue-500' : 'text-emerald-600'}`}>{track.badgeName || 'رتبة'}</span>
                        </div>
                        {isCompleted && <CheckCircle2 className="text-emerald-500" size={32} />}
                        {track.id === 't5' && <Sparkles className="text-blue-500 animate-pulse" size={32} />}
                      </div>

                      <p className="text-lg font-bold text-slate-500 dark:text-slate-400 leading-relaxed mb-10">{track.description || 'وصف المسار'}</p>
                      
                      <div className="space-y-4 mb-10">
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">متطلبات الإنجاز:</p>
                         <div className="grid grid-cols-1 gap-3">
                            {(track.requirements || []).map((req, i) => (
                               <div key={i} className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                                  <div className={`w-2 h-2 rounded-full ${track.id === 't5' ? 'bg-blue-500' : 'bg-gold'}`}></div>
                                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{req}</span>
                               </div>
                            ))}
                         </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                         <StatMini icon={<BookOpen size={16} />} label="أجزاء مطلوبة" value={track.requiredJuz || 0} color="text-blue-500" />
                         <StatMini icon={<Zap size={16} />} label="XP مطلوب" value={(track.minXp || 0).toLocaleString()} color="text-gold" />
                      </div>

                      {isLocked && (
                         <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center animate-pulse">
                            <p className="text-xs font-black text-rose-500 flex items-center gap-2"><Lock size={14}/> هذا المسار محجوب حالياً</p>
                            <p className="text-[10px] font-bold text-slate-400">تحتاج {(track.minXp - student.xp).toLocaleString()} XP إضافية</p>
                         </div>
                      )}
                      
                      {isCurrent && (
                         <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                            <button className={`w-full py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-3 shadow-xl ${track.id === 't5' ? 'bg-blue-600 text-white' : 'bg-royale text-gold'}`}>
                               باشر التحدي الآن <ChevronLeft size={18} />
                            </button>
                         </div>
                      )}
                   </motion.div>
                </div>
              );
            })}
         </div>
      </div>
    </div>
  );
};

const StatMini = ({ icon, label, value, color }: any) => (
  <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-inner">
    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
    <div className={`flex items-center gap-2 ${color}`}>
       {icon}
       <span className="font-black text-2xl tracking-tighter">{value}</span>
    </div>
  </div>
);

export default Roadmap;
