
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap, Map as MapIcon, Users, Clock, Globe, Sparkles, ShieldCheck } from 'lucide-react';

const GazaRadar: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const [activePoints, setActivePoints] = useState([
    { id: 1, x: '30%', y: '40%', name: 'حلقة الشيخ ناهض', students: 15 },
    { id: 2, x: '60%', y: '20%', name: 'حلقة التابعين المركزية', students: 45 },
    { id: 3, x: '45%', y: '70%', name: 'حلقة بنات النصيرات', students: 20 },
  ]);

  return (
    <div className={`p-10 rounded-[4rem] border shadow-2xl relative overflow-hidden ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
      <div className="flex justify-between items-center mb-10">
         <div>
            <h3 className="text-3xl font-black text-royale dark:text-gold tracking-tight">رادار "نور غزة"</h3>
            <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">تغطية مباشرة لحلقات المخيم الجديد</p>
         </div>
         <div className="flex gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-500 rounded-xl border border-emerald-500/20">
               <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
               <span className="text-[10px] font-black">٨٢ حلقة نشطة الآن</span>
            </div>
         </div>
      </div>

      <div className="relative aspect-[16/9] bg-[#001a1a] rounded-[3rem] overflow-hidden border-4 border-[#004953] group">
         {/* Grid Effect */}
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
         <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
            <div className="w-[80%] h-[80%] border border-emerald-500 rounded-full"></div>
            <div className="w-[60%] h-[60%] border border-emerald-500 rounded-full absolute"></div>
            <div className="w-[40%] h-[40%] border border-emerald-500 rounded-full absolute"></div>
         </div>

         {/* Pulsing Scan Effect */}
         <motion.div 
           animate={{ rotate: 360 }} 
           transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
           className="absolute top-1/2 left-1/2 w-[150%] h-[2px] bg-gradient-to-r from-transparent via-emerald-500 to-transparent -translate-x-1/2 -translate-y-1/2 z-0"
         />

         {/* Radar Points */}
         {activePoints.map(point => (
            <div 
              key={point.id}
              className="absolute cursor-help group/point"
              style={{ left: point.x, top: point.y }}
            >
               <div className="w-4 h-4 bg-gold rounded-full shadow-[0_0_20px_#d4af37] animate-pulse"></div>
               <div className="absolute bottom-6 right-1/2 translate-x-1/2 bg-royale/90 backdrop-blur-md text-white p-4 rounded-2xl border border-gold/30 shadow-2xl opacity-0 group-hover/point:opacity-100 transition-opacity whitespace-nowrap z-10">
                  <p className="font-black text-sm text-gold">{point.name}</p>
                  <p className="text-[10px] font-bold mt-1 flex items-center gap-2"><Users size={12}/> {point.students} طالب مسجل دخول الآن</p>
               </div>
            </div>
         ))}

         <div className="absolute bottom-8 right-8 text-white/30 text-[8px] font-black uppercase tracking-[0.5em]">
            Central Command Sector: Nuseirat_Block_C
         </div>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
         <RadarStat label="إجمالي الحضور اللحظي" value="1,240" icon={<Users className="text-blue-500"/>} />
         <RadarStat label="صفحات تُتلى الآن" value="+480" icon={<Zap className="text-gold"/>} />
         <RadarStat label="معدل الإتقان العام" value="96.4%" icon={<ShieldCheck className="text-emerald-500"/>} />
      </div>
    </div>
  );
};

const RadarStat = ({ label, value, icon }: any) => (
  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 flex items-center gap-5">
    <div className="w-12 h-12 bg-white dark:bg-slate-900 rounded-xl flex items-center justify-center shadow-sm">{icon}</div>
    <div>
       <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
       <p className="text-xl font-black dark:text-white">{value}</p>
    </div>
  </div>
);

export default GazaRadar;
