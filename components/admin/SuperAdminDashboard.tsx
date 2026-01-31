
import React, { useState, useMemo } from 'react';
import { 
  ShieldCheck, LogOut, RefreshCw, Search, Users, 
  Save, Inbox, Newspaper, Clock, FileBarChart,
  Terminal, LayoutDashboard, Settings, MessageCircle,
  Check, X, UserPlus, Filter, Award, Database, Power,
  Edit3, Trash2, Star, Zap, Trophy, ChevronLeft, ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Student, Teacher, PendingRegistration, SiteConfig, ActivityLog, Gender } from '../../types';
import { publishGlobalChanges, acceptRegistration, deleteRegistration, updateStudentInCloud, updateTeacherInCloud, deleteStudentFromCloud } from '../../services/sheetService';
import { useNotification } from '../NotificationSystem';
import StudentEditor from './StudentEditor';
import TeacherEditor from './TeacherEditor';
import AdminSettings from './AdminSettings';
import AuditTrail from './AuditTrail';
import ReportCenter from './ReportCenter';
import NewsManager from './NewsManager';
import CertificateStudio from '../CertificateStudio';
import AdminChat from './AdminChat';

interface Props {
  onLogout: () => void;
  isDark: boolean;
  sharedStudents: Student[];
  sharedTeachers: Teacher[];
  sharedRegistrations: PendingRegistration[];
  sharedActivityLogs: ActivityLog[];
  sharedConfig: SiteConfig;
  onDataChange: () => void;
}

type TabType = 'stats' | 'registrations' | 'students' | 'faculty' | 'news' | 'certificates' | 'site' | 'chat' | 'audit';

