
import React, { useState, useEffect, useRef } from 'react';
import { Mic, StopCircle, Waves, BrainCircuit, ShieldCheck, Volume2, Info, Sparkles } from 'lucide-react';
import { connectLiveTajweed } from '../../geminiService';

const LiveTajweedTester: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [feedback, setFeedback] = useState('جاهز للاستماع لتلاوتك العطرة...');
  const sessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  const startSession = async () => {
    setIsConnecting(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      
      const sessionPromise = connectLiveTajweed({
        onopen: () => {
          setIsActive(true);
          setIsConnecting(false);
          setFeedback('ابدأ التلاوة الآن، أنا معك...');
          
          const source = audioContextRef.current!.createMediaStreamSource(stream);
          const processor = audioContextRef.current!.createScriptProcessor(4096, 1, 1);
          
          processor.onaudioprocess = (e) => {
            const inputData = e.inputBuffer.getChannelData(0);
            const pcmData = new Int16Array(inputData.length);
            for (let i = 0; i < inputData.length; i++) pcmData[i] = inputData[i] * 32768;
            
            sessionPromise.then(session => {
              session.sendRealtimeInput({
                media: {
                  data: btoa(String.fromCharCode(...new Uint8Array(pcmData.buffer))),
                  mimeType: 'audio/pcm;rate=16000'
                }
              });
            });
          };
          
          source.connect(processor);
          processor.connect(audioContextRef.current!.destination);
        },
        onmessage: (msg: any) => {
          if (msg.serverContent?.modelTurn?.parts?.[0]?.text) {
            setFeedback(msg.serverContent.modelTurn.parts[0].text);
          }
        },
        onerror: () => stopSession(),
        onclose: () => stopSession()
      });
      
      sessionRef.current = await sessionPromise;
    } catch (err) {
      setFeedback('تعذر الوصول للميكروفون، يرجى تفعيل الصلاحيات.');
      setIsConnecting(false);
    }
  };

  const stopSession = () => {
    setIsActive(false);
    if (sessionRef.current) sessionRef.current.close();
    if (audioContextRef.current) audioContextRef.current.close();
    setFeedback('انتهت الجلسة. تقبل الله منك.');
  };

  return (
    <div className={`p-10 rounded-[4rem] border-2 shadow-2xl relative overflow-hidden transition-all duration-700 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[100px] -mr-48 -mt-48 animate-pulse"></div>
      
      <div className="relative z-10 flex flex-col items-center text-center gap-8">
        <div className="w-24 h-24 bg-royale text-gold rounded-[2.5rem] flex items-center justify-center shadow-2xl ring-8 ring-gold/10">
          <BrainCircuit size={48} className={isActive ? 'animate-pulse' : ''} />
        </div>
        
        <div className="space-y-2">
          <h3 className="text-3xl font-black text-royale dark:text-gold tracking-tight">مختبر التسميع الحي</h3>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">تقنية Gemini Live لتصحيح الأحكام</p>
        </div>

        <div className={`w-full max-w-2xl p-8 rounded-[3rem] border-2 transition-all ${isActive ? 'bg-gold/5 border-gold shadow-gold/20' : 'bg-slate-50 dark:bg-slate-800/50 border-transparent'}`}>
           <p className="text-lg md:text-2xl font-black text-royale dark:text-white leading-relaxed italic">"{feedback}"</p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <button 
            onClick={isActive ? stopSession : startSession}
            disabled={isConnecting}
            className={`w-32 h-32 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-105 active:scale-95 ${isActive ? 'bg-rose-500 text-white' : 'bg-gold text-royale'}`}
          >
            {isConnecting ? <Waves className="animate-spin" size={40} /> : isActive ? <StopCircle size={48} /> : <Mic size={48} />}
          </button>
          <p className={`font-black text-xs uppercase tracking-widest ${isActive ? 'text-rose-500' : 'text-slate-400'}`}>
            {isConnecting ? 'جاري الربط بالسحابة...' : isActive ? 'اضغط للإنهاء' : 'اضغط للبدء بالتسميع'}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 w-full max-w-lg mt-6">
           <InfoCard icon={<ShieldCheck size={16}/>} label="دقة عالية" color="text-emerald-500" />
           <InfoCard icon={<Volume2 size={16}/>} label="صوت نقي" color="text-blue-500" />
           <InfoCard icon={<Sparkles size={16}/>} label="ذكاء Pro" color="text-gold" />
        </div>
      </div>
    </div>
  );
};

const InfoCard = ({ icon, label, color }: any) => (
  <div className="p-3 bg-white/5 rounded-2xl border border-white/10 flex flex-col items-center gap-1">
     <span className={color}>{icon}</span>
     <span className="text-[8px] font-black text-slate-500 uppercase">{label}</span>
  </div>
);

export default LiveTajweedTester;
