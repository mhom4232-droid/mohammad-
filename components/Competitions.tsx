
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, BookOpen, Star, ShieldCheck, Heart, Zap, Flame, 
  ArrowRight, ArrowLeft, RotateCcw, Sparkles, ChevronLeft,
  Timer, Award, Target, CheckCircle2, XCircle, Brain, Play
} from 'lucide-react';
import { QUIZ_DATABASE } from '../quizData';
import { CompetitionCategory, QuizQuestion } from '../types';
import confetti from 'canvas-confetti';
import { audioService } from '../services/audioService';

const CATEGORIES = [
  { id: 'quran', title: 'علوم القرآن', icon: <BookOpen />, gradient: 'from-emerald-500 to-teal-700', desc: 'إعجاز الآيات وتاريخ المصحف' },
  { id: 'prophets', title: 'قصص الأنبياء', icon: <Sparkles />, gradient: 'from-blue-500 to-indigo-700', desc: 'حياة الرسل ومعجزاتهم' },
  { id: 'sirah', title: 'السيرة النبوية', icon: <Star />, gradient: 'from-amber-500 to-orange-700', desc: 'حياة الحبيب المصطفى ﷺ' },
  { id: 'sahaba', title: 'سير الصحابة', icon: <ShieldCheck />, gradient: 'from-indigo-500 to-violet-700', desc: 'جيل النصر والتمكين' },
];

