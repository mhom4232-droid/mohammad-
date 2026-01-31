
import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, BookOpen, Trophy, BrainCircuit, 
  LogOut, Flame, Zap, Crown, CheckCircle2, Target, 
  ShieldCheck, Sparkles, Settings, Bell, RefreshCw,
  Landmark, ArrowRight, ScrollText, Milestone, Sword,
  Medal, Map, ShoppingBag, Library, Heart, Mic,
  TrendingUp, Globe, Award, BarChart3
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip 
} from 'recharts';
import { Student } from '../../types';
import SmartMushaf from '../mushaf/SmartMushaf';
import Roadmap from '../gamification/Roadmap';
import QuranicPassport from './QuranicPassport';
import GazaRadar from '../GazaRadar';
import HasanaShop from '../HasanaShop';
import DailyWard from './DailyWard';
import LiveTajweedTester from './LiveTajweedTester';
import ProfileSettings from './ProfileSettings';
import ContentLibrary from '../ContentLibrary';

interface Props {
  student: Student;
  isDark: boolean;
  onLogout: () => void;
  toggleDark: () => void;
}

const StudentHub: React.FC<Props> = ({ student, isDark, onLogout, toggleDark }) => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const currentRank = useMemo(() => {
    const juz = student.juzCount || 0;
    if (juz >= 30) return '💎 سفير الوحي';
    if (juz >= 15) return '🥇 الماهر بالقرآن';
    if (juz >= 5) return '🥈 نجم الحلقات';
    return '🌱 برعم القرآن';
  }, [student.juzCount]);

  // بيانات رادار المهارات
  const skillsData = [
    { subject: 'الحفظ', A: 85, fullMark: 100 },
    { subject: 'التجويد', A: 90, fullMark: 100 },
    { subject: 'المراجعة', A: 70, fullMark: 100 },
    { subject: 'التفسير', A: 60, fullMark: 100 },
    { subject: 'الالتزام', A: 95, fullMark: 100 },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-10">
            {/* Imperial Profile Header */}
            <div className="bg-[#004953] rounded-[3.5rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl border-b-[12px] border-[#D4AF37]">
               <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[120px] -mr-64 -mt-64"></div>
               <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-10">
                  <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-right">
                    <div className="relative group">
                      <div className="w-32 h-32 bg-gradient-to-br from-[#D4AF37] to-amber-700 rounded-[2.5rem] flex items-center justify-center text-[#004953] font-black text-5xl shadow-2xl transition-transform group-hover:scale-105">
                        {(student.name || '?')[0]}
                      </div>
                      <div className="absolute -bottom-2 -right-2 bg-emerald-500 p-2.5 rounded-xl border-4 border-[#004953] shadow-xl">
                        <ShieldCheck size={20} className="text-white" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-3xl md:text-5xl font-black tracking-tight">{student.name || 'طالب الصرح'}</h2>
                      <div className="flex items-center gap-3 justify-center md:justify-start">
                         <Crown className="text-gold w-5 h-5" />
                         <span className="text-[10px] font-black text-[#D4AF37] uppercase tracking-[0.3em]">{currentRank}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full lg:w-auto">
                     <StatBox label="الأجزاء" value={student.juzCount || 0} icon={<BookOpen size={14}/>} />
                     <StatBox label="النقاط" value={student.points || 0} icon={<Zap size={14}/>} />
                     <button onClick={() => setActiveTab('passport')} className="hidden md:flex flex-col items-center justify-center p-4 bg-white/5 rounded-3xl border border-white/10 hover:bg-gold hover:text-royale transition-all group">
                        <Globe size={24} className="mb-2 group-hover:rotate-12 transition-transform" />
                        <span className="text-[8px] font-black uppercase tracking-widest">الجواز</span>
                     </button>
                  </div>
               </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
               <div className="lg:col-span-8 space-y-10">
                  <DailyWard isDark={isDark} studentName={student.name} />
                  
                  {/* Achievements Analytics Card */}
                  <div className={`p-10 rounded-[4rem] border-2 shadow-xl relative overflow-hidden transition-all duration-500 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
                     <div className="flex justify-between items-center mb-10">
                        <h3 className="text-2xl font-black flex items-center gap-4 text-royale dark:text-gold"><BarChart3 /> رادار المهارات القرآنية</h3>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">تحليل الأداء السيادي</p>
                     </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                        <div className="h-72">
                           <ResponsiveContainer width="100%" height="100%">
                              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillsData}>
                                 <PolarGrid stroke={isDark ? '#1e293b' : '#f1f5f9'} />
                                 <PolarAngleAxis dataKey="subject" tick={{ fill: isDark ? '#94a3b8' : '#64748b', fontSize: 10, fontWeight: 900 }} />
                                 <Radar name="الأداء" dataKey="A" stroke="#D4AF37" fill="#D4AF37" fillOpacity={0.5} />
                              </RadarChart>
                           </ResponsiveContainer>
                        </div>
                        <div className="space-y-6">
                           <p className="text-slate-500 font-bold leading-relaxed text-sm">
                             بناءً على التقييم الأخير من شيخ الحلقة؛ تميزتَ في **سرعة الحفظ** و **الالتزام بالحضور**، وننصحك بالتركيز أكثر على **مدارسة التفسير** لرفع رتبتك إلى "الماهر بالقرآن".
                           </p>
                           <div className="grid grid-cols-2 gap-4">
                              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border dark:border-slate-700">
                                 <p className="text-[8px] font-black text-slate-400 uppercase">معدل الإتقان</p>
                                 <p className="text-xl font-black text-emerald-500">92%</p>
                              </div>
                              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border dark:border-slate-700">
                                 <p className="text-[8px] font-black text-slate-400 uppercase">قوة الحفظ</p>
                                 <p className="text-xl font-black text-gold">88%</p>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>

                  <GazaRadar isDark={isDark} />
               </div>
               <div className="lg:col-span-4 space-y-8">
                  <div className={`p-8 rounded-[3rem] border-2 shadow-xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
                     <h3 className="text-xl font-black mb-6 flex items-center gap-3"><Trophy className="text-gold" /> أوسمة الفخر</h3>
                     <div className="grid grid-cols-3 gap-4">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="aspect-square bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center opacity-30 border-2 border-dashed border-slate-200">
                             <Award size={24} className="text-slate-300" />
                          </div>
                        ))}
                     </div>
                     <button 
                        onClick={() => setActiveTab('library')}
                        className="w-full mt-6 py-4 bg-slate-100 dark:bg-slate-800 rounded-2xl font-black text-[10px] text-slate-500 uppercase tracking-widest hover:text-gold transition-all"
                     >
                        استكشاف المكتبة
                     </button>
                  </div>

                  <button onClick={() => setActiveTab('shop')} className="w-full p-8 rounded-[3rem] bg-gold text-royale shadow-2xl flex items-center justify-between group hover:scale-[1.02] transition-all">
                     <div className="text-right">
                        <p className="text-xl font-black">متجر الكوبونات</p>
                        <p className="text-[9px] font-bold opacity-60">استبدل حسناتك بمكافآت</p>
                     </div>
                     <ShoppingBag size={40} className="group-hover:rotate-12 transition-transform" />
                  </button>

                  <div className={`p-8 rounded-[3rem] border-2 border-dashed flex flex-col gap-4 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">خدمات عامة</p>
                     <button onClick={() => window.location.reload()} className="flex items-center justify-center gap-3 py-3 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 font-bold text-xs hover:border-gold transition-all">
                        <RefreshCw size={14}/> العودة للواجهة العامة
                     </button>
                  </div>
               </div>
            </div>
          </motion.div>
        );
      case 'passport': return <QuranicPassport student={student} isDark={isDark} />;
      case 'mushaf': return <SmartMushaf isDark={isDark} studentId={student.id} />;
      case 'live': return <LiveTajweedTester isDark={isDark} />;
      case 'roadmap': return <Roadmap student={student} isDark={isDark} />;
      case 'library': return <ContentLibrary isDark={isDark} />;
      case 'shop': return <HasanaShop student={student} isDark={isDark} />;
      case 'settings': return <ProfileSettings student={student} isDark={isDark} toggleDark={toggleDark} />;
      default: return null;
    }
  };

  return (
    <div className={`min-h-screen transition-all duration-700 ${isDark ? 'bg-[#050810]' : 'bg-slate-50'}`}>
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[94%] max-w-6xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-3xl border border-white/20 dark:border-slate-800 p-2 md:p-3 rounded-[2.5rem] md:rounded-[3.5rem] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.5)] z-[100] flex justify-around items-center">
        {[
          { id: 'dashboard', icon: <LayoutDashboard />, label: 'الرئيسية' },
          { id: 'mushaf', icon: <BookOpen />, label: 'المصحف' },
          { id: 'live', icon: <Mic />, label: 'تسميع' },
          { id: 'roadmap', icon: <Milestone />, label: 'المنهج' },
          { id: 'library', icon: <Library />, label: 'المكتبة' },
          { id: 'shop', icon: <ShoppingBag />, label: 'المتجر' },
        ].map(item => (
          <button key={item.id} onClick={() => setActiveTab(item.id)} className={`flex flex-col items-center gap-1 p-4 rounded-2xl md:rounded-[2.2rem] transition-all ${activeTab === item.id ? 'bg-[#004953] text-[#D4AF37] shadow-2xl scale-110' : 'text-slate-400 hover:text-gold'}`}>
            {React.cloneElement(item.icon as any, { size: 20 })}
            <span className="text-[7px] font-black uppercase tracking-widest">{item.label}</span>
          </button>
        ))}
      </nav>

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-10">
        <div className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
             <div className="w-12 h-12 bg-[#004953] text-[#D4AF37] rounded-xl flex items-center justify-center shadow-xl border border-white/5"><Crown size={24}/></div>
             <h1 className="text-xl md:text-3xl font-black text-royale dark:text-[#D4AF37]">مدرسة محمد ﷺ</h1>
          </div>
          <div className="flex gap-3">
             <button onClick={() => setActiveTab('settings')} className="p-3.5 rounded-xl border dark:bg-slate-800 dark:border-slate-700 text-slate-400 hover:scale-105 transition-all shadow-sm"><Settings size={20} /></button>
             <button onClick={onLogout} className="p-3.5 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all shadow-sm"><LogOut size={20} /></button>
          </div>
        </div>
        <AnimatePresence mode="wait">{renderContent()}</AnimatePresence>
      </main>
    </div>
  );
};

const StatBox = ({ label, value, icon }: any) => (
  <div className="bg-white/5 backdrop-blur-xl p-4 rounded-3xl border border-white/10 text-center min-w-[80px]">
     <div className="flex justify-center text-gold mb-1">{icon}</div>
     <p className="text-xl font-black">{value}</p>
     <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
  </div>
);

export default StudentHub;
