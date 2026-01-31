
import React, { useState } from 'react';
import { X, Save, User, Hash, MapPin, Award, ShieldCheck, Phone, BookOpen, Crown, Zap, Lock } from 'lucide-react';
import { Student, Rank, Level, Gender } from '../../types';
import { CENTERS } from '../../constants';

interface Props {
  student: Student;
  onClose: () => void;
  onSave: (updated: Student) => void;
  isDark: boolean;
}

const StudentEditor: React.FC<Props> = ({ student, onClose, onSave, isDark }) => {
  const [data, setData] = useState<Student>({...student});

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-md bg-black/40">
       <div className={`w-full max-w-4xl rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden border-2 animate-in zoom-in-95 duration-300 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
          <div className="p-8 border-b dark:border-slate-800 flex justify-between items-center bg-[#004953] text-white">
             <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gold rounded-2xl flex items-center justify-center text-royale shadow-xl rotate-3"><User size={28}/></div>
                <div>
                   <h3 className="text-2xl font-black">تعديل سجل "بطل القرآن"</h3>
                   <p className="text-[10px] text-emerald-300 font-bold uppercase tracking-widest">المعرف السحابي: {student.id}</p>
                </div>
             </div>
             <button onClick={onClose} className="p-3 hover:bg-white/10 rounded-xl transition-all"><X size={24} /></button>
          </div>

          <div className="p-10 space-y-12 max-h-[70vh] overflow-y-auto scrollbar-hide">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                
                <div className="space-y-8">
                   <h4 className="text-xs font-black text-gold uppercase tracking-[0.3em] flex items-center gap-2 border-r-4 border-gold pr-3">المعلومات الشخصية</h4>
                   <div className="space-y-6">
                      <InputGroup label="الاسم الرباعي" value={data.name} onChange={(v) => setData({...data, name: v})} isDark={isDark} />
                      <div className="grid grid-cols-2 gap-4">
                        <InputGroup label="رقم الجوال" value={data.parentPhone} onChange={(v) => setData({...data, parentPhone: v})} isDark={isDark} />
                        <InputGroup label="كلمة المرور" value={data.password || ''} onChange={(v) => setData({...data, password: v})} isDark={isDark} icon={<Lock size={12}/>} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">المسجد / الفرع</label>
                        <select 
                          className={`w-full p-5 rounded-2xl outline-none font-bold text-sm border-2 transition-all focus:border-gold ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-100'}`}
                          value={data.centerName}
                          onChange={(e) => setData({...data, centerName: e.target.value})}
                        >
                           {CENTERS.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                   </div>
                </div>

                <div className="space-y-8">
                   <h4 className="text-xs font-black text-gold uppercase tracking-[0.3em] flex items-center gap-2 border-r-4 border-gold pr-3">المستوى والمنجزات</h4>
                   <div className="bg-slate-50 dark:bg-slate-800/40 p-8 rounded-[3rem] border border-slate-100 dark:border-slate-800 space-y-8">
                      <div className="grid grid-cols-2 gap-6">
                         <div className="space-y-2">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">عدد الأجزاء</label>
                           <input type="number" value={data.juzCount} onChange={(e) => setData({...data, juzCount: Number(e.target.value)})} className="w-full bg-transparent font-black text-3xl text-blue-500 outline-none" />
                         </div>
                         <div className="space-y-2">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">رصيد XP</label>
                           <input type="number" value={data.xp} onChange={(e) => setData({...data, xp: Number(e.target.value)})} className="w-full bg-transparent font-black text-3xl text-gold outline-none" />
                         </div>
                      </div>
                      <div className="space-y-4 pt-6 border-t dark:border-slate-700">
                         <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">رتبة الشرف</label>
                            <select 
                              className={`w-full p-5 rounded-2xl outline-none font-bold text-sm border-2 transition-all focus:border-gold ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-100'}`}
                              value={data.rank}
                              onChange={(e) => setData({...data, rank: e.target.value as Rank})}
                            >
                               {Object.values(Rank).map(r => <option key={r} value={r}>{r}</option>)}
                            </select>
                         </div>
                      </div>
                   </div>
                </div>

             </div>
          </div>

          <div className="p-10 bg-slate-50 dark:bg-slate-950/50 border-t dark:border-slate-800 flex gap-6">
             <button onClick={() => onSave(data)} className="flex-[2] bg-[#004953] text-[#D4AF37] py-6 rounded-[2.2rem] font-black text-xl shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4">
                <Save size={24}/> حفظ وتوثيق السجل
             </button>
             <button onClick={onClose} className={`flex-1 py-6 rounded-[2.2rem] font-black text-lg transition-all ${isDark ? 'bg-slate-800 text-slate-400' : 'bg-white border text-slate-500'}`}>إلغاء</button>
          </div>
       </div>
    </div>
  );
};

const InputGroup = ({ label, value, onChange, isDark, icon }: any) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2 flex items-center gap-2">{icon} {label}</label>
    <input 
      className={`w-full p-5 rounded-2xl outline-none font-bold text-sm border-2 transition-all focus:border-gold ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-100'}`}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

export default StudentEditor;
