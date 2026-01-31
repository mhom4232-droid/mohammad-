
import React, { useState } from 'react';
import { 
  FileDown, FileSpreadsheet, Users, Trophy, 
  TrendingUp, Calendar, Download, Filter,
  CheckCircle2, Loader2, ScrollText, PieChart
} from 'lucide-react';
import { Student } from '../../types';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

const ReportCenter: React.FC<{ students: Student[]; isDark: boolean }> = ({ students, isDark }) => {
  const [isExporting, setIsExporting] = useState(false);

  const exportStudentList = async () => {
    setIsExporting(true);
    // محاكاة استخراج البيانات
    setTimeout(() => {
      alert("تم تجهيز كشف الطلاب (1000+ طالب). جاري التحميل بصيغة Excel...");
      setIsExporting(false);
    }, 2000);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className={`p-10 rounded-[3.5rem] border shadow-2xl flex flex-col lg:flex-row justify-between items-center gap-10 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
        <div className="text-right space-y-4">
           <h3 className="text-3xl font-black flex items-center gap-4 text-emerald-600">
              <ScrollText /> مركز التقارير السيادية
           </h3>
           <p className="text-slate-400 font-bold max-w-xl">استخراج كافة البيانات الإحصائية، كشوف الحضور، وتقارير المنجزات بضغطة زر واحدة.</p>
        </div>
        <div className="flex gap-4">
           <button onClick={exportStudentList} disabled={isExporting} className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-black text-xs shadow-xl flex items-center gap-3 hover:scale-105 transition-all disabled:opacity-50">
              {isExporting ? <Loader2 className="animate-spin" size={18}/> : <FileSpreadsheet size={18}/>} استخراج كشف الطلاب
           </button>
           <button className="bg-royale text-gold px-8 py-4 rounded-2xl font-black text-xs shadow-xl flex items-center gap-3 hover:scale-105 transition-all border border-gold/20">
              <FileDown size={18}/> تقرير الأداء الشهري
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
         <ReportStatCard title="طلاب غزة النشطين" value={students.length} sub="طالب مسجل" icon={<Users/>} color="text-blue-500" isDark={isDark} />
         <ReportStatCard title="ختمات مكتملة" value={students.filter(s => s.juzCount >= 30).length} sub="في كافة الفروع" icon={<Trophy/>} color="text-gold" isDark={isDark} />
         <ReportStatCard title="معدل الحفظ اليومي" value="4.8" sub="صفحة/يوم" icon={<TrendingUp/>} color="text-emerald-500" isDark={isDark} />
         <ReportStatCard title="سجلات الحضور" value="+12k" sub="سجل سحابي" icon={<Calendar/>} color="text-indigo-500" isDark={isDark} />
      </div>

      <div className={`p-10 rounded-[3.5rem] border shadow-xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
         <h4 className="text-xl font-black mb-8 flex items-center gap-4"><PieChart className="text-gold"/> توزيع الطلاب حسب المسجد</h4>
         <div className="space-y-6">
            {['مسجد التابعين', 'جامع معاذ بن جبل', 'مركز عائشة'].map((mosque, i) => (
              <div key={i} className="space-y-2">
                 <div className="flex justify-between font-black text-xs uppercase tracking-widest text-slate-400">
                    <span>{mosque}</span>
                    <span>{35 - i * 5}%</span>
                 </div>
                 <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${i === 0 ? 'bg-gold' : i === 1 ? 'bg-emerald-500' : 'bg-blue-500'}`} style={{ width: `${35 - i * 5}%` }}></div>
                 </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};

const ReportStatCard = ({ title, value, sub, icon, color, isDark }: any) => (
  <div className={`p-8 rounded-[3rem] border transition-all ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-50'}`}>
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-slate-50 dark:bg-slate-800 shadow-inner ${color}`}>{icon}</div>
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{title}</p>
    <h4 className="text-3xl font-black leading-none">{value}</h4>
    <p className="text-[10px] font-bold text-slate-500 mt-2">{sub}</p>
  </div>
);

export default ReportCenter;
