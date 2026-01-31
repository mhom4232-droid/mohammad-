
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Heart, Download, MessageCircle, BarChart3, 
  TrendingUp, Award, ShieldCheck, Calendar,
  ArrowLeft, ExternalLink, Sparkles, User, 
  Clock, AlertTriangle, CheckCircle2, Zap
} from 'lucide-react';
import { Student, Gender } from '../types';

interface Props {
  student: Student;
  isDark?: boolean;
  onLogout: () => void;
}

const ParentPortal: React.FC<Props> = ({ student, isDark, onLogout }) => {
  const downloadReport = () => {
    // Logic to generate a mock PDF/Print view
    window.print();
  };

  const attendanceRate = useMemo(() => {
    // Assuming 20 sessions per month
    const count = student.attendanceLog?.length || 0;
    return Math.min(Math.round((count / 22) * 100), 100);
  }, [student.attendanceLog]);

  return (
    <div className={`max-w-7xl mx-auto space-y-12 pb-32 px-4 md:px-6 animate-in fade-in duration-1000 ${isDark ? 'text-white' : 'text-slate-900'}`}>
      
      {/* Portal Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-rose-500/10 text-rose-500 rounded-[2.5rem] flex items-center justify-center shadow-xl border border-rose-500/20">
             <Heart className="w-10 h-10 fill-current animate-pulse" />
          </div>
          <div>
            <h2 className="text-4xl font-black tracking-tight">بوابة ولي الأمر</h2>
            <p className="text-slate-500 font-bold mt-1">مرحباً بكم، أنتم شركاء النجاح في رحلة <span className="text-gold font-black">{student.name}</span></p>
          </div>
        </div>
        <div className="flex gap-4">
           <button onClick={downloadReport} className="bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 px-6 py-4 rounded-2xl font-black text-xs flex items-center gap-3 shadow-md hover:border-gold transition-all">
              <Download size={18} /> تقرير الإنجاز
           </button>
           <button onClick={onLogout} className="bg-rose-500 text-white px-8 py-4 rounded-2xl font-black text-xs shadow-lg shadow-rose-500/20 hover:scale-105 transition-all">خروج</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Progress & Insights */}
        <div className="lg:col-span-8 space-y-10">
           
           {/* Dynamic Progress Card */}
           <div className={`p-10 md:p-14 rounded-[4rem] border shadow-2xl relative overflow-hidden transition-all duration-500 ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-100'}`}>
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[100px] -mr-32 -mt-32"></div>
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                 <div className="flex items-center gap-5">
                    <div className="w-16 h-16 bg-gold/10 text-gold rounded-3xl flex items-center justify-center shadow-inner">
                       <TrendingUp size={32}/>
                    </div>
                    <div>
                       <h3 className="text-2xl font-black">تحليل المستوى التعليمي</h3>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">آخر تحديث من السحابة: {student.lastActive}</p>
                    </div>
                 </div>
                 <div className={`px-6 py-2 rounded-full border-2 font-black text-xs ${student.status === 'excelling' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                    الحالة الأكاديمية: {student.status === 'excelling' ? 'متميز جداً' : 'نشط'}
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                 <div className="space-y-10">
                    <ProgressStat label="إتمام الحفظ العام" value={Math.min(Math.round((student.juzCount/30)*100), 100)} color="bg-emerald-500" icon={<Award/>} />
                    <ProgressStat label="معدل الحضور الشهري" value={attendanceRate} color="bg-blue-500" icon={<Calendar/>} />
                    <ProgressStat label="جودة التجويد والإتقان" value={92} color="bg-gold" icon={<Sparkles/>} />
                 </div>
                 
                 <div className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-[3rem] border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center text-center">
                    <div className="relative mb-6">
                       <div className="w-32 h-32 rounded-full border-[10px] border-slate-200 dark:border-slate-800 flex items-center justify-center">
                          <span className="text-4xl font-black text-gold">{student.juzCount}</span>
                       </div>
                       <div className="absolute inset-0 border-[10px] border-emerald-500 rounded-full border-t-transparent -rotate-45"></div>
                    </div>
                    <p className="text-xl font-black">أجزاء محفوظة</p>
                    <p className="text-xs font-bold text-slate-500 mt-2">يتبقى {(30 - student.juzCount)} أجزاء على الختمة المباركة</p>
                 </div>
              </div>
           </div>

           {/* Attendance & Mistakes Log */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Attendance Log */}
              <div className={`p-8 rounded-[3.5rem] border shadow-xl ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-100'}`}>
                 <h4 className="text-xl font-black mb-8 flex items-center gap-3">
                    <Clock className="text-blue-500"/> سجل الحضور الأخير
                 </h4>
                 <div className="space-y-4 max-h-[300px] overflow-y-auto no-scrollbar">
                    {student.attendanceLog && student.attendanceLog.length > 0 ? (
                      student.attendanceLog.map((date, i) => (
                        <div key={i} className="flex justify-between items-center p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-transparent hover:border-blue-500/20 transition-all">
                           <span className="font-bold text-sm">{new Date(date).toLocaleDateString('ar-SA', { weekday: 'long', day: 'numeric', month: 'short' })}</span>
                           <div className="bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-lg text-[9px] font-black uppercase">حاضر</div>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-slate-400 py-10 font-bold italic text-sm">لا توجد بيانات حضور مسجلة</p>
                    )}
                 </div>
              </div>

              {/* Mastery Insights (Mistakes) */}
              <div className={`p-8 rounded-[3.5rem] border shadow-xl ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-100'}`}>
                 <h4 className="text-xl font-black mb-8 flex items-center gap-3">
                    <AlertTriangle className="text-amber-500"/> ملاحظات المراجعة
                 </h4>
                 <div className="space-y-4">
                    {student.mistakeHistory && student.mistakeHistory.length > 0 ? (
                      student.mistakeHistory.map((m, i) => (
                        <div key={i} className="p-4 bg-rose-50 dark:bg-rose-950/20 rounded-2xl border border-rose-100 dark:border-rose-900/30">
                           <p className="text-xs font-bold text-slate-600 dark:text-slate-300">يوم {m.date}:</p>
                           <p className="text-sm font-black text-rose-600 dark:text-rose-400 mt-1">{m.note}</p>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-10 space-y-4 opacity-50">
                         <ShieldCheck size={48} className="mx-auto text-emerald-500" />
                         <p className="font-black text-sm">لا توجد ملاحظات سلبية، أداء متميز!</p>
                      </div>
                    )}
                 </div>
              </div>
           </div>
        </div>

        {/* Right Column: Actions & Communication */}
        <div className="lg:col-span-4 space-y-10">
           
           {/* Teacher Connect */}
           <div className="bg-royale rounded-[4rem] p-10 text-white shadow-2xl relative overflow-hidden border-b-[12px] border-gold group">
              <div className="absolute top-0 left-0 w-32 h-32 bg-gold/10 rounded-full blur-[60px] -ml-16 -mt-16"></div>
              <MessageCircle className="text-gold w-12 h-12 mb-6 animate-bounce" />
              <h3 className="text-2xl font-black mb-4">تواصل مع المحفظ</h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-10">
                يمكنكم مراسلة شيخ الحلقة مباشرة للاستفسار عن أي تفاصيل تخص تقدم ابنكم أو لتقديم مقترحات.
              </p>
              <button 
                onClick={() => window.open(`https://wa.me/${student.parentPhone}`, '_blank')}
                className="w-full py-5 bg-gold text-royale rounded-[1.8rem] font-black text-sm flex items-center justify-center gap-3 shadow-xl hover:scale-[1.02] transition-all"
              >
                 مراسلة عبر واتساب <ExternalLink size={18}/>
              </button>
           </div>

           {/* Achievements Preview */}
           <div className={`p-10 rounded-[3.5rem] border shadow-xl ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-100'}`}>
              <h4 className="text-xl font-black mb-8 flex items-center gap-3">
                 <Zap className="text-gold fill-gold" /> أوسمة الفخر
              </h4>
              <div className="grid grid-cols-2 gap-4">
                 {[
                   { label: 'فارس الفجر', active: true },
                   { label: 'درع الإتقان', active: true },
                   { label: 'خادم الوحي', active: false },
                   { label: 'سفير الصرح', active: false }
                 ].map((badge, i) => (
                   <div key={i} className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${badge.active ? 'bg-gold/5 border-gold/20' : 'opacity-20 grayscale'}`}>
                      <div className="w-10 h-10 bg-royale rounded-xl flex items-center justify-center text-gold shadow-md">
                         <Award size={20} />
                      </div>
                      <span className="text-[10px] font-black text-center leading-tight">{badge.label}</span>
                   </div>
                 ))}
              </div>
           </div>

           {/* Schedule Alert */}
           <div className={`p-8 rounded-[3.5rem] border-2 border-dashed ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <div className="flex items-center gap-4 mb-6">
                 <Calendar className="text-rose-500" />
                 <h4 className="font-black text-lg">اللقاء القادم</h4>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-3xl border border-slate-100 dark:border-slate-800">
                 <p className="font-black text-xl">غداً، بعد صلاة الفجر</p>
                 <p className="text-xs font-bold text-slate-400 mt-2">اختبار مراجعة في (سورة البقرة)</p>
              </div>
           </div>

        </div>
      </div>
    </div>
  );
};

const ProgressStat = ({ label, value, color, icon }: any) => (
  <div className="space-y-4">
     <div className="flex justify-between items-center px-2">
        <div className="flex items-center gap-3">
           <div className="text-slate-400">{icon}</div>
           <span className="text-[11px] font-black uppercase tracking-widest">{label}</span>
        </div>
        <span className="font-black text-xl">{value}%</span>
     </div>
     <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5 shadow-inner">
        <motion.div 
          initial={{ width: 0 }} 
          animate={{ width: `${value}%` }} 
          className={`h-full rounded-full ${color} shadow-lg shadow-current/20`} 
        />
     </div>
  </div>
);

export default ParentPortal;
