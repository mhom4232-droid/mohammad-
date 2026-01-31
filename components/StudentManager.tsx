
import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, RefreshCw, GraduationCap, Users, Download, FileSpreadsheet, Eye, Filter, 
  Sparkles, Quote, Heart, Lightbulb, ChevronDown, Plus, Trash2, X, UserPlus, Save, Loader2
} from 'lucide-react';
import { Student, Teacher, Level, Gender, Rank } from '../types';
import { fetchStudentsFromSheet, postActivityLog, deleteStudentFromCloud, addNewStudentToCloud } from '../services/sheetService';
import StudentDetailsModal from './student/StudentDetailsModal';
import { motion, AnimatePresence } from 'framer-motion';
import { useNotification } from './NotificationSystem';
import { CENTERS } from '../constants';

interface StudentManagerProps {
  students: Student[];
  teachers: Teacher[];
  onUpdate: (students: Student[]) => void;
  role: 'admin' | 'teacher';
  isDark?: boolean;
}

const MOTIVATIONAL_MESSAGES = [
  "«خَيْرُكُمْ مَنْ تَعَلَّمَ القُرْآنَ وَعَلَّمَهُ» - اجعل هذا الحديث شعارك اليوم.",
  "كل آية يحفظها الطالب هي لبنة في بناء مجتمع إيماني متين.",
  "يا حامل القرآن، أنت تحمل في صدرك أعظم كنز عرفته البشرية.",
  "التميز ليس غاية، بل رحلة مستمرة في رحاب الوحي والعمل به.",
  "إنجاز طلابنا هو وقود استمراريتنا في صرح التابعين العظيم.",
  "«الْماهرُ بِالقُرْآنِ معَ السَّفَرةِ الْكِرامِ الْبَرَرَةِ» - بشرى لكل مجتهد."
];

