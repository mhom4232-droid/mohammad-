import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, User, Calendar, BookOpen, Trophy, 
  AlertTriangle, ShieldCheck, Phone, MapPin, 
  Zap, Crown, Activity, Clock, ListChecks, History,
  Sparkles, Award, ShieldAlert, TrendingUp, CheckCircle2
} from 'lucide-react';
import { Student, Gender, Rank } from '../../types';

interface Props {
  student: Student;
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
}

const StudentDetailsModal: React.FC<Props> = ({ student, isOpen, onClose, isDark }) => {
  const [activeSection, setActiveSection] = useState<'overview' | 'attendance' | 'mistakes'>('overview');

  // حساب التقدم بناءً على الرتبة (نفس منطق StudentPortal)
  const xp = student.points || student.xp || 0;
  const nextRankTarget = useMemo(() => {
    if (student.juzCount >= 30) return 100000;
    if (student.juzCount >= 15) return 60000;
    return 15000;
  }, [student.juzCount]);
  
  const xpProgress = Math.min((xp / nextRankTarget) * 100, 100);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 md:p-8 backdrop-blur-2xl bg-black/60">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        className={`w-full max-w-6xl h-[90vh] rounded-[4rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] border-2 overflow-hidden flex flex-col ${
          isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-900'
        }`}
      >
        {/* Header - Imperial Student Portal Style */}
        <div className="p-8 md:p-12 bg-royale text-white relative overflow-hidden shrink-0 border-b-[10px] border-gold">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[100px] -mr-48 -mt-48 animate-pulse"></div>
          <button 
            onClick={onClose}
            className="absolute top-8 left-8 p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition-all z-10"
          >
            <X size={24} />
          </button>

          <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
            <div className="relative group">
              <div className={`w-28 h-28 md:w-40 md:h-40 rounded-[3rem] flex items-center justify-center text-5xl font-black shadow-2xl border-4 transition-transform group-hover:rotate-6 duration-700 ${
                isDark ? 'border-slate-800' : 'border-white'
              } ${student.gender === Gender.FEMALE ? 'bg-pink-50 text-pink-600' : 'bg-blue-50 text-blue-700'}`}>
                {(student.name || '?')[0]}
              </div>
              <div className="absolute -bottom-3 -right-3 bg-emerald-500 p-3.5 rounded-2xl border-4 border-royale shadow-xl animate-bounce">
                <ShieldCheck size={24} className="text-white" />
              </div>
            </div>
            
            <div className="text-center md:text-right flex-1 space-y-4">
              <div className="flex flex-wrap justify-center md:justify-start items-center gap-3">
                <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full border border-white/5">
                   <Sparkles className="w-4 h-4 text-gold" />
                   <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gold">{student.rank}</span>
                </div>
                <span className="bg-white/10 text-slate-300 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/5">
                  ID: {student.id}
                </span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-none">{student.name}</h2>
              <p className="text-slate-400 font-bold flex items-center justify-center md:justify-start gap-2">
                <MapPin size={16} className="text-gold" /> {student.centerName}
              </p>
            </div>

            <div className="w-full md:w-80 space-y-4 bg-white/5 p-6 rounded-[2.5rem] border border-white/10 backdrop-blur-md">
               <div className="flex justify-between items-end mb-1">
                  <p className="text-[10px] font-black uppercase text-slate-400">التقدم نحو الترقية</p>
                  <p className="text-xs font-black text-gold">{Math.floor(xpProgress)}%</p>
               </div>
               <div className="w-full h-3 bg-white/5 rounded-full border border-white/5 overflow-hidden p-0.5 shadow-inner">
                  <div className="h-full bg-gradient-to-r from-gold via-amber-400 to-gold rounded-full shadow-[0_0_15px_rgba(180,83,9,0.5)] transition-all duration-1000" style={{ width: `${xpProgress}%` }}></div>
               </div>
               <p className="text-[8px] font-bold text-slate-500 text-center italic">تحتاج إلى {(nextRankTarget - xp).toLocaleString()} XP إضافية</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs - Modern Style */}
        <div className={`px-8 md:px-12 py-6 border-b flex gap-4 overflow-x-auto no-scrollbar shrink-0 ${
          isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-50 border-slate-100'
        }`}>
          <TabButton 
            active={activeSection === 'overview'} 
            onClick={() => setActiveSection('overview')} 
            icon={<User size={18}/>} 
            label="لوحة المنجزات" 
          />
          <TabButton 
            active={activeSection === 'attendance'} 
            onClick={() => setActiveSection('attendance')} 
            icon={<Clock size={18}/>} 
            label="سجل الحضور" 
            badge={student.attendanceLog?.length}
          />
          <TabButton 
            active={activeSection === 'mistakes'} 
            onClick={() => setActiveSection('mistakes')} 
            icon={<AlertTriangle size={18}/>} 
            label="ملاحظات الإتقان" 
            badge={student.mistakeHistory?.length}
          />
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 md:p-12 scrollbar-hide">
          <AnimatePresence mode="wait">
            {activeSection === 'overview' && (
              <motion.div 
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-12"
              >
                {/* Quick Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                   <MiniStat label="الأجزاء" value={student.juzCount} icon={<BookOpen/>} color="text-blue-500" bg="bg-blue-50 dark:bg-blue-900/20" isDark={isDark} />
                   <MiniStat label="الرصيد XP" value={xp.toLocaleString()} icon={<Zap/>} color="text-gold" bg="bg-amber-50 dark:bg-amber-900/20" isDark={isDark} />
                   <MiniStat label="الالتزام" value={`${student.streak} يوم`} icon={<Calendar/>} color="text-emerald-500" bg="bg-emerald-50 dark:bg-emerald-900/20" isDark={isDark} />
                   <MiniStat label="الرتبة" value={student.rank.split(' ')[0]} icon={<Crown/>} color="text-purple-500" bg="bg-purple-50 dark:bg-purple-900/20" isDark={isDark} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  <DetailSection title="معلومات السجل" icon={<User className="text-gold" />}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <DetailRow label="العمر" value={`${student.age || 0} عاماً`} isDark={isDark} />
                       <DetailRow label="الجنس" value={student.gender} isDark={isDark} />
                       <DetailRow label="جوال ولي الأمر" value={student.parentPhone || 'N/A'} isDark={isDark} />
                       <DetailRow label="تاريخ الالتحاق" value={student.joinDate || 'N/A'} isDark={isDark} />
                    </div>
                  </DetailSection>

                  <DetailSection title="الوضع الأكاديمي" icon={<Activity className="text-emerald-500" />}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <DetailRow label="المستوى الحالي" value={student.level} isDark={isDark} />
                       <DetailRow label="السورة الحالية" value={student.currentSurah || 'الفاتحة'} isDark={isDark} />
                       <DetailRow label="الورد اليومي" value={`${student.dailyGoal || 5} آيات`} isDark={isDark} />
                       <DetailRow label="حالة الطالب" value={student.status === 'excelling' ? 'متميز' : student.status === 'struggling' ? 'يحتاج متابعة' : 'نشط'} isDark={isDark} color={student.status === 'excelling' ? 'text-emerald-500' : student.status === 'struggling' ? 'text-rose-500' : 'text-blue-500'} />
                    </div>
                  </DetailSection>
                </div>

                {/* Achievements Preview */}
                <div className={`p-10 rounded-[3rem] border shadow-2xl relative overflow-hidden transition-all ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
                   <h3 className="text-xl font-black mb-8 flex items-center gap-4 text-royale dark:text-white">
                      <Trophy className="text-gold w-6 h-6" /> أوسمة التفخر المحققة
                   </h3>
                   <div className="flex flex-wrap gap-6">
                      {[
                        { label: 'فارس الفجر', icon: <Sparkles/>, unlocked: true },
                        { label: 'درع الإتقان', icon: <Award/>, unlocked: student.juzCount >= 5 },
                        { label: 'سفير الصرح', icon: <Crown/>, unlocked: student.juzCount >= 30 }
                      ].map((badge, i) => (
                        <div key={i} className={`flex flex-col items-center gap-3 transition-all ${badge.unlocked ? 'opacity-100' : 'opacity-20 grayscale'}`}>
                           <div className={`w-20 h-20 rounded-[2rem] border-2 border-dashed flex items-center justify-center ${badge.unlocked ? 'bg-gold/10 border-gold text-gold rotate-3 scale-110 shadow-lg' : 'bg-slate-100 dark:bg-slate-800'}`}>
                              {React.cloneElement(badge.icon as any, { size: 28 })}
                           </div>
                           <span className="text-[10px] font-black uppercase tracking-widest">{badge.label}</span>
                        </div>
                      ))}
                   </div>
                </div>
              </motion.div>
            )}

            {activeSection === 'attendance' && (
              <motion.div 
                key="attendance"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                {student.attendanceLog && student.attendanceLog.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {student.attendanceLog.map((date, idx) => (
                      <div key={idx} className={`p-6 rounded-3xl border-2 flex items-center gap-5 transition-all hover:scale-[1.02] ${
                        isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-100 shadow-sm'
                      }`}>
                        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shadow-inner">
                          {/* Fix: Added missing CheckCircle2 import from lucide-react */}
                          <CheckCircle2 size={24} />
                        </div>
                        <div>
                          <p className="text-xs font-black">حاضر في الحلقة</p>
                          <p className="text-[10px] text-slate-400 font-bold">{new Date(date).toLocaleDateString('ar-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyState icon={<Clock size={64} className="text-slate-200" />} message="لا يوجد سجل حضور مسجل سحابياً لهذا الطالب حالياً" />
                )}
              </motion.div>
            )}

            {activeSection === 'mistakes' && (
              <motion.div 
                key="mistakes"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                {student.mistakeHistory && student.mistakeHistory.length > 0 ? (
                  <div className="space-y-4">
                    {student.mistakeHistory.map((record, idx) => (
                      <div key={idx} className={`p-8 rounded-[2.5rem] border-2 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all hover:border-rose-500/30 ${
                        isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-rose-50/10 border-rose-100'
                      }`}>
                        <div className="flex items-center gap-6">
                           <div className="w-16 h-16 rounded-[1.8rem] bg-rose-500 text-white flex flex-col items-center justify-center font-black shadow-xl">
                              <span className="text-2xl leading-none">{record.count}</span>
                              <span className="text-[8px] uppercase">أخطاء</span>
                           </div>
                           <div>
                              <h4 className="font-black text-xl text-rose-600 dark:text-rose-400">تنبيه إتقان في التلاوة</h4>
                              <p className="text-xs text-slate-400 font-bold mt-1 flex items-center gap-2"><Calendar size={14}/> {record.date}</p>
                           </div>
                        </div>
                        {record.note && (
                          <div className={`p-5 rounded-2xl text-sm font-bold max-w-md italic ${isDark ? 'bg-slate-900 border border-slate-800 text-slate-300' : 'bg-white border border-rose-50 text-slate-600 shadow-sm'}`}>
                            " {record.note} "
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyState icon={<ShieldCheck size={64} className="text-emerald-100" />} message="سجل الطالب متميز، لا توجد أخطاء متكررة مرصودة" />
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

const TabButton = ({ active, onClick, icon, label, badge }: any) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-4 px-10 py-5 rounded-[2.2rem] font-black text-sm transition-all whitespace-nowrap shadow-sm group ${
      active ? 'bg-[#004953] text-[#D4AF37] shadow-xl scale-105 border border-white/5' : 'bg-white dark:bg-slate-800 text-slate-400 hover:text-gold hover:bg-gold/5'
    }`}
  >
    {React.cloneElement(icon, { className: active ? 'text-[#D4AF37]' : 'text-slate-300 group-hover:text-gold' })}
    {label}
    {badge !== undefined && badge > 0 && (
      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${active ? 'bg-gold text-royale' : 'bg-slate-100 dark:bg-slate-700 text-slate-500'}`}>
        {badge}
      </span>
    )}
  </button>
);

const MiniStat = ({ label, value, icon, color, bg, isDark }: any) => (
  <div className={`p-8 rounded-[2.8rem] border shadow-xl flex flex-col items-center text-center transition-all hover:-translate-y-1 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-50'}`}>
     <div className={`w-14 h-14 ${bg} rounded-2xl flex items-center justify-center ${color} mb-6 shadow-lg`}>
        {React.cloneElement(icon as React.ReactElement<any>, { className: 'w-7 h-7' })}
     </div>
     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
     <p className={`text-2xl font-black ${isDark ? 'text-white' : 'text-royale'}`}>{value}</p>
  </div>
);

const DetailSection = ({ title, icon, children }: any) => (
  <div className="space-y-8">
    <div className="flex items-center gap-4 border-b-2 pb-6 border-slate-50 dark:border-slate-800">
      <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-xl shadow-sm">{icon}</div>
      <h3 className="font-black text-2xl tracking-tight">{title}</h3>
    </div>
    <div className="space-y-4">{children}</div>
  </div>
);

const DetailRow = ({ label, value, isDark, color }: any) => (
  <div className={`flex justify-between items-center p-6 rounded-3xl border-2 transition-colors hover:border-gold/20 ${isDark ? 'bg-slate-800/30 border-transparent' : 'bg-slate-50 border-white shadow-inner'}`}>
    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{label}</span>
    <span className={`font-black text-lg ${color || ''}`}>{value}</span>
  </div>
);

const EmptyState = ({ icon, message }: any) => (
  <div className="flex flex-col items-center justify-center py-32 text-center opacity-40">
    <div className="mb-8 p-10 bg-slate-100 dark:bg-slate-800 rounded-[4rem] shadow-inner">{icon}</div>
    <p className="font-black text-2xl max-w-sm italic leading-relaxed">{message}</p>
  </div>
);

export default StudentDetailsModal;