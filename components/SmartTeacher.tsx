
import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, Zap, BookOpen, MessageSquare, User, Sparkles, 
  BrainCircuit, Mic, RotateCcw, Volume2, Info, ChevronDown, Waves, StopCircle
} from 'lucide-react';
import { askSmartTeacher } from '../geminiService';

interface SmartTeacherProps {
  isDark?: boolean;
}

type Difficulty = 'easy' | 'medium' | 'hard';

const SmartTeacher: React.FC<SmartTeacherProps> = ({ isDark }) => {
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string, timestamp: string}[]>([
    {
      role: 'bot', 
      text: 'بني ريحانة القرآن، أنا معلمك المربي. اضغط على الميكروفون وأسمعني قراءتك العطرة لأوجهك وأرشدك في علم التجويد.',
      timestamp: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg = input.trim();
    const time = new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg, timestamp: time }]);
    setIsLoading(true);
    const response = await askSmartTeacher(userMsg, difficulty);
    setMessages(prev => [...prev, { role: 'bot', text: response, timestamp: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }) }]);
    setIsLoading(false);
  };

  const toggleRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      // Simulate voice capture
      setTimeout(() => {
        setIsRecording(false);
        setInput("حلل قراءتي لسورة الفاتحة من حيث مخارج الحروف الشجرية");
      }, 3000);
    } else {
      setIsRecording(false);
    }
  };

  return (
    <div className={`h-[80vh] md:h-[calc(100vh-180px)] flex flex-col rounded-[3rem] border-2 shadow-2xl overflow-hidden relative max-w-5xl mx-auto transition-all duration-700 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
      
      {/* Imperial Header */}
      <div className={`p-6 md:p-8 flex items-center justify-between relative overflow-hidden ${isDark ? 'bg-slate-900 border-b border-slate-800' : 'bg-royale text-white'}`}>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-[100px] -mr-48 -mt-48 animate-pulse"></div>
        <div className="flex items-center gap-6 relative z-10">
          <div className="relative">
            <div className={`w-16 h-16 md:w-20 md:h-20 rounded-[1.8rem] flex items-center justify-center shadow-2xl transition-all duration-500 ${isLoading ? 'bg-gold animate-pulse' : 'bg-gradient-to-br from-gold to-amber-600'}`}>
              <BrainCircuit className="text-royale w-8 h-8 md:w-10 md:h-10" />
            </div>
          </div>
          <div>
            <h3 className="font-black text-xl md:text-2xl tracking-tight">المعلم المربي الذكي</h3>
            <div className="flex items-center gap-3 mt-1">
              <span className={`w-2 h-2 rounded-full ${isLoading ? 'bg-gold animate-pulse' : 'bg-emerald-500'}`}></span>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{isLoading ? 'يتم التحليل بعمق...' : 'مستعد للاستماع'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Audio Visualizer Simulator */}
      <div className={`h-24 w-full flex items-center justify-center gap-1 overflow-hidden transition-all duration-500 ${isRecording ? 'bg-gold/5 h-32 opacity-100' : 'h-0 opacity-0'}`}>
        {[...Array(40)].map((_, i) => (
          <div key={i} className="w-1 bg-gold rounded-full transition-all duration-200" style={{
            height: isRecording ? `${20 + Math.random() * 60}%` : '4px',
            transitionDelay: `${i * 10}ms`
          }}></div>
        ))}
      </div>

      {/* Messages Area */}
      <div className={`flex-1 overflow-y-auto p-6 md:p-12 space-y-8 scrollbar-hide ${isDark ? 'bg-slate-900/40' : 'bg-slate-50/20'}`}>
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'} animate-in fade-in slide-in-from-bottom-4 duration-500`}>
            <div className={`max-w-[85%] md:max-w-[70%] group relative ${msg.role === 'user' ? 'order-1' : 'order-2'}`}>
              <div className={`p-6 md:p-8 rounded-[2.5rem] shadow-xl relative border-2 transition-all ${
                msg.role === 'user' 
                ? (isDark ? 'bg-slate-800 text-slate-100 border-slate-700 rounded-tr-none' : 'bg-white text-royale rounded-tr-none border-slate-50 shadow-slate-200/40') 
                : (isDark ? 'bg-slate-900/60 text-white rounded-tl-none border-gold/20' : 'bg-royale text-white rounded-tl-none border-royale shadow-2xl')
              }`}>
                <div className="text-sm md:text-lg font-bold leading-[1.8] whitespace-pre-wrap">{msg.text}</div>
                <div className={`text-[8px] font-black mt-4 uppercase tracking-widest opacity-50`}>{msg.timestamp}</div>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-end animate-pulse">
            <div className="p-8 rounded-[3rem] bg-gold/10 border-2 border-gold/20 text-gold font-black">جاري تحليل بياناتك...</div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input Zone */}
      <div className={`p-6 md:p-10 border-t-2 flex gap-4 md:gap-6 items-center relative z-20 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-50'}`}>
         <button 
           onClick={toggleRecording}
           className={`p-6 rounded-full shadow-2xl transition-all hover:scale-110 active:scale-90 ${isRecording ? 'bg-rose-500 text-white animate-pulse' : 'bg-gold text-royale'}`}
         >
           {isRecording ? <StopCircle size={28} /> : <Mic size={28} />}
         </button>
         
         <div className="flex-1 relative">
           <input 
            type="text" 
            placeholder="اكتب سؤالك أو استفسارك هنا..."
            className={`w-full border-2 px-10 py-5 md:py-8 rounded-[2.5rem] outline-none font-black text-sm md:text-xl transition-all focus:border-gold/30 ${
              isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-100'
            }`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
           />
         </div>
         
         <button 
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className="p-6 md:p-8 bg-royale text-gold rounded-[2.2rem] shadow-2xl hover:scale-105 active:scale-95 transition-all disabled:opacity-30"
         >
            <Send size={24} />
         </button>
      </div>
    </div>
  );
};

export default SmartTeacher;