const StudentManager: React.FC<StudentManagerProps> = ({ students = [], teachers, onUpdate, role, isDark = false }) => {
  const { showNotification } = useNotification();
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState<Level | 'all'>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);

  // Form state for adding new student
  const [isAdding, setIsAdding] = useState(false);
  const [newStudent, setNewStudent] = useState({
    name: '',
    id: '',
    age: 10,
    gender: 'ذكر',
    centerName: CENTERS[0],
    parentPhone: '',
    password: '123'
  });
  
  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIdx(prev => (prev + 1) % MOTIVATIONAL_MESSAGES.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const filteredStudents = useMemo(() => {
    const term = debouncedSearchTerm.toLowerCase().trim();
    return (Array.isArray(students) ? students : []).filter(s => {
      if (!s || !s.name) return false;
      const matchesSearch = term === '' || 
        s.name.toLowerCase().includes(term) || 
        (s.id && String(s.id).toLowerCase().includes(term));
      const matchesLevel = levelFilter === 'all' || s.level === levelFilter;
      return matchesSearch && matchesLevel;
    });
  }, [students, debouncedSearchTerm, levelFilter]);

  const handleGlobalRefresh = async () => {
    setIsRefreshing(true);
    const updatedData = await fetchStudentsFromSheet();
    if (updatedData) onUpdate(updatedData);
    setIsRefreshing(false);
  };

  const handleAddStudent = async () => {
    if (!newStudent.name || !newStudent.id) {
      showNotification("يرجى ملء الاسم والمعرف على الأقل", "error");
      return;
    }
    setIsAdding(true);
    const success = await addNewStudentToCloud(newStudent, "المدير العام");
    if (success) {
      showNotification("تمت إضافة الطالب بنجاح للسحابة ✅", "success");
      setIsAddModalOpen(false);
      handleGlobalRefresh();
    } else {
      showNotification("حدث خطأ أثناء الإضافة، حاول مرة أخرى", "error");
    }
    setIsAdding(false);
  };

  const handleDelete = async (e: React.MouseEvent, s: Student) => {
    e.stopPropagation();
    if (!confirm(`هل أنت متأكد من حذف سجل الطالب: ${s.name} نهائياً؟ لا يمكن التراجع عن هذا الإجراء.`)) return;
    
    setIsRefreshing(true);
    const success = await deleteStudentFromCloud(s.id, "المدير العام");
    if (success) {
      showNotification("تم حذف السجل بنجاح من كافة الفروع", "success");
      handleGlobalRefresh();
    } else {
      showNotification("فشل الحذف، يرجى التحقق من الصلاحيات", "error");
      setIsRefreshing(false);
    }
  };

  const handleExportCSV = () => {
    if (filteredStudents.length === 0) {
      alert("لا يوجد طلاب لتصديرهم بناءً على الفلاتر الحالية.");
      return;
    }

    const headers = ['المعرف', 'الاسم', 'المستوى', 'الأجزاء المحفوظة', 'رصيد XP', 'المركز', 'الجنس', 'جوال ولي الأمر', 'تاريخ الانضمام'];
    const rows = filteredStudents.map(s => [
      s.id, 
      `"${s.name}"`, 
      `"${s.level}"`, 
      s.juzCount, 
      s.points || s.xp || 0, 
      `"${s.centerName}"`, 
      s.gender, 
      `"${s.parentPhone}"`, 
      s.joinDate
    ]);

    const csvContent = "\uFEFF" + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    const filterSuffix = levelFilter !== 'all' ? `_${levelFilter}` : '';
    link.download = `سجل_الطلاب${filterSuffix}_${new Date().toLocaleDateString('ar-SA').replace(/\//g, '-')}.csv`;
    link.click();
    
    postActivityLog({
      adminName: 'النظام الإداري',
      action: `تصدير سجلات (${filteredStudents.length}) طالب (${levelFilter === 'all' ? 'جميع المستويات' : levelFilter})`,
      target: 'مركز التقارير',
      status: 'success',
      timestamp: new Date().toISOString()
    });
  };

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      
      {/* Motivational Bar */}
      <div className={`p-8 rounded-[3rem] border-2 border-dashed relative overflow-hidden transition-all duration-1000 ${isDark ? 'bg-emerald-950/20 border-emerald-800' : 'bg-emerald-50/50 border-emerald-200'}`}>
         <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
         <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
            <div className="w-16 h-16 bg-emerald-600 text-white rounded-2xl flex items-center justify-center shadow-lg shrink-0 animate-bounce-slow">
               <Lightbulb size={32} />
            </div>
            <div className="flex-1 text-center md:text-right">
               <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                  <Sparkles className="text-gold w-4 h-4" />
                  <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">شذرات الإنجاز اليومية</span>
               </div>
               <AnimatePresence mode="wait">
                  <motion.h3 key={quoteIdx} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className={`text-xl md:text-2xl font-black italic tracking-tight leading-relaxed ${isDark ? 'text-white' : 'text-royale'}`}>
                    {MOTIVATIONAL_MESSAGES[quoteIdx]}
                  </motion.h3>
               </AnimatePresence>
            </div>
         </div>
      </div>

      {/* Main Toolbar */}
      <div className={`p-8 md:p-10 rounded-[3rem] border shadow-2xl backdrop-blur-md flex flex-col xl:flex-row justify-between items-center gap-6 ${isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white/80 border-slate-100'}`}>
         <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-[#004953] text-[#D4AF37] rounded-2xl flex items-center justify-center shadow-lg border border-white/5"><Users size={28} /></div>
            <div>
               <h2 className="text-2xl font-black text-royale dark:text-white leading-none">سجلات طلاب الصرح</h2>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">
                 المطابقين: <span className="text-gold font-black">{filteredStudents.length}</span> من {students.length} طالب
               </p>
            </div>
         </div>
         
         <div className="flex flex-col md:flex-row items-center gap-4 w-full xl:w-auto">
             <div className="relative flex-1 xl:w-64 group">
                <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-gold" />
                <input type="text" placeholder="ابحث..." className={`w-full border-2 px-14 py-4 rounded-2xl font-bold text-sm outline-none transition-all ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-100 text-slate-900'}`} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
             </div>

             <div className="relative w-full md:w-48">
                <Filter className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                <select value={levelFilter} onChange={(e) => setLevelFilter(e.target.value as any)} className={`w-full appearance-none border-2 pr-12 pl-10 py-4 rounded-2xl font-bold text-xs outline-none ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-100 text-slate-900'}`}>
                  <option value="all">جميع المستويات</option>
                  {Object.values(Level).map(l => <option key={l} value={l}>{l}</option>)}
                </select>
             </div>
             
             <div className="flex gap-2 w-full md:w-auto">
                {role === 'admin' && (
                  <button onClick={() => setIsAddModalOpen(true)} className="flex-1 md:flex-none bg-[#004953] text-[#D4AF37] px-6 py-4 rounded-2xl font-black text-xs shadow-lg flex items-center justify-center gap-2 hover:scale-105 transition-all">
                    <UserPlus size={18} /> إضافة طالب
                  </button>
                )}
                <button onClick={handleExportCSV} className="flex-1 md:flex-none bg-emerald-600 text-white px-6 py-4 rounded-2xl font-black text-xs shadow-lg flex items-center justify-center gap-2 hover:scale-105 transition-all">
                  <FileSpreadsheet size={18} /> تصدير CSV
                </button>
                <button onClick={handleGlobalRefresh} className={`p-4 rounded-2xl border-2 ${isDark ? 'bg-slate-800 border-slate-700 text-slate-400 hover:text-gold' : 'bg-white border-slate-100 text-royale shadow-sm'}`}>
                  <RefreshCw className={isRefreshing ? 'animate-spin text-gold' : ''} size={20} />
                </button>
             </div>
         </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredStudents.map(student => (
          <motion.div layout key={student.id} onClick={() => setSelectedStudent(student)} className={`group rounded-[3rem] p-8 border-2 shadow-md transition-all duration-500 relative flex flex-col h-full cursor-pointer hover:shadow-2xl hover:-translate-y-2 overflow-hidden ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
               {role === 'admin' && (
                 <button onClick={(e) => handleDelete(e, student)} className="p-3 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all shadow-md"><Trash2 size={16}/></button>
               )}
            </div>
            
            <div className="flex flex-col items-center text-center gap-4 relative z-10">
               <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center font-black text-3xl shadow-xl border-4 ${student.gender === Gender.FEMALE ? 'bg-pink-50 text-pink-700' : 'bg-blue-50 text-blue-700'}`}>
                 {(student.name || '?')[0]}
               </div>
               <h4 className={`text-lg font-black tracking-tight leading-tight ${isDark ? 'text-white' : 'text-royale'}`}>{student.name}</h4>
               <div className="flex gap-2">
                  <span className="text-[10px] bg-gold/10 text-gold px-3 py-1 rounded-full font-black">جزء: {student.juzCount}</span>
                  <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 px-3 py-1 rounded-full font-black">ID: {student.id}</span>
               </div>
               <p className="text-[9px] font-bold text-slate-400 mt-1 uppercase tracking-widest">{student.level}</p>
            </div>
            <div className="mt-auto pt-6 text-center">
               <p className="text-[8px] font-black text-emerald-500 uppercase tracking-[0.2em]">{student.status === 'excelling' ? 'أداء إمبراطوري' : 'طالب نشط'}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[500] flex items-center justify-center p-6 backdrop-blur-2xl bg-black/60">
             <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`w-full max-w-2xl p-10 rounded-[4rem] border-4 border-[#004953] shadow-2xl flex flex-col ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
                <div className="flex justify-between items-center mb-8">
                   <h3 className="text-3xl font-black flex items-center gap-4 text-emerald-600"><UserPlus size={32}/> إضافة سجل طالب جديد</h3>
                   <button onClick={() => setIsAddModalOpen(false)}><X size={28}/></button>
                </div>
                <div className="space-y-6 overflow-y-auto max-h-[60vh] px-4 scrollbar-hide">
                   <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400">الاسم الكامل</label>
                      <input className="w-full p-5 rounded-2xl border-2 outline-none font-bold" value={newStudent.name} onChange={(e) => setNewStudent({...newStudent, name: e.target.value})} />
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                         <label className="text-xs font-black text-slate-400">معرف الدخول (ID)</label>
                         <input className="w-full p-5 rounded-2xl border-2 outline-none font-black text-gold" value={newStudent.id} onChange={(e) => setNewStudent({...newStudent, id: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                         <label className="text-xs font-black text-slate-400">كلمة المرور</label>
                         <input className="w-full p-5 rounded-2xl border-2 outline-none font-bold" value={newStudent.password} onChange={(e) => setNewStudent({...newStudent, password: e.target.value})} />
                      </div>
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                         <label className="text-xs font-black text-slate-400">الجنس</label>
                         <select className="w-full p-5 rounded-2xl border-2 font-bold" value={newStudent.gender} onChange={(e) => setNewStudent({...newStudent, gender: e.target.value})}>
                            <option value="ذكر">ذكر</option>
                            <option value="أنثى">أنثى</option>
                         </select>
                      </div>
                      <div className="space-y-2">
                         <label className="text-xs font-black text-slate-400">رقم جوال ولي الأمر</label>
                         <input className="w-full p-5 rounded-2xl border-2 font-bold" value={newStudent.parentPhone} onChange={(e) => setNewStudent({...newStudent, parentPhone: e.target.value})} />
                      </div>
                   </div>
                </div>
                <button onClick={handleAddStudent} disabled={isAdding} className="w-full mt-10 bg-emerald-600 text-white py-6 rounded-[2rem] font-black text-xl shadow-xl flex items-center justify-center gap-4">
                   {isAdding ? <Loader2 className="animate-spin" /> : <Save size={24}/>} تأكيد الإضافة للسحابة
                </button>
             </motion.div>
          </div>
        )}
      </AnimatePresence>

      {selectedStudent && (
        <StudentDetailsModal student={selectedStudent} isOpen={!!selectedStudent} onClose={() => setSelectedStudent(null)} isDark={isDark} />
      )}
    </div>
  );
};

export default StudentManager;