const SuperAdminDashboard: React.FC<Props> = ({ 
  onLogout, isDark, sharedStudents, sharedTeachers, sharedRegistrations, sharedActivityLogs, sharedConfig, onDataChange 
}) => {
  const { showNotification } = useNotification();
  const [activeTab, setActiveTab] = useState<TabType>('stats');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [editableConfig, setEditableConfig] = useState<SiteConfig>(sharedConfig);

  const filteredStudents = useMemo(() => 
    sharedStudents.filter(s => s && s.name && (s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.id.includes(searchTerm))),
  [sharedStudents, searchTerm]);

  const handleGlobalPublish = async () => {
    setIsSyncing(true);
    showNotification("جاري تشفير ومزامنة البيانات مع السحابة السيادية...", "info");
    const success = await publishGlobalChanges(editableConfig, sharedStudents, sharedTeachers);
    if (success) {
      showNotification("تم توثيق كافة التعديلات سحابياً بنجاح ✅", "success");
      onDataChange();
    } else {
      showNotification("فشل الاتصال بخادم السيادة، تحقق من جودة الإنترنت", "error");
    }
    setIsSyncing(false);
  };

  const SidebarBtn = ({ active, icon, label, onClick, badge }: any) => (
    <button onClick={onClick} className={`w-full flex items-center justify-between p-4 rounded-2xl font-black text-xs transition-all duration-300 group ${active ? 'bg-[#004953] text-[#D4AF37] shadow-xl border border-white/5 scale-[1.02]' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800/50'}`}>
      <div className="flex items-center gap-4">
        {React.cloneElement(icon, { size: 18, className: active ? 'text-gold' : 'text-slate-400 group-hover:text-gold' })} 
        <span className="truncate">{label}</span>
      </div>
      {badge > 0 && <span className="bg-rose-600 text-white px-2 py-0.5 rounded-full text-[9px] shadow-sm animate-pulse">{badge}</span>}
    </button>
  );

  return (
    <div className={`flex min-h-screen ${isDark ? 'bg-[#03060b]' : 'bg-slate-50'}`} dir="rtl">
      <aside className={`w-72 border-l fixed h-full z-[100] transition-all duration-500 ${isDark ? 'bg-slate-950 border-slate-900 shadow-2xl' : 'bg-white border-slate-100 shadow-xl'} p-6 flex flex-col`}>
        <div className="mb-10 flex items-center gap-4 px-2">
          <div className="w-12 h-12 bg-[#004953] text-[#D4AF37] rounded-2xl flex items-center justify-center shadow-xl shrink-0"><ShieldCheck size={28} /></div>
          <div>
            <h1 className={`font-black text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>بوابة السيادة</h1>
            <p className="text-[8px] text-gold font-black uppercase tracking-widest mt-1">Sovereign Management</p>
          </div>
        </div>
        
        <nav className="space-y-1.5 flex-1 overflow-y-auto no-scrollbar">
          <SidebarBtn active={activeTab === 'stats'} onClick={() => setActiveTab('stats')} icon={<LayoutDashboard />} label="نظرة عامة" />
          <SidebarBtn active={activeTab === 'registrations'} onClick={() => setActiveTab('registrations')} icon={<Inbox />} label="طلبات الانتساب" badge={sharedRegistrations.length} />
          <SidebarBtn active={activeTab === 'students'} onClick={() => setActiveTab('students')} icon={<Users />} label="شؤون الطلاب" />
          <SidebarBtn active={activeTab === 'faculty'} onClick={() => setActiveTab('faculty')} icon={<Award />} label="هيئة المحفظين" />
          <SidebarBtn active={activeTab === 'news'} onClick={() => setActiveTab('news')} icon={<Newspaper />} label="الأخبار والأنشطة" />
          <SidebarBtn active={activeTab === 'certificates'} onClick={() => setActiveTab('certificates')} icon={<Trophy />} label="استوديو الشهادات" />
          <SidebarBtn active={activeTab === 'chat'} onClick={() => setActiveTab('chat')} icon={<MessageCircle />} label="غرفة التنسيق" />
          <SidebarBtn active={activeTab === 'site'} onClick={() => setActiveTab('site')} icon={<Settings />} label="إعدادات المنصة" />
          <SidebarBtn active={activeTab === 'audit'} onClick={() => setActiveTab('audit')} icon={<Terminal />} label="سجل الرقابة" />
        </nav>

        <div className="mt-auto pt-6 border-t dark:border-slate-800">
          <button onClick={onLogout} className="w-full p-4 rounded-2xl bg-rose-500/5 text-rose-500 font-black text-[11px] flex items-center gap-4 hover:bg-rose-500 hover:text-white transition-all shadow-sm">
            <LogOut size={16} /> <span>خروج آمن</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 mr-72 p-8 md:p-12 space-y-10 min-h-screen">
        <header className={`p-6 rounded-[2.5rem] border backdrop-blur-3xl flex flex-col md:flex-row justify-between items-center shadow-2xl gap-6 transition-all duration-500 ${isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white/90 border-slate-200'}`}>
          <div className="flex items-center gap-5">
             <div className="w-14 h-14 bg-gold/10 text-gold rounded-2xl flex items-center justify-center shadow-inner"><Database size={28} /></div>
             <div>
                <h2 className="text-2xl font-black">إدارة البيانات المركزية</h2>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">تحديث سحابي: {new Date().toLocaleTimeString('ar-SA')}</p>
             </div>
          </div>
          <button onClick={handleGlobalPublish} disabled={isSyncing} className="bg-[#004953] text-[#D4AF37] px-8 py-4 rounded-2xl font-black text-xs shadow-xl flex items-center gap-3 group disabled:opacity-50 transition-all hover:scale-105 active:scale-95">
             {isSyncing ? <RefreshCw className="animate-spin" size={16}/> : <Save className="group-hover:rotate-12 transition-transform" size={16}/>} مزامنة السحابة السيادية
          </button>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'stats' && (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-10">
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  <DashboardStat label="إجمالي الحفاظ" value={sharedStudents.length} icon={<Users/>} color="text-blue-500" isDark={isDark} />
                  <DashboardStat label="طلبات معلقة" value={sharedRegistrations.length} icon={<Inbox/>} color="text-rose-500" isDark={isDark} />
                  <DashboardStat label="رصيد الحسنات XP" value={(sharedStudents.reduce((a,b)=>a+(b.points||0),0)/1000).toFixed(1)+'k'} icon={<Zap/>} color="text-gold" isDark={isDark} />
                  <DashboardStat label="ختمات مكتملة" value={sharedStudents.filter(s=>s.juzCount>=30).length} icon={<Trophy/>} color="text-emerald-500" isDark={isDark} />
               </div>
               <ReportCenter students={sharedStudents} isDark={isDark} />
               <div className={`p-8 rounded-[3.5rem] border shadow-xl ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <h3 className="text-lg font-black mb-6 flex items-center gap-3"><Clock size={18} className="text-emerald-500"/> آخر الحركات السيادية</h3>
                  <div className="space-y-4 max-h-[400px] overflow-y-auto no-scrollbar">
                     {sharedActivityLogs.slice(0, 15).map((log, i) => (
                        <div key={i} className="p-5 bg-white dark:bg-slate-900 rounded-[1.8rem] border dark:border-slate-800 flex items-center gap-5 transition-all hover:border-gold/20 group">
                           <div className={`w-3 h-3 rounded-full ${log.status === 'success' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-rose-500'}`}></div>
                           <div className="flex-1 overflow-hidden">
                              <p className="text-sm font-black text-royale dark:text-white truncate">{log.action}</p>
                              <p className="text-[9px] text-slate-400 font-bold uppercase mt-1 tracking-widest">{log.adminName} • {new Date(log.timestamp).toLocaleTimeString('ar-SA')}</p>
                           </div>
                           <ShieldCheck size={14} className="text-slate-200 dark:text-slate-800 group-hover:text-gold transition-colors" />
                        </div>
                     ))}
                  </div>
               </div>
            </motion.div>
          )}

          {activeTab === 'students' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
               <div className={`p-8 rounded-[3.5rem] border shadow-xl flex flex-col md:flex-row gap-6 items-center justify-between ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
                  <div className="relative flex-1 w-full group">
                     <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-gold transition-colors" size={20} />
                     <input type="text" placeholder="البحث عن بطل قرآن بالاسم أو المعرف..." className="w-full pr-16 pl-6 py-6 rounded-[2rem] font-black text-lg outline-none border-2 focus:border-gold dark:bg-slate-800 transition-all shadow-inner" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                  </div>
                  <button className="bg-emerald-600 text-white px-10 py-6 rounded-[2rem] font-black text-sm shadow-xl flex items-center gap-3 hover:scale-[1.02] active:scale-95 transition-all">
                     <UserPlus size={20} /> إضافة سجل جديد
                  </button>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {filteredStudents.map(s => (
                    <motion.div layout key={s.id} onClick={() => setSelectedStudent(s)} className={`p-8 rounded-[3rem] border-2 flex flex-col items-center text-center group cursor-pointer transition-all hover:shadow-2xl hover:border-gold hover:-translate-y-2 relative overflow-hidden ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-lg shadow-slate-200/50'}`}>
                       <div className="absolute top-4 left-4 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Edit3 size={16} className="text-slate-300 hover:text-gold" />
                       </div>
                       <div className={`w-20 h-20 rounded-[2.2rem] flex items-center justify-center font-black text-3xl shadow-xl border-4 transition-transform group-hover:rotate-6 ${s.gender === Gender.FEMALE ? 'bg-pink-50 text-pink-600 border-pink-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                          {(s.name || '?')[0]}
                       </div>
                       <h4 className="font-black text-lg mt-6 leading-tight h-12 flex items-center px-4">{s.name}</h4>
                       <div className="flex gap-2 mt-2">
                          <span className="text-[10px] bg-gold/10 text-gold px-3 py-1 rounded-full font-black">جزء: {s.juzCount}</span>
                          <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-400 px-3 py-1 rounded-full font-bold">ID: {s.id}</span>
                       </div>
                    </motion.div>
                  ))}
               </div>
            </motion.div>
          )}

          {activeTab === 'news' && <NewsManager isDark={isDark} />}
          {activeTab === 'site' && <AdminSettings config={editableConfig} onUpdate={(k, v) => setEditableConfig(p => ({...p, [k]: v}))} isDark={isDark} />}
          {activeTab === 'audit' && <AuditTrail logs={sharedActivityLogs} isDark={isDark} />}
          {activeTab === 'certificates' && <CertificateStudio students={sharedStudents} isDark={isDark} />}
          {activeTab === 'chat' && <AdminChat isDark={isDark} />}
          {activeTab === 'faculty' && (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {sharedTeachers.map(t => (
                 <div key={t.id} onClick={() => setSelectedTeacher(t)} className={`p-8 rounded-[3.5rem] border-2 cursor-pointer group transition-all hover:border-gold ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
                   <div className="flex items-center gap-5 mb-6">
                     <div className="w-16 h-16 bg-gold/10 text-gold rounded-2xl flex items-center justify-center font-black text-2xl group-hover:scale-110 transition-transform">{t.name[0]}</div>
                     <div>
                       <h4 className="font-black text-lg">{t.name}</h4>
                       <p className="text-[10px] text-slate-400 font-bold uppercase">{t.specialization}</p>
                     </div>
                   </div>
                   <div className="space-y-3">
                     <div className="flex justify-between text-xs font-bold text-slate-500"><span>المسجد:</span> <span className="text-royale dark:text-gold">{t.assignedMosque.split(' - ')[0]}</span></div>
                     <div className="flex justify-between text-xs font-bold text-slate-500"><span>الطلاب:</span> <span className="text-royale dark:text-gold">{t.studentCount}</span></div>
                   </div>
                 </div>
               ))}
             </div>
          )}
        </AnimatePresence>
      </main>

      {selectedStudent && <StudentEditor student={selectedStudent} onClose={() => setSelectedStudent(null)} onSave={(upd) => updateStudentInCloud(upd).then(() => { onDataChange(); setSelectedStudent(null); })} isDark={isDark} />}
      {selectedTeacher && <TeacherEditor teacher={selectedTeacher} onClose={() => setSelectedTeacher(null)} onSave={(upd) => updateTeacherInCloud(upd).then(() => { onDataChange(); setSelectedTeacher(null); })} isDark={isDark} />}
    </div>
  );
};

const DashboardStat = ({ label, value, icon, color, isDark }: any) => (
  <div className={`p-8 rounded-[3.5rem] border shadow-xl relative overflow-hidden group transition-all hover:-translate-y-2 ${isDark ? 'bg-slate-900 border-slate-800 shadow-none' : 'bg-white border-slate-100 shadow-slate-200/50'}`}>
     <div className={`w-16 h-16 rounded-[1.8rem] flex items-center justify-center mb-8 bg-slate-50 dark:bg-slate-800 ${color} shadow-inner transition-transform group-hover:scale-110`}>{React.cloneElement(icon, { size: 32 })}</div>
     <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2">{label}</p>
     <h4 className={`text-5xl font-black tracking-tighter ${isDark ? 'text-white' : 'text-royale'}`}>{value}</h4>
  </div>
);

export default SuperAdminDashboard;
