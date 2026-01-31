
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Star, History, User, MapPin, Globe, CheckCircle2 } from 'lucide-react';
import { Student } from '../../types';

const QuranicPassport: React.FC<{ student: Student; isDark: boolean }> = ({ student, isDark }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-32 animate-in fade-in duration-1000">
      {/* Passport Cover / Header */}
      <div className="bg-[#004953] p-12 md:p-20 rounded-[4rem] text-[#D4AF37] relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,73,83,0.5)] border-b-[15px] border-[#D4AF37]">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-[100px] -mr-48 -mt-48"></div>
        <div className="relative z-10 flex flex-col items-center text-center space-y-8">
           <div className="w-32 h-32 border-4 border-[#D4AF37] rounded-full flex items-center justify-center p-2 shadow-2xl">
              <div className="w-full h-full bg-[#D4AF37] rounded-full flex items-center justify-center text-[#004953]">
                 <Globe size={64} className="animate-pulse" />
              </div>
           </div>
           <div>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">جواز السفر القرآني</h2>
              <p className="text-white/60 font-bold tracking-[0.4em] text-xs mt-2 uppercase">Sovereign Quranic Passport</p>
           </div>
           <div className="w-full h-px bg-white/10"></div>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full">
              <PassportInfo label="الاسم الكامل" value={student.name || 'طالب الصرح'} />
              <PassportInfo label="رقم الهوية" value={student.id || 'N/A'} />
              <PassportInfo label="تاريخ الإصدار" value={student.joinDate || '2024/01/01'} />
              <PassportInfo label="الرتبة السيادية" value={student.rank} />
           </div>
        </div>
      </div>

      {/* Stamps Grid */}
      <div className="space-y-8">
         <h3 className="text-2xl font-black flex items-center gap-3 px-4"><ShieldCheck className="text-emerald-500"/> تأشيرات إتمام الأجزاء (Stamps)</h3>
         <div className="grid grid-cols-2 md:grid-cols-5 gap-6 px-4">
            {[...Array(30)].map((_, i) => {
              const isCompleted = (student.juzCount || 0) > i;
              return (
                <div key={i} className={`aspect-square rounded-[2.5rem] border-4 flex flex-col items-center justify-center relative transition-all duration-700 ${
                  isCompleted 
                  ? 'bg-gold/10 border-gold shadow-xl rotate-3 scale-105' 
                  : 'bg-slate-100 dark:bg-slate-800 border-dashed border-slate-200 dark:border-slate-700 opacity-40'
                }`}>
                  <span className="text-[10px] font-black text-slate-400 absolute top-4">الجزء</span>
                  <span className={`text-4xl font-black ${isCompleted ? 'text-gold' : 'text-slate-300'}`}>{i + 1}</span>
                  {isCompleted && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-2 rounded-xl border-4 border-white dark:border-slate-900 shadow-lg">
                      <CheckCircle2 size={16} />
                    </motion.div>
                  )}
                  {isCompleted && <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')] opacity-10"></div>}
                </div>
              );
            })}
         </div>
      </div>
    </div>
  );
};

const PassportInfo = ({ label, value }: any) => (
  <div className="text-right space-y-1">
    <p className="text-[8px] font-black text-white/40 uppercase tracking-widest">{label}</p>
    <p className="text-sm font-bold text-white truncate">{value}</p>
  </div>
);

export default QuranicPassport;
