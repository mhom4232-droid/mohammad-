
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Compass, Info, ChevronRight, Sparkles, 
  Mic, Volume2, ShieldCheck,
  ChevronLeft, BookOpen, Brain
} from 'lucide-react';

const MAKHAARIJ = [
  { 
    id: 'halq', 
    name: 'الحلق', 
    letters: ['أ', 'هـ', 'ع', 'ح', 'غ', 'خ'], 
    desc: 'مخرج يمتد من أقصى الحلق (مما يلي الصدر) إلى أدناه (مما يلي اللسان). وينقسم لثلاثة مخارج فرعية.',
    color: 'emerald',
    pos: { top: '78%', left: '54%' }
  },
  { 
    id: 'lisan', 
    name: 'اللسان', 
    letters: ['ق', 'ك', 'ج', 'ش', 'ي', 'ض', 'ل', 'ن', 'ر', 'ط', 'د', 'ت', 'ص', 'ز', 'س', 'ظ', 'ذ', 'ث'], 
    desc: 'أوسع المخارج العامة وفيه عشرة مخارج تفصيلية لثمانية عشر حرفاً، ويشمل أقصى ووسط وحافتي وطرف اللسان.',
    color: 'amber',
    pos: { top: '56%', left: '42%' }
  },
  { 
    id: 'shafatan', 
    name: 'الشفتان', 
    letters: ['ف', 'و', 'ب', 'م'], 
    desc: 'مخرج الحروف التي تعتمد على انطباق الشفتين أو اقتراب أحدهما من الآخر.',
    color: 'blue',
    pos: { top: '54%', left: '22%' }
  },
  { 
    id: 'khayshum', 
    name: 'الخيشوم', 
    letters: ['الغنة'], 
    desc: 'هو الفتحة المتصلة من أعلى الأنف إلى الحلق، وهو مخرج صوت الغنة المصاحب لحرفي النون والميم فقط.',
    color: 'purple',
    pos: { top: '38%', left: '38%' }
  }
];

