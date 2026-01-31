
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Save, BookOpen, Star, Mail, Phone, Landmark, ShieldCheck, ShieldAlert, ToggleLeft, ToggleRight, UserCheck, Lock, Eye, EyeOff } from 'lucide-react';
import { Teacher, TeacherPermissions } from '../../types';
import { CENTERS } from '../../constants';

interface Props {
  teacher: Teacher;
  onClose: () => void;
  onSave: (updated: Teacher) => void;
  isDark: boolean;
}

const TeacherEditor: React.FC<Props> = ({ teacher, onClose, onSave, isDark }) => {
  const [showPass, setShowPass] = useState(false);
  const [data, setData] = useState<Teacher>({
    id: teacher.id || `TCH-${Math.floor(Math.random() * 1000)}`,
    name: teacher.name || '',
    password: teacher.password || 'hafiz2025',
    specialization: teacher.specialization || 'تحفيظ وتجويد',
    email: teacher.email || '',
    phone: teacher.phone || '',
    studentCount: teacher.studentCount || 0,
    rating: teacher.rating || 5.0,
    assignedMosque: teacher.assignedMosque || CENTERS[0],
    joinDate: teacher.joinDate || new Date().toISOString(),
    isActive: teacher.isActive !== undefined ? teacher.isActive : true,
    permissions: teacher.permissions || {
      canEditProgress: true,
      canManageAttendance: true,
      canSendBroadcast: false,
      canViewReports: false
    }
  });

  const togglePerm = (key: keyof TeacherPermissions) => {
    setData({
      ...data,
      permissions: { ...data.permissions, [key]: !data.permissions[key] }
    });
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 backdrop-blur-md bg-black/40">
       <motion.div 
         initial={{ scale: 0.9, opacity: 0 }}
         animate={{ scale: 1, opacity: 1 }}
         exit={{ scale: 0.9, opacity: 0 }}
         className={`w-full max-w-5xl rounded-[4rem] shadow-2xl overflow-hidden border-2 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}
       >
          <div className="p-8 bg-[#004953] text-white border-b border-white/5 flex justify-between items-center">
             <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-[#D4AF37] text-[#004953] rounded-2xl flex items-center justify-center shadow-xl rotate-3"><UserCheck size={32}/></div>
                <div>
                   <h3 className="text-2xl font-black">إدارة ملف المحفظ السيادي</h3>
                   <p className="text-[10px] text-emerald-300 font-bold uppercase tracking-widest">معرف الكادر: {data.id}</p>
                </div>
             </div>
             <button onClick={onClose} className="p-4 hover:bg-white/10 rounded-2xl transition-all"><X size={24} /></button>
          </div>

          <div className="p-10 space-y-12 max-h-[75vh] overflow-y-auto scrollbar-hide">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                
                {/* Basic Info Section */}
                <div className="space-y-8">
                   <h4 className="text-xs font-black text-[#D4AF37] uppercase tracking-[0.3em] flex items-center gap-2 border-r-4 border-[#D4AF37] pr-3">البيانات الأساسية</h4>
                   <div className="space-y-6">
                      <InputGroup label="الاسم الرباعي" value={data.name} onChange={(v) => setData({...data, name: v})} isDark={isDark} />
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2 flex items-center gap-2"><Lock size={12}/> كلمة مرور بوابة المعلم</label>
                        <div className="relative">
                          <input 
                            type={showPass ? "text" : "password"} 
                            className={`w-full p-5 rounded-2xl outline-none font-black text-sm border-2 transition-all focus:border-[#D4AF37] ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-100'}`}
                            value={data.password}
                            onChange={(e) => setData({...data, password: e.target.value})}
                          />
                          <button onClick={() => setShowPass(!showPass)} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#D4AF37]">
                            {showPass ? <EyeOff size={18}/> : <Eye size={18}/>}
                          </button>
                        </div>
                      </div>
                      <InputGroup label="التخصص العلمي / السند" value={data.specialization} onChange={(v) => setData({...data, specialization: v})} isDark={isDark} />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                         <InputGroup label="رقم الجوال" value={data.phone} onChange={(v) => setData({...data, phone: v})} isDark={isDark} />
                         <InputGroup label="البريد الإلكتروني" value={data.email} onChange={(v) => setData({...data, email: v})} isDark={isDark} />
                      </div>
                   </div>
                </div>

                {/* Permissions Section */}
                <div className="space-y-8">
                   <h4 className="text-xs font-black text-[#D4AF37] uppercase tracking-[0.3em] flex items-center gap-2 border-r-4 border-[#D4AF37] pr-3">الصلاحيات والارتباط</h4>
                   <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">المسجد المرتبط</label>
                        <select 
                          className={`w-full p-5 rounded-2xl outline-none font-bold text-sm border-2 transition-all focus:border-[#D4AF37] ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-100'}`}
                          value={data.assignedMosque}
                          onChange={(e) => setData({...data, assignedMosque: e.target.value})}
                        >
                           {CENTERS.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>

                      <div className="bg-slate-50 dark:bg-slate-800/40 p-8 rounded-[3rem] border border-slate-100 dark:border-slate-800 space-y-4">
                        <PermissionToggle label="رصد وإدراج الحفظ الجديد" active={data.permissions.canEditProgress} onClick={() => togglePerm('canEditProgress')} />
                        <PermissionToggle label="تسجيل الحضور والغياب" active={data.permissions.canManageAttendance} onClick={() => togglePerm('canManageAttendance')} />
                        <PermissionToggle label="إرسال رسائل جماعية للطلاب" active={data.permissions.canSendBroadcast} onClick={() => togglePerm('canSendBroadcast')} />
                        <PermissionToggle label="الوصول للتقارير والإحصائيات" active={data.permissions.canViewReports} onClick={() => togglePerm('canViewReports')} />
                      </div>
                      
                      <div className="p-6 bg-amber-50 dark:bg-amber-900/10 rounded-2xl flex gap-4 border border-amber-100 dark:border-amber-900/20">
                        <ShieldAlert className="text-amber-500 shrink-0" />
                        <p className="text-[10px] font-bold text-amber-700 leading-relaxed italic">يتم مزامنة هذه الصلاحيات فوراً مع بوابة المحفظ. تأكد من منح الصلاحيات للأشخاص الموثوقين فقط.</p>
                      </div>
                   </div>
                </div>

             </div>
          </div>

          <div className="p-10 bg-slate-50 dark:bg-slate-900/50 border-t dark:border-slate-800 flex gap-6">
             <button onClick={() => onSave(data)} className="flex-[2] bg-[#004953] text-[#D4AF37] py-6 rounded-[2.2rem] font-black text-xl shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4">
                <Save size={24}/> حفظ بيانات الكادر
             </button>
             <button onClick={onClose} className={`flex-1 py-6 rounded-[2.2rem] font-black text-lg transition-all ${isDark ? 'bg-slate-800 text-slate-400' : 'bg-white border text-slate-500'}`}>إلغاء</button>
          </div>
       </motion.div>
    </div>
  );
};

const InputGroup = ({ label, value, onChange, isDark }: any) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">{label}</label>
    <input 
      className={`w-full p-5 rounded-2xl outline-none font-bold text-sm border-2 transition-all focus:border-[#D4AF37] ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-100'}`}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

const PermissionToggle = ({ label, active, onClick }: any) => (
  <button onClick={onClick} className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-white dark:hover:bg-slate-800 transition-all group">
     <span className={`text-xs font-black transition-colors ${active ? 'text-royale dark:text-white' : 'text-slate-400'}`}>{label}</span>
     <div className={`w-12 h-6 rounded-full relative transition-all duration-300 p-1 ${active ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'}`}>
        <div className={`w-4 h-4 bg-white rounded-full transition-all duration-300 ${active ? 'translate-x-6' : 'translate-x-0'}`} />
     </div>
  </button>
);

export default TeacherEditor;
