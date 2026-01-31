
import React, { useState, useEffect, useRef } from 'react';
import { Send, User, BrainCircuit, Sparkles, MessageCircle, Clock, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatMessage } from '../../types';
import { fetchAdminChat, postAdminChat } from '../../services/sheetService';

const AdminChat: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const loadChat = async () => {
    const data = await fetchAdminChat();
    if (data) setMessages(data);
  };

  useEffect(() => {
    loadChat();
    const interval = setInterval(loadChat, 10000); // تحديث كل 10 ثوانٍ للتعاون اللحظي
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isSending) return;
    setIsSending(true);
    
    const newMsg: Omit<ChatMessage, 'id'> = {
      senderName: 'مدير النظام',
      text: input.trim(),
      timestamp: new Date().toISOString(),
      role: 'super'
    };

    const success = await postAdminChat(newMsg);
    if (success) {
      setInput('');
      await loadChat();
    }
    setIsSending(false);
  };

  return (
    <div className={`flex flex-col h-[70vh] rounded-[3.5rem] border-2 shadow-2xl overflow-hidden transition-all ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-100'}`}>
      {/* Chat Header */}
      <div className="p-8 bg-[#004953] text-white flex items-center justify-between">
         <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-gold shadow-xl">
               <MessageCircle size={28} />
            </div>
            <div>
               <h3 className="text-2xl font-black">غرفة التنسيق الإداري</h3>
               <p className="text-[10px] font-bold text-emerald-300 uppercase tracking-widest">مساحة خاصة بأعضاء مجلس إدارة الصرح</p>
            </div>
         </div>
         <div className="flex gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-black uppercase text-white/40">تزامن نشط</span>
         </div>
      </div>

      {/* Messages Window */}
      <div className="flex-1 overflow-y-auto p-10 space-y-8 scrollbar-hide bg-[url('https://www.transparenttextures.com/patterns/arabesque-thin.png')] bg-opacity-5">
        <AnimatePresence>
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center opacity-20 gap-4">
               <BrainCircuit size={80} />
               <p className="font-black text-xl italic">ابدأ التنسيق مع زملائك في الإدارة...</p>
            </div>
          ) : (
            messages.map((msg, i) => (
              <motion.div 
                key={msg.id || i} 
                initial={{ opacity: 0, x: -20 }} 
                animate={{ opacity: 1, x: 0 }}
                className={`flex flex-col ${msg.role === 'super' ? 'items-end' : 'items-start'}`}
              >
                <div className={`max-w-[80%] p-6 rounded-[2.2rem] shadow-xl relative ${
                  msg.role === 'super' 
                  ? 'bg-royale text-white rounded-tr-none border-b-4 border-gold' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-tl-none'
                }`}>
                   <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] font-black uppercase text-gold">{msg.senderName}</span>
                      <ShieldCheck size={12} className="text-gold" />
                   </div>
                   <p className="text-sm md:text-lg font-bold leading-relaxed">{msg.text}</p>
                   <div className="mt-3 flex justify-end">
                      <span className="text-[8px] opacity-40 font-black tracking-widest uppercase">
                         {new Date(msg.timestamp).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                   </div>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
        <div ref={scrollRef} />
      </div>

      {/* Input Zone */}
      <div className={`p-8 border-t-2 flex gap-4 items-center ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
         <input 
            type="text" 
            placeholder="اكتب رسالة لزملائك في الإدارة..." 
            className={`flex-1 p-6 rounded-2xl outline-none font-bold text-lg transition-all border-2 focus:border-gold ${isDark ? 'bg-slate-800 text-white' : 'bg-white text-slate-900 shadow-inner'}`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
         />
         <button 
           onClick={handleSend}
           disabled={isSending || !input.trim()}
           className="p-6 bg-[#004953] text-[#D4AF37] rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-30"
         >
            <Send size={24} />
         </button>
      </div>
    </div>
  );
};

export default AdminChat;