const TajweedAtlas: React.FC<{ isDark?: boolean }> = ({ isDark }) => {
  const [selectedMakhraj, setSelectedMakhraj] = useState(MAKHAARIJ[0]);

  return (
    <div className="space-y-12 py-10 animate-in fade-in duration-1000">
      <div className="text-center max-w-4xl mx-auto space-y-6 px-4">
         <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-3 bg-gold/10 px-6 py-2 rounded-full border border-gold/20 text-gold text-xs font-black uppercase tracking-[0.3em]">
            <Compass className="w-4 h-4" /> أطلس التجويد التفاعلي v4
         </motion.div>
         <h2 className="text-5xl md:text-8xl font-black text-royale dark:text-white leading-tight tracking-tighter">
           رحلة في <span className="text-gold">مخارج الحروف</span>
         </h2>
         <p className="text-slate-500 font-bold text-xl md:text-2xl leading-relaxed max-w-2xl mx-auto">
           دليل بصري وتفاعلي فائق الدقة لإتقان النطق الصحيح. اضغط على الدوائر المتوهجة لاستكشاف المخرج.
         </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-7xl mx-auto px-6">
        {/* Anatomical Map Panel */}
        <div className={`lg:col-span-7 p-10 md:p-16 rounded-[5rem] border-2 shadow-2xl relative overflow-hidden flex flex-col items-center justify-center transition-all duration-500 ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-100'}`}>
           <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/arabesque-thin.png')]"></div>
           <div className="relative w-full max-w-lg aspect-square flex items-center justify-center scale-110">
              <svg viewBox="0 0 200 200" className="w-full h-full opacity-10 dark:opacity-20 absolute inset-0 pointer-events-none fill-current text-slate-400">
                <path d="M50,180 Q40,160 40,130 Q40,100 60,60 Q80,20 120,20 Q160,20 170,60 Q180,100 170,140 Q160,180 140,190 L50,180 Z" />
              </svg>
              {MAKHAARIJ.map((m) => (
                <MakhrajHotspot 
                  key={m.id}
                  active={selectedMakhraj.id === m.id} 
                  top={m.pos.top} 
                  left={m.pos.left} 
                  color={m.color}
                  onClick={() => setSelectedMakhraj(m)} 
                />
              ))}
           </div>
        </div>

        {/* Info & Letters Panel */}
        <div className="lg:col-span-5 space-y-10">
           <AnimatePresence mode="wait">
              <motion.div 
                key={selectedMakhraj.id}
                initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}
                className={`p-10 md:p-14 rounded-[4.5rem] border-2 shadow-2xl relative overflow-hidden flex flex-col h-full ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-50'}`}
              >
                <div className={`absolute top-0 right-0 w-4 h-full ${selectedMakhraj.color === 'emerald' ? 'bg-emerald-500' : selectedMakhraj.color === 'amber' ? 'bg-amber-500' : selectedMakhraj.color === 'blue' ? 'bg-blue-500' : 'bg-purple-500'}`}></div>
                <div className="flex items-center gap-6 mb-10">
                   <div className="w-20 h-20 rounded-[2.2rem] bg-gold/10 flex items-center justify-center shadow-xl border-4 border-white dark:border-slate-800 text-gold">
                      <Compass size={40} />
                   </div>
                   <div>
                      <h3 className="text-4xl font-black text-royale dark:text-white">{selectedMakhraj.name}</h3>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">المخرج الرئيسي {MAKHAARIJ.indexOf(selectedMakhraj) + 1}</p>
                   </div>
                </div>
                <p className="text-slate-500 dark:text-slate-400 font-bold leading-relaxed text-xl mb-12">{selectedMakhraj.desc}</p>
                <div className="space-y-8 flex-1">
                   <div className="flex flex-wrap gap-5">
                      {selectedMakhraj.letters.map((l, i) => (
                        <motion.div key={i} whileHover={{ scale: 1.1, rotate: 5 }} className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-3xl flex items-center justify-center text-4xl font-black shadow-sm border-2 border-transparent hover:border-gold cursor-pointer transition-all">
                          <span className={`${isDark ? 'text-white' : 'text-royale'}`}>{l}</span>
                        </motion.div>
                      ))}
                   </div>
                </div>
                <div className="mt-12 pt-12 border-t dark:border-slate-800 grid grid-cols-2 gap-6">
                   <button className="bg-royale text-gold py-6 rounded-[2rem] font-black text-sm flex items-center justify-center gap-4 shadow-xl hover:scale-105 active:scale-95 transition-all"><Mic size={20} /> سجل تلاوتك</button>
                   <button className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 py-6 rounded-[2rem] font-black text-sm flex items-center justify-center gap-4 hover:bg-gold hover:text-royale transition-all"><Volume2 size={20} /> الأداء المثالي</button>
                </div>
              </motion.div>
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const MakhrajHotspot: React.FC<{active:boolean, top:string, left:string, color:string, onClick:()=>void}> = ({ active, top, left, color, onClick }) => {
  const colorClass = color === 'emerald' ? 'bg-emerald-500 shadow-[0_0_20px_#10b981]' : color === 'amber' ? 'bg-amber-500 shadow-[0_0_20px_#f59e0b]' : color === 'blue' ? 'bg-blue-500 shadow-[0_0_20px_#3b82f6]' : 'bg-purple-500 shadow-[0_0_20px_#a855f7]';
  return (
    <button onClick={onClick} className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white dark:border-slate-800 shadow-2xl transition-all z-20 group ${active ? `w-16 h-16 ${colorClass} scale-110 z-30 ring-8 ring-white/10` : 'w-12 h-12 bg-slate-300 dark:bg-slate-700 hover:scale-125'}`} style={{ top, left }}>
      {active && <motion.div animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className={`absolute inset-0 rounded-full ${colorClass}`} />}
      {active && <Sparkles className="text-white w-6 h-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-xl" />}
    </button>
  );
};

export default TajweedAtlas;
