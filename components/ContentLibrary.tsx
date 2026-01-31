
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Compass, Headphones, Trophy, ArrowRight, Sparkles, BrainCircuit, Scroll } from 'lucide-react';
import TajweedAtlas from './TajweedAtlas';
import AudioLab from './AudioLab';
import Competitions from './Competitions';
import SmartTeacher from './SmartTeacher';
import AITafsir from './AITafsir';

const ContentLibrary: React.FC<{ isDark?: boolean }> = ({ isDark }) => {
  const [activeTool, setActiveTool] = useState<string | null>(null);

  const tools = [
    { id: 'atlas', title: 'أطلس التجويد', desc: 'رحلة بصرية في مخارج الحروف وصفاتها.', icon: <Compass />, color: 'bg-emerald-500' },
    { id: 'audio', title: 'مختبر الصوتيات', desc: 'تسجيلات المعلمين مع تحكم ذكي في السرعة.', icon: <Headphones />, color: 'bg-blue-500' },
    { id: 'tafsir', title: 'مستكشف التدبر', desc: 'اكتشف لطائف الآيات ومعانيها بذكاء Pro.', icon: <Scroll />, color: 'bg-indigo-500' },
    { id: 'quiz', title: 'ميدان التحدي', desc: 'اختبر معلوماتك في علوم القرآن والسيرة.', icon: <Trophy />, color: 'bg-gold' },
    { id: 'teacher', title: 'المعلم الذكي', desc: 'مساعدك الشخصي للإجابة على التساؤلات.', icon: <BrainCircuit />, color: 'bg-royale' },
  ];

  if (activeTool) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <button 
          onClick={() => setActiveTool(null)}
          className="flex items-center gap-3 px-6 py-3 bg-slate-100 dark:bg-slate-800 rounded-2xl font-black text-xs hover:bg-gold hover:text-royale transition-all"
        >
          <ArrowRight size={18} /> العودة للمكتبة
        </button>
        {activeTool === 'atlas' && <TajweedAtlas isDark={isDark} />}
        {activeTool === 'audio' && <AudioLab isDark={isDark} />}
        {activeTool === 'tafsir' && <AITafsir isDark={isDark} />}
        {activeTool === 'quiz' && <Competitions isDark={isDark} />}
        {activeTool === 'teacher' && <SmartTeacher isDark={isDark} />}
      </div>
    );
  }

  return (
    <div className="space-y-12 py-6 animate-in fade-in duration-1000">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h2 className="text-4xl font-black text-royale dark:text-gold flex items-center justify-center gap-4">
          <BookOpen className="w-10 h-10" /> مكتبة الإتقان <Sparkles className="text-gold" />
        </h2>
        <p className="text-slate-500 font-bold">بوابة الطالب للعلوم القرآنية والتقنيات الحديثة</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tools.map((tool) => (
          <button 
            key={tool.id}
            onClick={() => setActiveTool(tool.id)}
            className={`p-10 rounded-[4rem] border-2 shadow-xl text-right group transition-all hover:scale-[1.02] hover:border-gold/30 flex flex-col items-start gap-6 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}
          >
            <div className={`w-20 h-20 rounded-[2.2rem] flex items-center justify-center text-white shadow-2xl transition-all group-hover:rotate-12 ${tool.color}`}>
              {React.cloneElement(tool.icon as any, { size: 40 })}
            </div>
            <div className="space-y-2">
              <h4 className="text-3xl font-black text-royale dark:text-white">{tool.title}</h4>
              <p className="text-slate-400 font-bold leading-relaxed">{tool.desc}</p>
            </div>
            <div className="mt-4 flex items-center gap-2 text-gold font-black text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
              دخول الأداة <ArrowRight size={14} className="rotate-180" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ContentLibrary;
