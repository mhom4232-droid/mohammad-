
import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, X, Send, Sparkles, BrainCircuit, 
  Bot, User, Loader2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { askGeneralChatbot } from '../geminiService';

interface Message {
  role: 'user' | 'bot';
  text: string;
}

const FloatingChatbot: React.FC<{ isDark?: boolean }> = ({ isDark }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: 'أهلاً بك في مدرسة محمد ﷺ! أنا مساعدك الذكي، كيف يمكنني إرشادك اليوم؟ ✨' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);
    try {
      const response = await askGeneralChatbot(userText);
      setMessages(prev => [...prev, { role: 'bot', text: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: 'عذراً، حدث خطأ ما.' }]);
    } finally { setIsLoading(false); }
  };

  return (
    <div className="fixed bottom-24 left-6 z-[100] md:bottom-10 md:left-10" dir="rtl">
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className={`w-[90vw] md:w-[400px] h-[550px] mb-6 rounded-[2.5rem] shadow-2xl border flex flex-col overflow-hidden backdrop-blur-xl ${isDark ? 'bg-slate-900/95 border-slate-800' : 'bg-white/95 border-slate-200'}`}>
            <div className="p-6 bg-royale text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gold/20 rounded-xl flex items-center justify-center text-gold"><BrainCircuit size={20} /></div>
                <div><h3 className="font-black text-sm">المساعد الرقمي</h3><p className="text-[10px] text-slate-400">متصل بـ Gemini v3</p></div>
              </div>
              <button onClick={() => setIsOpen(false)}><X size={20}/></button>
            </div>
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                  <div className={`p-4 rounded-2xl text-xs font-bold leading-relaxed ${msg.role === 'user' ? (isDark ? 'bg-slate-800 text-white' : 'bg-slate-50 text-royale') : 'bg-royale text-white'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && <div className="text-center text-[10px] text-gold animate-pulse">المعلم يفكر...</div>}
            </div>
            <div className={`p-6 border-t ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
              <div className="relative">
                <input type="text" placeholder="سؤالك؟" className={`w-full py-4 pr-12 pl-4 rounded-2xl text-xs font-bold outline-none ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-50 border-slate-200'}`} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} />
                <button onClick={handleSend} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gold"><Send size={18} /></button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setIsOpen(!isOpen)} className="w-16 h-16 rounded-full bg-gradient-to-br from-gold to-amber-600 text-royale shadow-2xl flex items-center justify-center border-4 border-white dark:border-slate-900 transition-transform">
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>
    </div>
  );
};

export default FloatingChatbot;
