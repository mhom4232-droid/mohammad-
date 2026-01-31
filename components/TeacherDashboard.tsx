
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, CheckCircle2, UserPlus, Search, 
  Filter, Award, ShieldCheck, MapPin, 
  ClipboardList, Calendar, Zap, MessageSquare,
  TrendingUp, Star, BookOpen, Clock, Activity,
  ChevronLeft, ArrowLeft, Megaphone, Send, X,
  UserCheck, UserX, PhoneOutgoing, StarHalf,
  FileEdit, Save, Loader2, AlertCircle,
  // Fix: Added missing 'MessageCircle' import from 'lucide-react'
  MessageCircle
} from 'lucide-react';
import { Teacher, Student, Gender, Rank } from '../types';
import { audioService } from '../services/audioService';
import { useNotification } from './NotificationSystem';
import { WhatsAppService } from '../services/WhatsAppService';
import { updateStudentInCloud, postActivityLog } from '../services/sheetService';

interface Props {
  teacher: Teacher;
  students: Student[];
  isDark?: boolean;
}

const TeacherDashboard: React.FC<Props> = ({ teacher, students, isDark }) => {
  const { showNotification } = useNotification();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isGrading, setIsGrading] = useState(false);
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [isMarkingAttendance, setIsMarkingAttendance] = useState(false);
  const [gradeData, setGradeData] = useState({ surah: '', verses: 0, mistakes: 0, quality: 5, type: 'حفظ' });
  const [isSaving, setIsSaving] = useState(false);

  const filteredStudents = useMemo(() => {
    return students.filter(s => s && (s.name || '').toLowerCase().includes(searchTerm.toLowerCase()));
  }, [students, searchTerm]);

  const handleOpenGrading = (s: Student) => {
    setSelectedStudent(s);
    setGradeData({ surah: s.currentSurah || 'البقرة', verses: 5, mistakes: 0, quality: 5, type: 'حفظ' });
    setIsGrading(true);
  };

  const submitGrade = async () => {
    if (!selectedStudent) return;
    setIsSaving(true);
    
    // احتساب النقاط بناءً على جودة التلاوة (XP Calculation)
    const basePoints = gradeData.verses * 10;
    const qualityBonus = gradeData.quality * 20;
    const penalty = gradeData.mistakes * 5;
    const totalXp = Math.max(0, basePoints + qualityBonus - penalty);

    const updatedStudent = {
      ...selectedStudent,
      points: (selectedStudent.points || 0) + totalXp,
      xp: (selectedStudent.xp || 0) + totalXp,
      currentSurah: gradeData.surah,
      lastActive: new Date().toLocaleDateString('ar-SA')
    };

    const success = await updateStudentInCloud(updatedStudent);
    if (success) {
      showNotification(`تم رصد إنجاز ${selectedStudent.name} بنجاح (+${totalXp} XP)`, "success");
      audioService.playAchievement();
      setIsGrading(false);
      setSelectedStudent(null);
    } else {
      showNotification("فشل الاتصال بالسحابة، حاول لاحقاً", "error");
    }
    setIsSaving(false);
  };

  return (
    <div className="space-y-10 pb-32 animate-in fade-in duration-700">
      {/* Teacher Stats Header */}
      <div className="bg-[#004953] rounded-[4rem] p-10 md:p-14 text-white relative overflow-hidden border-b-[12px] border-[#D4AF37] shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-[100px] -mr-48 -mt-48"></div>
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-12">
          <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-right">
            <div className="relative group">
               <div className="w-28 h-28 md:w-32 md:h-32 bg-[#D4AF37] text-[#004953] rounded-[2.5rem] flex items-center justify-center font-black text-5xl shadow-xl transition-transform group-hover:rotate-6">
                 {(teacher.name || '?')[0]}
               </div>
               <div className="absolute -bottom-2 -right-2 bg-emerald-500 p-2.5 rounded-xl border-4 border-[#004953] shadow-xl">
                  <ShieldCheck size={20} className="text-white" />
               </div>
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-none">{teacher.name || 'محفظ الصرح'}</h2>
              <div className="flex items-center gap-4 justify-center md:justify-start">
                 <p className="text-emerald-300 font-bold flex items-center gap-2"><MapPin size={16}/> {teacher.assignedMosque || 'مركز التابعين'}</p>
                 <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full"></div>
                 <p className="text-[#D4AF37] font-black text-xs uppercase tracking-widest">{teacher.specialization || 'لجنة السند'}</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 w-full lg:w-auto">
             <div className="bg-white/5 backdrop-blur-xl p-6 rounded-[2.2rem] border border-white/10 text-center shadow-inner">
                <p className="text-[8px] font-black text-emerald-300 uppercase mb-1">الطلاب النشطين</p>
                <p className="text-3xl font-black">{students.length}</p>
             </div>
             <div className="bg-white/5 backdrop-blur-xl p-6 rounded-[2.2rem] border border-white/10 text-center shadow-inner">
                <p className="text-[8px] font-black text-gold uppercase mb-1">تقييمك السحابي</p>
                <p className="text-3xl font-black">4.9</p>
             </div>
          </div>
        </div>
      </div>

      {/* Grid of Students with Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {filteredStudents.map((s) => (
          <motion.div 
            layout
            key={s.id}
            className={`p-10 rounded-[3.5rem] border-2 transition-all hover:shadow-2xl relative group overflow-hidden ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}
          >
             <div className="flex justify-between items-start mb-8">
                <div className={`w-16 h-16 rounded-[1.8rem] flex items-center justify-center font-black text-2xl ${s.gender === Gender.FEMALE ? 'bg-pink-50 text-pink-600' : 'bg-blue-50 text-blue-600'}`}>
                   {s.name[0]}
                </div>
                <div className="flex flex-col items-end">
                   <span className="text-[10px] font-black text-gold uppercase tracking-widest bg-gold/10 px-3 py-1 rounded-full">{s.rank.split(' ')[0]}</span>
                </div>
             </div>
             <h4 className="text-2xl font-black mb-1 truncate">{s.name}</h4>
             <p className="text-xs font-bold text-slate-400 mb-8">آخر ورد: {s.currentSurah}</p>
             
             <div className="grid grid-cols-2 gap-3">
                <button onClick={() => handleOpenGrading(s)} className="bg-[#004953] text-[#D4AF37] py-4 rounded-2xl font-black text-xs flex items-center justify-center gap-2 hover:bg-[#005b67] transition-all">
                   <FileEdit size={16}/> رصد إنجاز
                </button>
                <button onClick={() => WhatsAppService.sendEncouragement(s)} className="bg-emerald-50 text-emerald-600 py-4 rounded-2xl font-black text-xs flex items-center justify-center gap-2 hover:bg-emerald-600 hover:text-white transition-all">
                   <MessageCircle size={16}/> تشجيع
                </button>
             </div>
          </motion.div>
        ))}
      </div>

      {/* Grading Modal */}
      <AnimatePresence>
        {isGrading && selectedStudent && (
          <div className="fixed inset-0 z-[600] flex items-center justify-center p-6 backdrop-blur-2xl bg-black/60">
             <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`w-full max-w-2xl p-10 rounded-[4rem] border-4 border-gold shadow-2xl ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
                <div className="flex justify-between items-center mb-10">
                   <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gold/20 text-gold rounded-2xl flex items-center justify-center"><Award size={32}/></div>
                      <div>
                        <h3 className="text-2xl font-black">تقييم تلاوة الطالب</h3>
                        <p className="text-sm font-bold text-slate-400">{selectedStudent.name}</p>
                      </div>
                   </div>
                   <button onClick={() => setIsGrading(false)} className="p-2 hover:bg-rose-50 text-slate-400 hover:text-rose-500 rounded-xl transition-all"><X/></button>
                </div>

                <div className="space-y-8">
                   <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">السورة / المتن</label>
                         <input className="w-full p-4 rounded-xl border-2 font-bold outline-none focus:border-gold" value={gradeData.surah} onChange={(e) => setGradeData({...gradeData, surah: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">نوع التسميع</label>
                         <select className="w-full p-4 rounded-xl border-2 font-bold outline-none" value={gradeData.type} onChange={(e) => setGradeData({...gradeData, type: e.target.value})}>
                            <option>حفظ</option>
                            <option>مراجعة</option>
                            <option>متن</option>
                         </select>
                      </div>
                   </div>

                   <div className="space-y-4">
                      <div className="flex justify-between text-xs font-black">
                         <span>جودة الإتقان</span>
                         <span className="text-gold">{gradeData.quality}/5</span>
                      </div>
                      <div className="flex justify-between gap-2">
                         {[1,2,3,4,5].map(star => (
                           <button key={star} onClick={() => setGradeData({...gradeData, quality: star})} className={`flex-1 py-4 rounded-xl transition-all border-2 ${gradeData.quality >= star ? 'bg-gold border-gold text-white' : 'border-slate-100 text-slate-300'}`}>
                             <Star size={20} className="mx-auto" fill={gradeData.quality >= star ? "currentColor" : "none"} />
                           </button>
                         ))}
                      </div>
                   </div>

                   <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">عدد الآيات / الصفحات</label>
                         <input type="number" className="w-full p-4 rounded-xl border-2 font-black text-xl" value={gradeData.verses} onChange={(e) => setGradeData({...gradeData, verses: Number(e.target.value)})} />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-rose-400 uppercase tracking-widest">عدد الأخطاء</label>
                         <input type="number" className="w-full p-4 rounded-xl border-2 font-black text-xl text-rose-500" value={gradeData.mistakes} onChange={(e) => setGradeData({...gradeData, mistakes: Number(e.target.value)})} />
                      </div>
                   </div>

                   <button 
                    onClick={submitGrade} 
                    disabled={isSaving}
                    className="w-full py-6 bg-[#004953] text-[#D4AF37] rounded-[2rem] font-black text-xl shadow-2xl flex items-center justify-center gap-4 hover:scale-[1.02] transition-all"
                   >
                      {isSaving ? <Loader2 className="animate-spin" /> : <Save size={24}/>} اعتماد التقييم ونشر النقاط
                   </button>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TeacherDashboard;
