
import React, { useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell
} from 'recharts';
import { 
  Users, Activity, Target, Crown, Database, Clock, AlertTriangle
} from 'lucide-react';
import { Statistics, Student, Level } from '../types';
import { CENTERS } from '../constants';

interface DashboardProps {
  stats: Statistics;
  students: Student[];
  isDark?: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ stats, students = [], isDark }) => {
  // تصفية البيانات بشكل صارم لمنع الأخطاء البرمجية
  const safeStudents = useMemo(() => 
    Array.isArray(students) ? students.filter(s => s && typeof s === 'object' && s.id) : []
  , [students]);

  const mosqueDistribution = useMemo(() => 
    CENTERS.map(mosque => ({
      name: mosque ? mosque.split(' - ')[0] : "مسجد",
      count: safeStudents.filter(s => s.centerName === mosque).length
    }))
  , [safeStudents]);

  const levelData = useMemo(() => 
    Object.values(Level).map(level => ({
      name: level,
      value: safeStudents.filter(s => s.level === level).length
    })).filter(l => l.value > 0)
  , [safeStudents]);

  const COLORS = ['#b45309', '#0f172a', '#3b82f6', '#10b981', '#f59e0b', '#ec4899'];

  if (safeStudents.length === 0) {
    return (
      <div className={`p-20 text-center rounded-[3rem] border-4 border-dashed ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
         <AlertTriangle size={64} className="mx-auto text-slate-300 mb-6" />
         <p className="text-xl font-black text-slate-400">لا توجد بيانات طلاب لعرضها حالياً</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-1000 pb-10">
      
      <div className={`p-6 rounded-[2.5rem] border flex flex-col md:flex-row items-center justify-between gap-6 ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-100 shadow-sm'}`}>
        <div className="flex items-center gap-4">
           <div className="w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-2xl flex items-center justify-center relative">
              <Database className="w-6 h-6" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900 animate-pulse"></div>
           </div>
           <div>
              <h2 className={`text-xl font-black ${isDark ? 'text-white' : 'text-royale'}`}>مركز القيادة والسيطرة</h2>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">مزامنة سحابية نشطة لـ {safeStudents.length} سجل</p>
           </div>
        </div>
        <div className="flex items-center gap-3">
           <div className={`px-4 py-2 rounded-xl border flex items-center gap-3 ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`}>
              <Clock className="w-4 h-4 text-gold" />
              <span className="text-[10px] font-black text-slate-500">تحديث فوري</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <ExecutiveStatCard icon={<Users />} title="إجمالي المسجلين" value={safeStudents.length.toLocaleString()} sub="طالب" isDark={isDark} />
        <ExecutiveStatCard icon={<Activity />} title="الالتزام العام" value="94%" sub="نسبة الحضور" isDark={isDark} />
        <ExecutiveStatCard icon={<Target />} title="الإنجاز" value={stats.totalKhatmas} sub="ختمة مكتملة" isDark={isDark} />
        <ExecutiveStatCard icon={<Crown />} title="نقاط التميز" value={(stats.totalPoints / 1000).toFixed(1) + 'k'} sub="إجمالي النقاط" isDark={isDark} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className={`lg:col-span-8 p-10 rounded-[3rem] border shadow-2xl transition-all ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-100'}`}>
           <h3 className={`text-2xl font-black mb-10 ${isDark ? 'text-white' : 'text-royale'}`}>توزيع الكثافة الطلابية</h3>
           <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mosqueDistribution}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#1e293b' : '#f1f5f9'} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 9, fontWeight: '900', fill: '#94a3b8'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 9, fontWeight: '900', fill: '#94a3b8'}} />
                  <Tooltip 
                    cursor={{fill: isDark ? '#1e293b' : '#f8fafc', radius: 10}} 
                    contentStyle={{ borderRadius: '1.5rem', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', backgroundColor: isDark ? '#0f172a' : '#fff' }} 
                  />
                  <Bar dataKey="count" fill="#b45309" radius={[8, 8, 8, 8]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
           </div>
        </div>

        <div className={`lg:col-span-4 p-8 rounded-[3rem] border shadow-2xl relative overflow-hidden flex flex-col items-center justify-center text-center ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-royale border-royale'}`}>
            <h3 className="text-xl font-black text-white mb-6 relative z-10">المسارات التعليمية</h3>
            <div className="h-60 w-full relative z-10">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={levelData} cx="50%" cy="50%" innerRadius={60} outerRadius={85} paddingAngle={8} dataKey="value">
                    {levelData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <p className="text-3xl font-black text-gold">{safeStudents.length}</p>
                <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">إجمالي الحفظة</p>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};

const ExecutiveStatCard = ({ icon, title, value, sub, isDark }: any) => (
  <div className={`p-8 rounded-[3rem] border shadow-xl relative overflow-hidden group transition-all duration-500 ${isDark ? 'bg-slate-900 border-slate-800 hover:border-gold/30' : 'bg-white border-slate-100 hover:shadow-slate-200 hover:scale-[1.02]'}`}>
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-500 ${isDark ? 'bg-slate-800 text-gold group-hover:bg-gold group-hover:text-royale' : 'bg-slate-50 text-slate-400 group-hover:bg-royale group-hover:text-gold'}`}>
      {React.cloneElement(icon, { className: 'w-6 h-6' })}
    </div>
    <div className="space-y-1 relative z-10">
      <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">{title}</p>
      <h4 className={`text-3xl font-black tracking-tight ${isDark ? 'text-white' : 'text-royale'}`}>{value}</h4>
      <p className="text-[10px] font-bold text-slate-500">{sub}</p>
    </div>
  </div>
);

export default Dashboard;