const DIFFICULTY_LEVELS = [
  { id: 'easy', title: 'مستوى الأشبال', desc: 'للمبتدئين (30 ثانية)', points: 10, time: 30, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20', icon: <Heart size={24} /> },
  { id: 'medium', title: 'مستوى الفرسان', desc: 'للمجتهدين (20 ثانية)', points: 25, time: 20, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20', icon: <Zap size={24} /> },
  { id: 'hard', title: 'مستوى العلماء', desc: 'للمتقنين (10 ثوانٍ)', points: 50, time: 10, color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-900/20', icon: <Trophy size={24} /> },
];

const Competitions: React.FC<{ isDark?: boolean }> = ({ isDark }) => {
  const [gameState, setGameState] = useState<'category' | 'difficulty' | 'playing' | 'result'>('category');
  const [selectedCategory, setSelectedCategory] = useState<CompetitionCategory | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<any>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [userAnswers, setUserAnswers] = useState<{question: string, correct: boolean}[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const startQuiz = useCallback((difficulty: any) => {
    const filtered = QUIZ_DATABASE.filter(q => q.category === selectedCategory && q.difficulty === difficulty.id);
    const shuffled = [...filtered].sort(() => 0.5 - Math.random()).slice(0, 5); 
    
    setQuestions(shuffled.length > 0 ? shuffled : QUIZ_DATABASE.filter(q => q.category === selectedCategory).slice(0, 5));
    setSelectedDifficulty(difficulty);
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setUserAnswers([]);
    setIsAnswered(false);
    setSelectedOption(null);
    setGameState('playing');
    setTimeLeft(difficulty.time);
  }, [selectedCategory]);

  const handleRetry = () => {
    if (selectedDifficulty) startQuiz(selectedDifficulty);
  };

  useEffect(() => {
    let timer: any;
    if (gameState === 'playing' && timeLeft > 0 && !isAnswered) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0 && gameState === 'playing' && !isAnswered) {
      handleAnswer(-1);
    }
    return () => clearInterval(timer);
  }, [timeLeft, gameState, isAnswered]);

  const handleAnswer = (optionIdx: number) => {
    if (isAnswered) return;
    setIsAnswered(true);
    setSelectedOption(optionIdx);

    const currentQ = questions[currentIndex];
    const isCorrect = optionIdx === currentQ.correctAnswer;

    if (isCorrect) {
      audioService.playSuccess();
      setScore(s => s + selectedDifficulty.points + (Math.floor(streak / 2) * 5));
      setStreak(st => st + 1);
    } else {
      audioService.playSoftError();
      setStreak(0);
    }

    setUserAnswers(prev => [...prev, { question: currentQ.question, correct: isCorrect }]);

    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setIsAnswered(false);
        setSelectedOption(null);
        setTimeLeft(selectedDifficulty.time);
      } else {
        setGameState('result');
        audioService.playAchievement();
        if (score > 50) confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
      }
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 quran-font">
      <AnimatePresence mode="wait">
        {gameState === 'category' && (
          <motion.div key="cat" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-6xl font-black text-royale dark:text-gold">ميادين التحدي</h2>
              <p className="text-slate-500 font-bold">اختر الميدان وأثبت جدارتك في علوم الوحي.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {CATEGORIES.map((cat) => (
                <button key={cat.id} onClick={() => { setSelectedCategory(cat.id as any); setGameState('difficulty'); }} className={`p-10 rounded-[3.5rem] border-2 shadow-xl hover:scale-105 transition-all flex flex-col items-center text-center group ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
                  <div className={`w-20 h-20 rounded-[2rem] bg-gradient-to-br ${cat.gradient} flex items-center justify-center text-white mb-6`}>{cat.icon}</div>
                  <h3 className="text-2xl font-black mb-2">{cat.title}</h3>
                  <p className="text-xs text-slate-400">{cat.desc}</p>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {gameState === 'playing' && (
          <motion.div key="play" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-4xl mx-auto space-y-10">
            <div className="flex justify-between items-center bg-white dark:bg-slate-900 p-6 rounded-[2rem] shadow-xl border">
               <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-full border-4 flex items-center justify-center ${timeLeft < 5 ? 'border-rose-500 text-rose-500 animate-pulse' : 'border-gold text-gold'}`}>
                    <span className="text-xl font-black">{timeLeft}</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase">السؤال {currentIndex + 1} / {questions.length}</p>
                    <p className="font-black text-royale dark:text-gold">{selectedDifficulty.title}</p>
                  </div>
               </div>
               {streak > 1 && <div className="bg-orange-500 text-white px-6 py-2 rounded-full flex items-center gap-2 animate-bounce"><Flame size={16}/> {streak} تتابع</div>}
            </div>

            <div className={`p-12 md:p-20 rounded-[4rem] border-2 shadow-2xl relative overflow-hidden text-center ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-50'}`}>
               <h2 className="text-3xl md:text-5xl font-black text-royale dark:text-white leading-tight mb-16">{questions[currentIndex]?.question}</h2>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {questions[currentIndex]?.options.map((opt, i) => (
                    <button key={i} onClick={() => handleAnswer(i)} disabled={isAnswered} className={`p-8 rounded-[2.5rem] border-2 font-black text-lg transition-all text-right relative overflow-hidden ${isAnswered ? (i === questions[currentIndex].correctAnswer ? 'bg-emerald-500 text-white border-emerald-500' : (selectedOption === i ? 'bg-rose-500 text-white border-rose-500' : 'opacity-40')) : 'bg-slate-50 dark:bg-slate-800 hover:border-gold shadow-sm'}`}>
                      {opt}
                    </button>
                  ))}
               </div>
            </div>
          </motion.div>
        )}

        {gameState === 'result' && (
          <motion.div key="res" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto text-center space-y-10">
            <div className="w-48 h-48 bg-gold/10 rounded-[4rem] flex items-center justify-center mx-auto shadow-inner"><Trophy size={100} className="text-gold" /></div>
            <h2 className="text-5xl font-black text-royale dark:text-gold">انتهت الجولة!</h2>
            <p className="text-2xl font-bold text-slate-500">مجموع نقاطك المحققة: <span className="text-emerald-500">{score} XP</span></p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <button onClick={handleRetry} className="bg-royale text-gold py-6 rounded-[2rem] font-black text-xl shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-4"><RotateCcw size={24}/> إعادة التحدي</button>
               <button onClick={() => setGameState('category')} className="bg-slate-100 dark:bg-slate-800 text-slate-500 py-6 rounded-[2rem] font-black text-xl hover:bg-gold hover:text-royale transition-all">العودة للميادين</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Competitions;
