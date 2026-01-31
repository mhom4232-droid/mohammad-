
import React, { useState } from 'react';
import { 
  Play, Pause, RotateCcw, Volume2, FastForward, 
  Rewind, BookOpen, User, Music, Headphones,
  Share2, Heart, Clock
} from 'lucide-react';

const RECITATIONS = [
  { id: '1', title: 'سورة الفاتحة - تعليمي', teacher: 'الشيخ ناهض العصار', duration: '0:45', url: '#' },
  { id: '2', title: 'أوائل البقرة - مرتل', teacher: 'الشيخ محمد العصار', duration: '5:30', url: '#' },
  { id: '3', title: 'تحفة الأطفال - متن', teacher: 'الأستاذ إياد عاشور', duration: '12:00', url: '#' },
];

const AudioLab: React.FC<{ isDark?: boolean }> = ({ isDark }) => {
  const [activeAudio, setActiveAudio] = useState(RECITATIONS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1.0);

  return (
    <div className="space-y-12 py-10 animate-in fade-in duration-1000">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-6 px-4">
         <div className="inline-flex items-center gap-3 bg-emerald-500/10 px-6 py-2 rounded-full border border-emerald-500/20 text-emerald-500 text-xs font-black uppercase tracking-[0.3em]"><Headphones className="w-4 h-4" /> مختبر الصوتيات التعليمي</div>
         <h2 className="text-5xl md:text-6xl font-black text-royale dark:text-white leading-tight">تلقّ القرآن <span className="text-gold">من شيوخك</span></h2>
         <p className="text-slate-500 font-bold text-xl">تسجيلات خاصة بمعلمي المركز، مصممة خصيصاً للمساعدة في الحفظ والإتقان.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Playlist Panel */}
        <div className="lg:col-span-4 space-y-6">
           <h4 className="text-xl font-black flex items-center gap-3 px-4">
              <BookOpen className="text-gold" /> قائمة التسجيلات
           </h4>
           <div className="space-y-4">
              {RECITATIONS.map(r => (
                <button 
                  key={r.id}
                  onClick={() => setActiveAudio(r)}
                  className={`w-full p-6 rounded-[2rem] border transition-all text-right flex items-center gap-6 group ${
                    activeAudio.id === r.id 
                    ? 'bg-royale border-gold shadow-xl' 
                    : `bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:border-gold/30 shadow-sm`
                  }`}
                >
                   <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                     activeAudio.id === r.id ? 'bg-gold text-royale' : 'bg-slate-50 dark:bg-slate-800 text-slate-400'
                   }`}>
                      {activeAudio.id === r.id && isPlaying ? <div className="flex gap-1 items-end h-4"><div className="w-1 bg-royale animate-bounce h-full"></div><div className="w-1 bg-royale animate-bounce h-2 [animation-delay:0.1s]"></div><div className="w-1 bg-royale animate-bounce h-3 [animation-delay:0.2s]"></div></div> : <Play size={20} />}
                   </div>
                   <div className="flex-1 overflow-hidden">
                      <p className={`font-black text-sm truncate ${activeAudio.id === r.id ? 'text-white' : 'text-royale dark:text-white'}`}>{r.title}</p>
                      <p className={`text-[10px] font-bold ${activeAudio.id === r.id ? 'text-gold' : 'text-slate-400'}`}>{r.teacher}</p>
                   </div>
                   <span className="text-[10px] font-black text-slate-400">{r.duration}</span>
                </button>
              ))}
           </div>
        </div>

        {/* Master Player Panel */}
        <div className="lg:col-span-8">
           <div className={`p-12 md:p-20 rounded-[4rem] border shadow-2xl relative overflow-hidden flex flex-col items-center justify-center text-center ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px] -mr-32 -mt-32"></div>
              
              <div className="w-32 h-32 md:w-48 md:h-48 bg-royale rounded-[3rem] flex items-center justify-center text-gold shadow-2xl mb-12 relative group">
                 <Music size={80} className="group-hover:scale-110 transition-transform" />
                 <div className="absolute inset-0 border-[8px] border-gold/20 rounded-[3rem] animate-ping opacity-20"></div>
              </div>

              <div className="space-y-4 mb-12">
                 <h3 className="text-3xl md:text-5xl font-black tracking-tight">{activeAudio.title}</h3>
                 <div className="flex items-center justify-center gap-3">
                    <User className="text-gold w-4 h-4" />
                    <p className="text-lg font-bold text-slate-500">{activeAudio.teacher}</p>
                 </div>
              </div>

              {/* Advanced Controls */}
              <div className="w-full max-w-xl space-y-10">
                 {/* Progress Bar */}
                 <div className="space-y-2">
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
                       <div className="w-[35%] h-full bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                    </div>
                    <div className="flex justify-between text-[10px] font-black text-slate-400 tracking-widest">
                       <span>01:15</span>
                       <span>{activeAudio.duration}</span>
                    </div>
                 </div>

                 {/* Playback Controls */}
                 <div className="flex items-center justify-center gap-10">
                    <button className="text-slate-300 hover:text-gold transition-colors"><Rewind size={24} /></button>
                    <button 
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-24 h-24 bg-gold text-royale rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
                    >
                       {isPlaying ? <Pause size={40} fill="currentColor" /> : <Play size={40} fill="currentColor" className="mr-2" />}
                    </button>
                    <button className="text-slate-300 hover:text-gold transition-colors"><FastForward size={24} /></button>
                 </div>

                 {/* Talaqqi Speed Control */}
                 <div className="flex flex-col items-center gap-4 pt-8 border-t border-slate-100 dark:border-slate-800">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2">
                       <Clock size={12} /> سرعة التلقي (Talaqqi Mode)
                    </p>
                    <div className="flex bg-slate-100 dark:bg-slate-800 p-2 rounded-2xl gap-2">
                       {[0.5, 0.75, 1.0, 1.25, 1.5].map(rate => (
                         <button 
                           key={rate}
                           onClick={() => setPlaybackRate(rate)}
                           className={`px-4 py-2 rounded-xl text-[10px] font-black transition-all ${playbackRate === rate ? 'bg-white dark:bg-slate-700 text-gold shadow-md' : 'text-slate-500'}`}
                         >
                           {rate}x
                         </button>
                       ))}
                    </div>
                 </div>
              </div>

              {/* Footer Actions */}
              <div className="mt-16 flex gap-6">
                 <button className="flex items-center gap-2 text-xs font-black text-slate-400 hover:text-rose-500 transition-colors">
                    <Heart size={18} /> تفضيل
                 </button>
                 <button className="flex items-center gap-2 text-xs font-black text-slate-400 hover:text-gold transition-colors">
                    <Share2 size={18} /> مشاركة الورد
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AudioLab;
