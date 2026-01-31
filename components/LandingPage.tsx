
import React, { useState } from 'react';
import { 
  Sparkles, UserPlus, User, Lock, Eye, EyeOff, 
  ArrowLeft, Trophy, Star, BrainCircuit, Hammer, 
  ChevronLeft, CloudCheck, CloudOff, Info, RefreshCcw,
  Heart, Landmark, Users, BookOpen, ShieldCheck, Award,
  HandCoins, CheckSquare, Square
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NewsArticle, SiteConfig, Student } from '../types';
import WallOfHonor from './WallOfHonor';
import PrayerTimes from './PrayerTimes';
import NewsSection from './NewsSection';
import ContactSection from './ContactSection';

interface LandingPageProps {
  config: SiteConfig;
  news: NewsArticle[];
  onAdminLogin: () => void;
  onTeacherLogin: (email: string, pass: string) => void;
  onStudentLogin: (id: string, pass: string) => void;
  onParentLogin: (phone: string, studentId: string) => void;
  onRegisterClick: () => void;
  onDonateClick: () => void;
  onHeritageClick?: () => void;
  onSanadClick?: () => void;
  isDark?: boolean;
  studentCount: number;
  isSheetConnected: boolean | null;
  allStudents?: Student[];
}

const LandingPage: React.FC<LandingPageProps> = ({ 
  config, news, onTeacherLogin, onStudentLogin, onParentLogin, onRegisterClick, onDonateClick, onHeritageClick, onSanadClick, isDark, studentCount, isSheetConnected, allStudents = [], onAdminLogin
}) => {
  const [studentId, setStudentId] = useState('');
  const [studentPass, setStudentPass] = useState('');
  const [teacherEmail, setTeacherEmail] = useState('');
  const [teacherPass, setTeacherPass] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [parentStudentId, setParentStudentId] = useState('');
  const [activeLogin, setActiveLogin] = useState<'student' | 'teacher' | 'parent'>('student');
  const [showPass, setShowPass] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const heroTitle = config?.heroTitle || "مدرسة محمد ﷺ الصرح القرآني";
  const titleWords = heroTitle.split(' ');
  const lastWord = titleWords.length > 0 ? titleWords[titleWords.length - 1] : "";
  const mainTitle = titleWords.slice(0, -1).join(' ');

  const handleLoginSubmit = () => {
    if (activeLogin === 'student') onStudentLogin(studentId, studentPass);
    else if (activeLogin === 'parent') onParentLogin(parentPhone, parentStudentId);
    else onTeacherLogin(teacherEmail, teacherPass);
  };

  return (
    <div className={`space-y-12 md:space-y-24 animate-in fade-in duration-1000 ${isDark ? 'text-white' : 'text-slate-900'}`}>
      
      {/* Note: RamadanTimer moved to Layout.tsx for global visibility */}

      <section className="relative min-h-[600px] lg:min-h-[750px] rounded-[3rem] md:rounded-[5rem] overflow-hidden bg-royale flex items-center px-6 md:px-20 border-b-[12px] border-gold shadow-2xl transition-all">
        <div className="absolute inset-0 z-0">
           <img src={config?.customImages?.hero || "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?q=80&w=1600"} className="w-full h-full object-cover opacity-25" alt="Hero" />
           <div className="absolute inset-0 bg-gradient-to-tr from-royale via-royale/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center py-16">
          <div className="space-y-8 text-center lg:text-right">
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md text-gold px-6 py-2.5 rounded-full border border-white/10">
               <Sparkles className="w-4 h-4" />
               <span className="text-[10px] font-black uppercase tracking-[0.2em]">الجيل القرآني الصاعد</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-black text-white leading-[1.1] tracking-tighter">
              {mainTitle} <br />
              <span className="text-gold">{lastWord}</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
               بوابة متكاملة لمتابعة حفظ وإتقان أكثر من <span className="text-gold font-black">{studentCount > 0 ? studentCount : '1000'}</span> طالب وطالبة عبر السحابة القرآنية الذكية.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
               <button onClick={onRegisterClick} className="bg-gold text-royale px-10 py-4.5 rounded-[1.8rem] font-black text-sm shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3 group">
                  <UserPlus className="w-5 h-5" /> سجل كطالب جديد 
               </button>
               <button onClick={onDonateClick} className="bg-rose-500 text-white px-10 py-4.5 rounded-[1.8rem] font-black text-sm hover:scale-105 transition-all flex items-center gap-3 shadow-xl">
                  <HandCoins className="w-5 h-5" /> رواق الوقف القرآني
               </button>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[4rem] shadow-[0_30px_80px_-15px_rgba(0,0,0,0.4)] border border-white/10 dark:border-slate-800 relative group overflow-hidden w-full max-w-md mx-auto transition-all">
             <div className="flex mb-10 bg-slate-100 dark:bg-slate-800 p-2 rounded-[2.2rem] overflow-x-auto no-scrollbar shadow-inner relative z-10">
                <button onClick={() => setActiveLogin('student')} className={`flex-1 min-w-[100px] py-4 rounded-[1.8rem] font-black text-[10px] transition-all flex items-center justify-center gap-2 ${activeLogin === 'student' ? 'bg-white dark:bg-slate-700 text-royale dark:text-gold shadow-xl scale-105' : 'text-slate-400'}`}>
                  <User className="w-4 h-4" /> الطالب
                </button>
                <button onClick={() => setActiveLogin('parent')} className={`flex-1 min-w-[100px] py-4 rounded-[1.8rem] font-black text-[10px] transition-all flex items-center justify-center gap-2 ${activeLogin === 'parent' ? 'bg-white dark:bg-slate-700 text-royale dark:text-gold shadow-xl scale-105' : 'text-slate-400'}`}>
                  <Heart className="w-4 h-4" /> ولي الأمر
                </button>
                <button onClick={() => setActiveLogin('teacher')} className={`flex-1 min-w-[100px] py-4 rounded-[1.8rem] font-black text-[10px] transition-all flex items-center justify-center gap-2 ${activeLogin === 'teacher' ? 'bg-white dark:bg-slate-700 text-royale dark:text-gold shadow-xl scale-105' : 'text-slate-400'}`}>
                  <BrainCircuit className="w-4 h-4" /> المحفظ
                </button>
             </div>

             <AnimatePresence mode="wait">
               <motion.div 
                 key={activeLogin}
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -20 }}
                 className="space-y-6 relative z-10"
               >
                {activeLogin === 'student' && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mr-2">المعرف الخاص (ID)</label>
                      <div className="relative group/input">
                         <div className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/input:text-gold transition-colors"><User className="w-5 h-5" /></div>
                         <input type="text" placeholder="أدخل الـ ID الخاص بك" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 pr-14 pl-4 py-5 rounded-[1.5rem] outline-none font-black text-sm dark:text-white focus:ring-4 ring-gold/10 transition-all" value={studentId} onChange={(e) => setStudentId(e.target.value)} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mr-2">كلمة المرور</label>
                      <div className="relative group/input">
                         <div className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/input:text-gold transition-colors"><Lock className="w-5 h-5" /></div>
                         <input type={showPass ? "text" : "password"} placeholder="••••••••" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 pr-14 pl-14 py-5 rounded-[1.5rem] outline-none font-black text-sm dark:text-white focus:ring-4 ring-gold/10 transition-all" value={studentPass} onChange={(e) => setStudentPass(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleLoginSubmit()} />
                         <button onClick={() => setShowPass(!showPass)} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-gold transition-colors">{showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}</button>
                      </div>
                    </div>
                  </div>
                )}

                {activeLogin === 'parent' && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mr-2">رقم جوال ولي الأمر</label>
                      <div className="relative group/input">
                         <div className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/input:text-gold transition-colors"><User className="w-5 h-5" /></div>
                         <input type="text" placeholder="رقم الجوال المسجل" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 pr-14 pl-4 py-5 rounded-[1.5rem] outline-none font-black text-sm dark:text-white focus:ring-4 ring-gold/10 transition-all" value={parentPhone} onChange={(e) => setParentPhone(e.target.value)} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mr-2">معرف الطالب (ID)</label>
                      <div className="relative group/input">
                         <div className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/input:text-gold transition-colors"><Lock className="w-5 h-5" /></div>
                         <input type="text" placeholder="أدخل ID ابنك/ابنتك" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 pr-14 pl-4 py-5 rounded-[1.5rem] outline-none font-black text-sm dark:text-white focus:ring-4 ring-gold/10 transition-all" value={parentStudentId} onChange={(e) => setParentStudentId(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleLoginSubmit()} />
                      </div>
                    </div>
                  </div>
                )}

                {activeLogin === 'teacher' && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mr-2">البريد الإلكتروني</label>
                      <div className="relative group/input">
                         <div className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/input:text-gold transition-colors"><User className="w-5 h-5" /></div>
                         <input type="text" placeholder="أدخل بريدك الإلكتروني" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 pr-14 pl-4 py-5 rounded-[1.5rem] outline-none font-black text-sm dark:text-white focus:ring-4 ring-gold/10 transition-all" value={teacherEmail} onChange={(e) => setTeacherEmail(e.target.value)} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mr-2">كلمة المرور</label>
                      <div className="relative group/input">
                         <div className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/input:text-gold transition-colors"><Lock className="w-5 h-5" /></div>
                         <input type={showPass ? "text" : "password"} placeholder="••••••••" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 pr-14 pl-14 py-5 rounded-[1.5rem] outline-none font-black text-sm dark:text-white focus:ring-4 ring-gold/10 transition-all" value={teacherPass} onChange={(e) => setTeacherPass(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleLoginSubmit()} />
                         <button onClick={() => setShowPass(!showPass)} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-gold transition-colors">{showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}</button>
                      </div>
                    </div>
                  </div>
                )}
               </motion.div>
             </AnimatePresence>

             <div className="flex items-center justify-between mt-6 mb-8 px-2 relative z-10">
                <button onClick={() => setRememberMe(!rememberMe)} className="flex items-center gap-2 text-[10px] font-black text-slate-400 hover:text-gold transition-colors">
                   {rememberMe ? <CheckSquare size={16} className="text-gold" /> : <Square size={16} />} تذكرني على هذا الجهاز
                </button>
                <a href="#support-section" className="text-[10px] font-black text-gold hover:underline">فقدت كلمة المرور؟</a>
             </div>

             <button 
                onClick={handleLoginSubmit} 
                className="w-full bg-[#004953] dark:bg-gold text-[#D4AF37] dark:text-[#004953] py-5 rounded-[1.8rem] font-black shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 group relative z-10"
             >
                دخول البوابة الآمنة <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
             </button>
             
             <div className="mt-8 pt-8 border-t border-slate-50 dark:border-slate-800 text-center space-y-4 relative z-10">
                <div className="flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest">
                   {isSheetConnected ? (
                     <span className="text-emerald-500 flex items-center gap-2"><CloudCheck className="w-3 h-3" /> سحابة البيانات نشطة ومؤمنة</span>
                   ) : isSheetConnected === false ? (
                     <span className="text-rose-500 flex items-center gap-2"><CloudOff className="text-rose-500 animate-pulse" /> تعذر الاتصال بالسحابة</span>
                   ) : (
                     <span className="text-amber-500 flex items-center gap-2 animate-pulse"><RefreshCcw className="w-3 h-3 animate-spin" /> جاري التحقق من التشفير...</span>
                   )}
                </div>
                
                <button 
                  onClick={onAdminLogin}
                  className="mx-auto flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-gold hover:bg-gold/5 transition-all text-[9px] font-black uppercase tracking-[0.2em]"
                >
                   <ShieldCheck size={14} /> بوابة السيادة (الأدمن)
                </button>
             </div>

             {/* Background Decoration */}
             <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-gold/5 rounded-full blur-3xl group-hover:bg-gold/10 transition-all duration-1000"></div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
         <ServiceCard onClick={onSanadClick} icon={<Award />} title="رواق السند" desc="سلاسل الذهب المتصلة بسيد المرسلين ﷺ" color="bg-emerald-600" isDark={isDark} />
         <ServiceCard onClick={onHeritageClick} icon={<Landmark />} title="تراث المسجد" desc="ذاكرة مسجد التابعين وتاريخه العريق" color="bg-indigo-600" isDark={isDark} />
         <ServiceCard onClick={onDonateClick} icon={<HandCoins />} title="رواق الوقف" desc="ساهم في بناء صرحنا الإيماني وإكرام طلابنا" color="bg-rose-500" isDark={isDark} />
         <ServiceCard icon={<BrainCircuit />} title="المعلم الذكي" desc="إجابات فورية وتصحيح ذكي بذكاء اصطناعي" color="bg-royale" iconColor="text-gold" isDark={isDark} />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 px-6 max-w-7xl mx-auto items-start">
        <div className="lg:col-span-8 space-y-12">
          <WallOfHonor students={allStudents} isDark={isDark} />
        </div>
        <div className="lg:col-span-4 space-y-12">
          <PrayerTimes />
          <div className={`p-8 rounded-[3rem] border-2 border-dashed flex flex-col items-center text-center gap-4 transition-all ${isDark ? 'border-slate-800 bg-slate-900/50' : 'border-slate-200 bg-white shadow-lg'}`}>
             <div className="w-16 h-16 bg-gold/10 text-gold rounded-2xl flex items-center justify-center">
                <Users size={32} />
             </div>
             <h4 className="font-black text-xl leading-none">إحصائيات الصرح</h4>
             <div className="grid grid-cols-2 gap-4 w-full mt-4">
                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl shadow-inner">
                   <p className="text-2xl font-black text-[#004953] dark:text-white">{studentCount}</p>
                   <p className="text-[10px] font-bold text-slate-400">طالب وطالبة</p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl shadow-inner">
                   <p className="text-2xl font-black text-[#004953] dark:text-white">24</p>
                   <p className="text-[10px] font-bold text-slate-400">محفظ مجاز</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      <section className="px-6 max-w-7xl mx-auto">
        <NewsSection news={news} isDark={isDark} />
      </section>

      <section className="px-6 max-w-7xl mx-auto">
        <ContactSection isDark={isDark} />
      </section>
    </div>
  );
};

const ServiceCard = ({ icon, title, desc, color, iconColor, isDark, onClick }: any) => (
  <button onClick={onClick} className={`w-full bg-white dark:bg-slate-900 p-8 rounded-[3.5rem] border transition-all group flex flex-col gap-6 items-center text-center hover:shadow-2xl hover:-translate-y-2 ${isDark ? 'border-slate-800 shadow-none' : 'border-slate-100 shadow-sm'}`}>
    <div className={`w-16 h-16 rounded-[1.8rem] flex items-center justify-center shadow-xl transition-all group-hover:scale-110 group-hover:rotate-6 ${color} ${iconColor || 'text-white'}`}>
       {React.cloneElement(icon, { className: 'w-8 h-8' })}
    </div>
    <div className="space-y-2">
       <h4 className="font-black text-[#004953] dark:text-white text-xl leading-none tracking-tight">{title}</h4>
       <p className="text-[11px] font-bold text-slate-400 leading-relaxed max-w-[180px]">{desc}</p>
    </div>
  </button>
);

export default LandingPage;
