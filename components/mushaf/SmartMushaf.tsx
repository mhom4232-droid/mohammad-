
import React, { useState } from 'react';
import { 
  BookOpen, Maximize2, Minimize2, Type, 
  PlayCircle, Info, Bookmark, Sun, Moon,
  Sparkles, ChevronRight, ChevronLeft, Search,
  CheckCircle2, Save, Loader2, Trophy
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { updateStudentMemorization } from '../../services/sheetService';
import { audioService } from '../../services/audioService';
import { useNotification } from '../NotificationSystem';

interface MushafTheme {
  id: string;
  name: string;
  bg: string;
  text: string;
  accent: string;
  border: string;
}

const THEMES: MushafTheme[] = [
  { id: 'royal', name: 'ملكي', bg: 'bg-[#f8f4e8]', text: 'text-[#2c2c2c]', accent: 'text-gold', border: 'border-gold/30' },
  { id: 'emerald', name: 'زمردي', bg: 'bg-[#002b22]', text: 'text-emerald-50', accent: 'text-gold', border: 'border-emerald-800' },
  { id: 'classic', name: 'كلاسيك', bg: 'bg-white', text: 'text-slate-900', accent: 'text-royale', border: 'border-slate-200' },
];

const SmartMushaf: React.FC<{ isDark: boolean; studentId?: string }> = ({ isDark, studentId }) => {
  const { showNotification } = useNotification();
  const [theme, setTheme] = useState(THEMES[0]);
  const [fontSize, setFontSize] = useState(28);
  const [focusMode, setFocusMode] = useState(false);
  const [selectedAyah, setSelectedAyah] = useState<number | null>(null);
  const [markedVerses, setMarkedVerses] = useState<number[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const verses = [
    { id: 1, text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", number: 1 },
    { id: 2, text: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", number: 2 },
    { id: 3, text: "الرَّحْمَٰنِ الرَّحِيمِ", number: 3 },
    { id: 4, text: "مَالِكِ يَوْمِ الدِّينِ", number: 4 },
    { id: 5, text: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", number: 5 },
    { id: 6, text: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", number: 6 },
    { id: 7, text: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", number: 7 },
  ];

  const handleMarkAsMemorized = () => {
    if (selectedAyah && !markedVerses.includes(selectedAyah)) {
      setMarkedVerses(prev => [...prev, selectedAyah]);
      audioService.playSuccess();
      setSelectedAyah(null);
    }
  };

  const handleSaveProgress = async () => {
    if (markedVerses.length === 0 || !studentId) return;
    setIsSaving(true);
    const success = await updateStudentMemorization(studentId, "الفاتحة", markedVerses.length);
    if (success) {
      showNotification(`تم تسجيل حفظ ${markedVerses.length} آيات بنجاح!`, "success");
      audioService.playAchievement();
      setMarkedVerses([]);
    } else {
      showNotification("تعذر الاتصال بالسحابة حالياً", "error");
    }
    setIsSaving(false);
  };

  return (
    <div className={`flex flex-col h-[85vh] rounded-[4rem] overflow-hidden border-2 transition-all duration-700 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] ${theme.border}`}>
      
      {/* Top Controls Bar */}
      {!focusMode && (
        <div className="p-8 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-6 z-20">
          <div className="flex items-center gap-5">
            <div className="bg-royale rounded-2xl p-4 shadow-xl border border-gold/20 text-gold group hover:rotate-6 transition-transform">
              <BookOpen size={28} />
            </div>
            <div>
              <h3 className="font-black text-2xl text-royale dark:text-white quran-font">سورة الفاتحة</h3>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em] mt-1">الجزء الأول • الصفحة ١</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {markedVerses.length > 0 && (
              <button 
                onClick={handleSaveProgress}
                disabled={isSaving}
                className="bg-emerald-600 text-white px-6 py-3 rounded-2xl font-black text-xs shadow-xl flex items-center gap-3 hover:scale-105 transition-all"
              >
                {isSaving ? <Loader2 className="animate-spin" size={14}/> : <Save size={14}/>}
                حفظ الإنجاز ({markedVerses.length})
              </button>
            )}
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
              {THEMES.map(t => (
                <button 
                  key={t.id}
                  onClick={() => setTheme(t)}
                  className={`px-5 py-2 rounded-xl text-[10px] font-black transition-all ${theme.id === t.id ? 'bg-white dark:bg-slate-700 shadow-md text-gold' : 'text-slate-400 hover:text-gold'}`}
                >
                  {t.name}
                </button>
              ))}
            </div>
            <button onClick={() => setFontSize(prev => Math.min(prev + 2, 60))} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl hover:bg-gold/10 hover:text-gold transition-all"><Type size={20} /></button>
            <button onClick={() => setFocusMode(true)} className="p-4 bg-royale text-gold rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all"><Maximize2 size={20} /></button>
          </div>
        </div>
      )}

      {/* Main Mushaf Page */}
      <div className={`flex-1 overflow-y-auto p-12 md:p-24 relative ${theme.bg} ${theme.text} transition-colors duration-700 scrollbar-hide`}>
        
        {/* Decorative Arabesque Corners */}
        <div className="absolute top-0 right-0 w-64 h-64 border-t-[40px] border-r-[40px] border-gold/5 rounded-bl-[100%] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 border-b-[40px] border-l-[40px] border-gold/5 rounded-tr-[100%] pointer-events-none"></div>

        {focusMode && (
          <motion.button 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setFocusMode(false)}
            className="fixed top-10 left-10 p-5 bg-royale text-gold rounded-3xl shadow-2xl z-50 hover:scale-110 active:scale-90 transition-all border border-gold/20"
          >
            <Minimize2 size={24} />
          </motion.button>
        )}

        <div 
          className="max-w-5xl mx-auto text-center leading-[3.2] quran-font relative z-10"
          style={{ fontSize: `${fontSize}px` }}
        >
          {verses.map((ayah) => {
            const isMarked = markedVerses.includes(ayah.id);
            return (
              <motion.span 
                key={ayah.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedAyah(ayah.id)}
                className={`inline-block cursor-pointer px-4 rounded-3xl transition-all duration-500 relative group ${selectedAyah === ayah.id ? 'bg-gold/20 ring-4 ring-gold/10' : 'hover:bg-gold/5'} ${isMarked ? 'text-emerald-600 dark:text-emerald-400 font-bold' : ''}`}
              >
                {ayah.text} 
                <span className={`inline-flex items-center justify-center w-10 h-10 rounded-full border-2 ${theme.border} text-[14px] mx-3 font-sans opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all ${isMarked ? 'bg-emerald-500 border-emerald-500 text-white opacity-100' : ''}`}>
                  {isMarked ? <CheckCircle2 size={12}/> : ayah.number}
                </span>
              </motion.span>
            );
          })}
        </div>

        {/* Floating Verse Options */}
        <AnimatePresence>
          {selectedAyah && (
            <motion.div 
              initial={{ y: 100, opacity: 0, x: '-50%' }}
              animate={{ y: 0, opacity: 1, x: '-50%' }}
              exit={{ y: 50, opacity: 0, x: '-50%' }}
              className="fixed bottom-12 left-1/2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl border-2 border-gold/30 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.5)] p-6 rounded-[3rem] flex items-center gap-8 z-[100]"
            >
              <VerseAction onClick={handleMarkAsMemorized} icon={<CheckCircle2 />} label="تم الحفظ" color="text-emerald-500" />
              <VerseAction icon={<PlayCircle />} label="تلاوة" />
              <VerseAction icon={<Info />} label="تفسير" />
              <VerseAction icon={<Bookmark />} label="تثبيت" />
              <div className="w-px h-12 bg-slate-100 dark:bg-slate-800"></div>
              <button 
                onClick={() => setSelectedAyah(null)}
                className="w-12 h-12 bg-rose-500 text-white rounded-full flex items-center justify-center shadow-lg hover:rotate-90 transition-all"
              >✕</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const VerseAction = ({ icon, label, onClick, color }: { icon: any, label: string, onClick?: () => void, color?: string }) => (
  <button onClick={onClick} className="flex flex-col items-center gap-2 group">
    <div className={`w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center transition-all shadow-sm ${color || 'text-slate-400 group-hover:bg-gold group-hover:text-royale'}`}>
      {React.cloneElement(icon, { size: 24 })}
    </div>
    <span className={`text-[10px] font-black uppercase tracking-widest ${color || 'text-slate-400 group-hover:text-gold'}`}>{label}</span>
  </button>
);

export default SmartMushaf;
