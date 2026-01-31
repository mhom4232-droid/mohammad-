
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Sparkles, Search, Languages, Lightbulb, 
  Compass, Loader2, Scroll, Copy, Share2, Check, RotateCcw 
} from 'lucide-react';
import { exploreTafsir } from '../geminiService';

const AITafsir: React.FC<{ isDark?: boolean }> = ({ isDark }) => {
  const [verse, setVerse] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleExplore = async () => {
    if (!verse.trim() || isLoading) return;
    setIsLoading(true);
    setResult(null);
    const analysis = await exploreTafsir(verse);
    setResult(analysis || 'لم نتمكن من تحليل الآية حالياً.');
    setIsLoading(false);
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleShare = async () => {
    if (!result) return;
    const shareData = {
      title: 'تفسير آية من مدرسة محمد ﷺ',
      text: `تفسير الآية: ${verse}\n\n${result}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        handleCopy();
        alert('تم نسخ النص للمشاركة (خاصية المشاركة غير مدعومة في متصفحك)');
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  const PRESETS = ["يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ", "إِنَّ مَعَ الْعُسْرِ يُسْرًا", "قُلْ هُوَ اللَّهُ أَحَدٌ"];

  return (
    <div className="space-y-12 py-10 animate-in fade-in duration-1000">
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-3 bg-indigo-500/10 px-6 py-2 rounded-full border border-indigo-500/20 text-indigo-500 text-xs font-black uppercase tracking-[0.3em]">
          <Scroll className="w-4 h-4" /> آفاق التدبر الرقمية
        </div>
        <h2 className={`text-5xl md:text-6xl font-black ${isDark ? 'text-white' : 'text-royale'}`}>مستكشف <span className="text-gold">التفسير والتدبر</span></h2>
        <p className="text-slate-500 font-bold text-xl leading-relaxed">
          اكتب أي آية قرآنية لتغوص في أعماق معانيها ولطائفها اللغوية بذكاء اصطناعي متبحر.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        <div className={`p-8 md:p-12 rounded-[3.5rem] border shadow-2xl relative overflow-hidden ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 relative">
              <BookOpen className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 w-6 h-6" />
              <input 
                value={verse}
                onChange={(e) => setVerse(e.target.value)}
                placeholder="اكتب الآية هنا..."
                className={`w-full pr-16 pl-6 py-6 rounded-3xl font-black text-lg outline-none transition-all border-2 ${isDark ? 'bg-slate-800 border-slate-700 text-white focus:border-gold' : 'bg-slate-50 border-slate-100 focus:border-gold shadow-inner'}`}
              />
            </div>
            <button 
              onClick={handleExplore}
              disabled={isLoading || !verse.trim()}
              className="bg-royale text-gold px-12 py-6 rounded-3xl font-black shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="animate-spin" /> : <Compass />}
              استكشاف المعنى
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 justify-center">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">أمثلة مقترحة:</span>
            {PRESETS.map((p, i) => (
              <button key={i} onClick={() => setVerse(p)} className="text-[10px] font-bold bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-xl text-slate-500 hover:text-gold transition-colors">{p}...</button>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {result && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-10 md:p-16 rounded-[4rem] border shadow-2xl relative overflow-hidden leading-[1.8] text-right ${isDark ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-[#fffcf4] border-gold/10 text-royale shadow-amber-200/20'}`}
            >
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Scroll size={200} />
              </div>
              <div className="flex items-center justify-between mb-10 border-b border-gold/20 pb-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gold text-royale rounded-2xl flex items-center justify-center shadow-lg">
                    <Lightbulb size={32} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-black tracking-tight">فتح من الله في تدبر الآية</h4>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">تحليل المعاني واللطائف</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                   <button 
                     onClick={handleCopy}
                     className={`p-4 rounded-2xl transition-all shadow-md flex items-center gap-2 font-black text-xs ${isCopied ? 'bg-emerald-500 text-white' : 'bg-white dark:bg-slate-800 text-gold border border-gold/20'}`}
                   >
                     {isCopied ? <Check size={18} /> : <Copy size={18} />}
                     <span className="hidden md:inline">{isCopied ? 'تم النسخ' : 'نسخ النص'}</span>
                   </button>
                   <button 
                     onClick={handleShare}
                     className="p-4 rounded-2xl bg-royale text-gold transition-all shadow-md flex items-center gap-2 font-black text-xs hover:scale-105"
                   >
                     <Share2 size={18} />
                     <span className="hidden md:inline">مشاركة</span>
                   </button>
                </div>
              </div>

              <div className="whitespace-pre-wrap font-bold text-lg md:text-xl relative z-10">
                {result}
              </div>

              <div className="mt-12 pt-8 border-t border-gold/10 flex justify-center">
                <button 
                  onClick={() => { setVerse(''); setResult(null); }} 
                  className="flex items-center gap-2 text-gold font-black text-sm hover:underline underline-offset-8 transition-all"
                >
                  <RotateCcw size={18} /> استكشاف آية أخرى
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AITafsir;
