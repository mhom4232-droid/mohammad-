
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, Sun, Landmark, Users, Zap, Gift, 
  ArrowLeft, CheckCircle2, Star, Sparkles, 
  ChevronLeft, Info, MessageSquare, ShieldCheck,
  User, Scroll, Globe, ArrowRight, DollarSign,
  ShieldAlert, Building2, Map, Award, Home,
  Hammer, Layers, Box
} from 'lucide-react';
import { useNotification } from './NotificationSystem';
import { fetchSettings, fetchStudentsFromSheet } from '../services/sheetService';
import { Student } from '../types';

const QuranicWaqf: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const { showNotification } = useNotification();
  const [activeTab, setActiveTab] = useState<'overview' | 'sponsorship' | 'reconstruction'>('overview');
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [donationStep, setDonationStep] = useState<'amount' | 'identity' | 'success'>('amount');
  const [progress, setProgress] = useState(45);
  const [target, setTarget] = useState(100000);

  useEffect(() => {
    fetchSettings().then(cfg => {
      if (cfg.waqfProgress) setProgress(cfg.waqfProgress);
      if (cfg.waqfTarget) setTarget(cfg.waqfTarget);
    });
    fetchStudentsFromSheet().then(setStudents);
  }, []);

  const handleDonate = () => {
    setDonationStep('success');
    showNotification("تقبل الله طاعتكم وكتب أجركم، مساهمتكم نورٌ في قلوب أبطالنا.", "success");
  };

  return (
    <div className="space-y-16 pb-32 quran-font animate-in fade-in duration-1000">
      
      {/* Imperial Hero Header */}
      <div className="text-center max-w-5xl mx-auto space-y-10 px-4">
        <div className="inline-flex items-center gap-3 bg-gold/10 px-6 py-2 rounded-full border border-gold/20 text-gold text-xs font-black uppercase tracking-[0.4em]">
          <Globe className="w-4 h-4" /> صَدَقَةٌ جارية من غزة إلى العالم
        </div>
        <h2 className="text-6xl md:text-[9rem] font-black text-royale dark:text-gold leading-[0.8] tracking-tighter">
          رواق الوقف <br /><span className="text-emerald-600">والكفالة</span>
        </h2>
        <p className="text-slate-500 font-bold text-2xl leading-relaxed max-w-3xl mx-auto">
          بنينا الأرواح بالقرآن، والآن نبني الصروح بالأيدي. كفالتك لطالب أو مساهمتك في مسجد هي استثمارٌ في جيل النصر.
        </p>

        {/* Global Progress Dashboard */}
        <div className={`mt-12 p-10 md:p-16 rounded-[5rem] border shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] relative overflow-hidden ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
           <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 blur-[120px] pointer-events-none"></div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
              <div className="text-right space-y-2">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">إجمالي التبرعات</p>
                <p className="text-6xl font-black text-royale dark:text-gold tracking-tighter">${((progress / 100) * target).toLocaleString()}</p>
                <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mt-4">
                   <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} className="h-full bg-emerald-500 shadow-lg" />
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 text-center space-y-4">
                 <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center mx-auto"><Users size={28}/></div>
                 <div>
                    <p className="text-3xl font-black text-royale dark:text-white">124</p>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">طالب بانتظار الكفالة</p>
                 </div>
              </div>
              <div className="bg-royale p-8 rounded-[3.5rem] text-white text-center space-y-4 shadow-xl border-b-8 border-gold">
                 <div className="w-12 h-12 bg-gold/20 text-gold rounded-2xl flex items-center justify-center mx-auto"><Building2 size={28}/></div>
                 <div>
                    <p className="text-3xl font-black text-gold">45%</p>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">نسبة إنجاز إعمار المسجد</p>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Modern Navigation Tabs */}
      <div className="flex flex-wrap justify-center gap-6 px-4">
         <WaqfTab active={activeTab === 'overview'} onClick={() => setActiveTab('overview'} icon={<Map/>} label="خارطة الأثر" />
         <WaqfTab active={activeTab === 'sponsorship'} onClick={() => setActiveTab('sponsorship'} icon={<Users/>} label="كفالة الحفاظ" />
         <WaqfTab active={activeTab === 'reconstruction'} onClick={() => setActiveTab('reconstruction'} icon={<Building2/>} label="مشاريع الإعمار" />
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'sponsorship' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-7xl mx-auto px-4 space-y-12">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {students.slice(0, 8).map((student) => (
                  <div key={student.id} className={`p-8 rounded-[4rem] border-2 shadow-xl flex flex-col items-center text-center group transition-all hover:scale-[1.03] ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 hover:border-gold/30'}`}>
                     <div className="relative mb-6">
                        <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-[2.5rem] flex items-center justify-center text-4xl font-black text-slate-300 group-hover:text-gold transition-colors">
                           {student.name[0]}
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-1.5 rounded-xl border-4 border-white dark:border-slate-900"><Award size={16}/></div>
                     </div>
                     <h4 className="text-xl font-black mb-1">بطل من غزة</h4>
                     <p className="text-[10px] font-black text-gold uppercase tracking-widest mb-6">يتم {student.juzCount} أجزاء</p>
                     
                     <div className="w-full pt-6 border-t border-slate-50 dark:border-slate-800 space-y-4">
                        <div className="flex justify-between items-center text-xs font-bold text-slate-400">
                           <span>تكلفة الكفالة:</span>
                           <span className="text-emerald-500 font-black text-lg">$50/mo</span>
                        </div>
                        <button 
                          onClick={() => {setSelectedStudent(student); setDonationStep('amount');}}
                          className="w-full py-4 bg-royale text-gold rounded-2xl font-black text-xs hover:bg-gold hover:text-royale transition-all shadow-lg"
                        >
                           اكفل هذا الطالب
                        </button>
                     </div>
                  </div>
                ))}
             </div>
             <div className="text-center">
                <p className="text-slate-400 font-bold italic text-sm">ملاحظة: تُحجب الأسماء الحقيقية حفاظاً على خصوصية وكرامة طلابنا الأبطال.</p>
             </div>
          </motion.div>
        )}

        {activeTab === 'reconstruction' && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10">
             <div className={`p-10 rounded-[4rem] border-2 shadow-2xl relative overflow-hidden ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
                <h3 className="text-3xl font-black mb-8 flex items-center gap-4"><Hammer className="text-gold"/> مشروع إعادة إعمار المسجد</h3>
                <div className="space-y-6">
                   <ReconTask label="الأساسات والأعمدة" progress={100} />
                   <ReconTask label="السقف الخرساني" progress={45} />
                   <ReconTask label="المئذنة والقبة" progress={0} />
                   <ReconTask label="قاعة الحفاظ" progress={10} />
                </div>
                <div className="mt-10 p-6 bg-gold/10 rounded-3xl border border-gold/20 flex gap-4">
                   <Info className="text-gold shrink-0"/>
                   <p className="text-xs font-bold text-slate-500 leading-relaxed italic">نعمل بجهود ذاتية وتبرعات أهل الخير لإعادة الصلاة والتحفيظ لقلب النصيرات.</p>
                </div>
             </div>
             <div className="bg-royale rounded-[4rem] p-10 text-white shadow-2xl relative overflow-hidden flex flex-col justify-center">
                <div className="absolute top-0 left-0 w-48 h-48 bg-gold/10 rounded-full blur-[80px] -ml-24 -mt-24"></div>
                <Home className="text-gold w-16 h-16 mb-6" />
                <h3 className="text-3xl font-black mb-4">ساهم بـ "طوبة الوفاء"</h3>
                <p className="text-slate-300 font-bold mb-10 leading-relaxed">يمكنك التبرع لغرض محدد في الإعمار (خرسانة، تمديدات كهربائية، فرش المسجد، طاقة شمسية).</p>
                <button className="bg-gold text-royale py-5 rounded-2xl font-black text-sm shadow-xl hover:scale-105 transition-all">فتح قائمة الاحتياجات الميدانية</button>
             </div>
          </motion.div>
        )}

        {activeTab === 'overview' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto space-y-12">
             <div className="bg-[#004953] rounded-[4.5rem] p-16 md:p-24 text-white text-center relative overflow-hidden shadow-2xl border-b-[20px] border-[#D4AF37]">
                <ShieldAlert className="text-gold/20 w-32 h-32 mx-auto mb-10 opacity-30 animate-pulse" />
                <p className="text-3xl md:text-5xl font-black italic leading-relaxed tracking-tight">
                  "مَنْ دَعَمَ بذرَ الآياتِ في أفئدةِ الصغارِ؛ حصدَ ثمارَ النورِ في ظلماتِ القبرِ. نحن أمانتكم في غزة، وأنتم ذخرنا في العالم."
                </p>
                <div className="mt-12 flex items-center justify-center gap-6">
                   <div className="w-24 h-px bg-white/20"></div>
                   <span className="text-[10px] font-black tracking-[0.4em] uppercase text-gold">مجلس إدارة الصرح السيادي</span>
                   <div className="w-24 h-px bg-white/20"></div>
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Donation Modal Integration */}
      <AnimatePresence>
        {selectedStudent && (
          <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 backdrop-blur-3xl bg-black/70">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={`w-full max-w-2xl rounded-[4.5rem] shadow-2xl overflow-hidden border-2 flex flex-col ${
                isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
              }`}
            >
               <div className="p-10 bg-royale text-white flex justify-between items-center border-b border-white/5">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-gold/20 rounded-2xl flex items-center justify-center text-gold"><Heart size={24}/></div>
                    <h3 className="text-2xl font-black">إتمام الكفالة المباركة</h3>
                  </div>
                  <button onClick={() => setSelectedStudent(null)} className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition-all">✕</button>
               </div>

               <div className="p-14 space-y-12 text-center">
                  {donationStep === 'amount' && (
                    <div className="space-y-10 animate-in slide-in-from-bottom-4">
                       <div className="space-y-2">
                          <p className="text-3xl font-black text-royale dark:text-gold">اختر مبلغ الكفالة</p>
                          <p className="text-slate-400 font-bold">مساهمتك ستغطي تعليم الطالب ومستلزماته الشهرية</p>
                       </div>
                       <div className="grid grid-cols-3 gap-6">
                          {[50, 100, 200].map(amt => (
                             <button key={amt} onClick={() => setDonationStep('identity')} className="p-10 rounded-[3rem] border-4 border-slate-50 dark:border-slate-800 hover:border-gold hover:bg-gold/5 transition-all group shadow-xl">
                                <span className="block text-4xl font-black text-royale dark:text-gold tracking-tighter">${amt}</span>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">شهرياً</span>
                             </button>
                          ))}
                       </div>
                    </div>
                  )}

                  {donationStep === 'identity' && (
                    <div className="space-y-10 animate-in slide-in-from-bottom-4">
                       <div className="space-y-4">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">الاسم الذي يظهر في سجل الشرف</label>
                          <input 
                            type="text" 
                            placeholder="اكتب اسمك أو (فاعل خير)" 
                            className={`w-full p-8 rounded-[2.5rem] border-2 outline-none font-black text-2xl text-center focus:border-gold ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-100'}`}
                          />
                       </div>
                       <button 
                         onClick={handleDonate} 
                         className="w-full py-8 rounded-[2.5rem] bg-royale text-gold font-black text-3xl shadow-2xl hover:scale-[1.02] transition-all flex items-center justify-center gap-6"
                       >
                          تأكيد المساهمة <ArrowLeft size={32} />
                       </button>
                    </div>
                  )}

                  {donationStep === 'success' && (
                    <div className="py-10 text-center space-y-10 animate-in zoom-in-95">
                       <div className="w-48 h-48 bg-emerald-500 text-white rounded-[4rem] flex items-center justify-center mx-auto shadow-2xl animate-bounce">
                          <CheckCircle2 size={100} />
                       </div>
                       <div className="space-y-4">
                          <h4 className="text-5xl font-black text-emerald-600">جزاكم الله خيراً</h4>
                          <p className="text-slate-500 font-bold text-xl max-w-md mx-auto leading-relaxed">تم تسجيل مساهمتكم بنجاح. ستصلكم تقارير دورية عبر بريدكم الإلكتروني عن تقدم الطالب.</p>
                       </div>
                       <button onClick={() => setSelectedStudent(null)} className="bg-royale text-gold px-20 py-6 rounded-[2.5rem] font-black text-xl hover:scale-105 transition-all shadow-2xl">إغلاق</button>
                    </div>
                  )}
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const WaqfTab = ({ active, onClick, icon, label }: any) => (
  <button 
    onClick={onClick}
    className={`px-10 py-5 rounded-[2.5rem] font-black text-sm transition-all flex items-center gap-4 ${active ? 'bg-royale text-gold shadow-2xl scale-110' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-gold'}`}
  >
    {React.cloneElement(icon, { size: 22 })}
    {label}
  </button>
);

const ReconTask = ({ label, progress }: any) => (
  <div className="space-y-3">
     <div className="flex justify-between items-center px-2">
        <span className="text-xs font-black">{label}</span>
        <span className={`text-[10px] font-black ${progress === 100 ? 'text-emerald-500' : 'text-gold'}`}>{progress === 100 ? 'مكتمل ✅' : progress + '%'}</span>
     </div>
     <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
        <div className={`h-full rounded-full transition-all duration-1000 ${progress === 100 ? 'bg-emerald-500' : 'bg-gold'}`} style={{ width: `${progress}%` }}></div>
     </div>
  </div>
);

export default QuranicWaqf;
