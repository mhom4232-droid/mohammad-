
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, Sun, BookOpen, Heart, Sparkles, Zap, Flame, Trophy, RefreshCw, Calendar, RotateCcw
} from 'lucide-react';
import { audioService } from '../../services/audioService';
import { postActivityLog } from '../../services/sheetService';
import confetti from 'canvas-confetti';

interface Task {
  id: number;
  text: string;
  category: 'quran' | 'worship' | 'study';
  done: boolean;
  points: number;
  icon: React.ReactNode;
}

const DailyWard: React.FC<{ isDark?: boolean; studentName?: string }> = ({ isDark, studentName }) => {
  const initialTasks: Task[] = [
    { id: 1, text: 'حفظ الورد الجديد المقرر', category: 'quran', done: false, points: 100, icon: <BookOpen size={18}/> },
    { id: 2, text: 'مراجعة الماضي القريب', category: 'quran', done: false, points: 50, icon: <RefreshCw size={18}/> },
    { id: 3, text: 'صلاة الفجر في المسجد', category: 'worship', done: false, points: 150, icon: <Sun size={18}/> },
    { id: 4, text: 'أذكار الصباح والمساء', category: 'worship', done: false, points: 40, icon: <Heart size={18}/> },
    { id: 5, text: 'قراءة تفسير آية', category: 'study', done: false, points: 60, icon: <Sparkles size={18}/> },
  ];

  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [totalEarned, setTotalEarned] = useState(0);
  const completedCount = tasks.filter(t => t.done).length;
  const progress = (completedCount / tasks.length) * 100;

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id && !t.done) {
        audioService.playSuccess();
        setTotalEarned(curr => curr + t.points);
        return { ...t, done: true };
      }
      return t;
    }));
  };

  const restartDay = () => {
    setTasks(initialTasks);
    setTotalEarned(0);
    audioService.playAchievement();
  };

  useEffect(() => {
    if (progress === 100) {
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#D4AF37', '#004953'] });
      audioService.playAchievement();
      // تسجيل نشاط في السحابة عند التميز
      postActivityLog({
        adminName: studentName || 'طالب متميز',
        action: 'إتمام الورد اليومي كاملاً',
        target: 'سجل التميز',
        timestamp: new Date().toISOString(),
        status: 'success'
      });
    }
  }, [progress, studentName]);

  return (
    <div className="space-y-8">
      <div className={`p-10 rounded-[3.5rem] border-2 shadow-2xl relative overflow-hidden transition-all duration-500 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
        <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[100px]"></div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 relative z-10">
           <div className="flex items-center gap-5">
              <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-[1.8rem] flex items-center justify-center shadow-inner">
                 <Calendar size={32} />
              </div>
              <div>
                 <h3 className="text-2xl font-black text-royale dark:text-white leading-none">جدول الوفاء اليومي</h3>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">مزامنة سحابية نشطة</p>
              </div>
           </div>
           <div className="flex items-center gap-3">
              {progress === 100 && (
                <button 
                  onClick={restartDay}
                  className="p-4 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-2xl hover:text-gold transition-all flex items-center gap-2 font-black text-[10px] uppercase tracking-widest"
                >
                  <RotateCcw size={14}/> إعادة الضبط
                </button>
              )}
              <div className="bg-gold/10 px-8 py-4 rounded-2xl border border-gold/20 flex items-center gap-3">
                <Zap size={20} className="text-gold fill-gold" />
                <div className="text-right">
                  <p className="text-[8px] font-black text-gold uppercase tracking-widest leading-none">إجمالي نقاط اليوم</p>
                  <p className="text-2xl font-black text-royale dark:text-gold leading-none mt-1">+{totalEarned}</p>
                </div>
              </div>
           </div>
        </div>

        <div className="space-y-4 mb-12 relative z-10">
           <div className="flex justify-between items-end px-2">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">معدل الإنجاز</p>
              <p className="text-3xl font-black text-emerald-500 tracking-tighter">{Math.round(progress)}%</p>
           </div>
           <div className="w-full h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-1 border border-slate-200 dark:border-slate-700 shadow-inner">
              <motion.div 
                initial={{ width: 0 }} 
                animate={{ width: `${progress}%` }} 
                className="h-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-emerald-300 rounded-full" 
              />
           </div>
        </div>

        <div className="space-y-4 relative z-10">
          <AnimatePresence>
            {tasks.map((task) => (
              <motion.button 
                layout
                key={task.id} 
                onClick={() => toggleTask(task.id)} 
                className={`w-full p-6 rounded-[1.8rem] border-2 flex items-center justify-between transition-all group ${
                  task.done 
                  ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/40 opacity-70 cursor-default' 
                  : 'bg-white dark:bg-slate-800/40 border-transparent hover:border-gold shadow-sm hover:shadow-xl'
                }`}
              >
                <div className="flex items-center gap-5">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                    task.done ? 'bg-emerald-500 text-white shadow-emerald-200' : 'bg-slate-50 dark:bg-slate-800 text-slate-300 group-hover:bg-gold/10 group-hover:text-gold'
                  }`}>
                    {task.done ? <CheckCircle2 size={24} /> : task.icon}
                  </div>
                  <div className="text-right">
                    <span className={`block font-black text-sm md:text-lg transition-all ${task.done ? 'line-through text-slate-400' : 'text-royale dark:text-white'}`}>{task.text}</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{task.category}</span>
                  </div>
                </div>
                {!task.done && (
                  <div className="bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl border border-slate-100 dark:border-slate-700 flex items-center gap-2">
                    <Zap size={12} className="text-gold fill-gold"/>
                    <span className="text-xs font-black text-royale dark:text-white">+{task.points}</span>
                  </div>
                )}
                {task.done && <Trophy size={20} className="text-gold animate-bounce" />}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        {progress === 100 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mt-12 p-8 bg-gold/10 rounded-[2.5rem] border-2 border-dashed border-gold text-center space-y-3">
             <Flame className="text-orange-500 w-12 h-12 mx-auto animate-pulse" />
             <h4 className="text-xl font-black text-royale dark:text-gold">يوم إمبراطوري بامتياز!</h4>
             <p className="text-slate-500 font-bold text-sm mb-4">تم توثيق إنجازاتك في سحابة الصرح.</p>
             <button onClick={restartDay} className="mx-auto flex items-center gap-2 bg-royale text-gold px-8 py-3 rounded-2xl font-black text-xs hover:scale-105 transition-all shadow-xl">
                <RotateCcw size={14}/> تكرار المراجعة والمهام
             </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default DailyWard;
