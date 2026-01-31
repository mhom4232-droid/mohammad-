
import React, { useState, useEffect, useMemo } from 'react';
import { Clock, Moon, Sun, CloudMoon, CloudSun, Sunrise, Hourglass, BellRing, MapPin } from 'lucide-react';
import { PrayerService, PrayerTime } from '../services/PrayerService';

const PrayerTimes: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const prayers = useMemo(() => PrayerService.getGazaPrayers(), []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getPrayerDate = (timeStr: string) => {
    const [hours, minutes] = timeStr.split(':').map(Number);
    const d = new Date();
    d.setHours(hours, minutes, 0, 0);
    return d;
  };

  const { nextEvent, timeRemaining, activeIndex, isIqamahMode } = useMemo(() => {
    const now = currentTime.getTime();
    let next = null;
    let activeIdx = -1;
    let iqamahMode = false;

    // تحديد الصلاة الحالية
    for (let i = 0; i < prayers.length; i++) {
      const pTime = getPrayerDate(prayers[i].time).getTime();
      if (now >= pTime) activeIdx = i;
    }

    // التحقق مما إذا كنا في وقت "انتظار الإقامة" للصلاة الحالية
    if (activeIdx !== -1 && prayers[activeIdx].iqamahOffset > 0) {
      const iqamahTime = getPrayerDate(PrayerService.getIqamahTime(prayers[activeIdx].time, prayers[activeIdx].iqamahOffset)).getTime();
      if (now < iqamahTime) {
        return { 
          nextEvent: { ...prayers[activeIdx], name: `إقامة ${prayers[activeIdx].name}`, time: PrayerService.getIqamahTime(prayers[activeIdx].time, prayers[activeIdx].iqamahOffset) }, 
          timeRemaining: iqamahTime - now, 
          activeIndex: activeIdx,
          isIqamahMode: true 
        };
      }
    }

    // البحث عن الصلاة التالية
    for (let i = 0; i < prayers.length; i++) {
      const pTime = getPrayerDate(prayers[i].time).getTime();
      if (pTime > now) {
        next = prayers[i];
        break;
      }
    }

    if (!next) {
      next = prayers[0];
      const tomorrowFajr = getPrayerDate(prayers[0].time);
      tomorrowFajr.setDate(tomorrowFajr.getDate() + 1);
      return { nextEvent: next, timeRemaining: tomorrowFajr.getTime() - now, activeIndex: activeIdx, isIqamahMode: false };
    }

    return { nextEvent: next, timeRemaining: getPrayerDate(next.time).getTime() - now, activeIndex: activeIdx, isIqamahMode: false };
  }, [currentTime, prayers]);

  const formatCountdown = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-8 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden relative">
      <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
              <div className="p-3 bg-gold/10 rounded-2xl">
                <MapPin className="text-gold w-6 h-6 animate-bounce" />
              </div>
              <div>
                <h3 className="text-xl font-black text-royale dark:text-gold">توقيت غزة العزة</h3>
                <p className="text-[10px] font-bold text-slate-400">مدرسة محمد ﷺ - النصيرات</p>
              </div>
          </div>
          <div className="text-left">
             <p className="text-xs font-black text-slate-500">{currentTime.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}</p>
          </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-8">
          {prayers.filter(p => p.id !== 'shuruq').map((p, i) => {
              const isActive = p.name === prayers[activeIndex]?.name;
              return (
                  <div key={i} className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all duration-500 ${
                      isActive 
                      ? 'bg-[#004953] border-gold text-gold shadow-lg scale-105' 
                      : 'bg-slate-50 dark:bg-slate-800 border-transparent text-slate-400'
                  }`}>
                      <span className="text-[10px] font-black uppercase">{p.name}</span>
                      <span className="text-lg font-black">{p.time}</span>
                      {p.iqamahOffset > 0 && <span className="text-[8px] font-bold opacity-60">الإقامة: +{p.iqamahOffset}د</span>}
                  </div>
              );
          })}
      </div>

      <div className={`p-6 rounded-[2.5rem] border-2 flex items-center justify-between group transition-all duration-500 ${isIqamahMode ? 'bg-emerald-50 border-emerald-200 animate-pulse' : 'bg-gold/5 border-gold/20'}`}>
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-xl transition-transform group-hover:rotate-12 ${isIqamahMode ? 'bg-emerald-500 text-white' : 'bg-gold text-royale'}`}>
                {isIqamahMode ? <BellRing size={24}/> : <Hourglass size={24} />}
            </div>
            <div>
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">المتبقي على</p>
               <p className={`text-lg font-black ${isIqamahMode ? 'text-emerald-600' : 'text-royale dark:text-gold'}`}>{nextEvent.name}</p>
            </div>
          </div>
          <div className={`text-3xl font-black tracking-tighter tabular-nums ${isIqamahMode ? 'text-emerald-600' : 'text-royale dark:text-gold'}`}>
              {formatCountdown(timeRemaining)}
          </div>
      </div>
    </div>
  );
};

export default PrayerTimes;
