
import React from 'react';
import { motion } from 'framer-motion';
import { Book, Award, Users, ChevronLeft, Landmark, Sparkles, ShieldCheck } from 'lucide-react';

const TEACHERS_SANAD = [
  { 
    name: 'الشيخ ناهض العصار', 
    lineage: ['الشيخ ناهض العصار', 'الشيخ حسن اللفتاوي', 'الشيخ محمد تميم الزعبي', '... إلى رسول الله ﷺ'],
    ijaza: 'إجازة في القراءات العشر الكبرى',
    desc: 'سند متصل بالقراءات السبع والعشر، مجاز من كبار علماء غزة والعالم الإسلامي، ورئيس لجنة السند بمركز التابعين.'
  },
  { 
    name: 'الشيخ محمود العمصي', 
    lineage: ['الشيخ محمود العمصي', 'الشيخ عبد الله أبو شباب', 'الشيخ كمال الحوراني', '... إلى رسول الله ﷺ'],
    ijaza: 'إجازة بحفص عن عاصم',
    desc: 'متخصص في علوم التجويد ومخارج الحروف مع خبرة تزيد عن ٢٠ عاماً في مسجد معاذ بن جبل.'
  }
];

const SanadGallery: React.FC<{ isDark?: boolean }> = ({ isDark }) => {
  return (
    <div className="space-y-16 py-12 animate-in fade-in duration-1000">
      <div className="text-center max-w-4xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-3 bg-emerald-500/10 px-6 py-2 rounded-full border border-emerald-500/20 text-emerald-600 text-xs font-black uppercase tracking-[0.3em]">
          <Award className="w-4 h-4" /> رواق السند النوراني
        </div>
        <h2 className="text-5xl md:text-7xl font-black text-royale dark:text-white leading-tight">
          سلاسل <span className="text-gold">الذهب المتصلة</span>
        </h2>
        <p className="text-slate-500 font-bold text-xl leading-relaxed">
          نفخر في مدرسة محمد ﷺ بمشايخنا الحاملين لأمانة السند المتصل بسيد المرسلين ﷺ، يداً بيد إلى جبريل عن رب العزة.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 px-6">
        {TEACHERS_SANAD.map((t, i) => (
          <div key={i} className={`p-10 rounded-[4rem] border-2 shadow-2xl relative overflow-hidden group ${
            isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
          }`}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[100px] -mr-32 -mt-32"></div>
            
            <div className="flex flex-col md:flex-row gap-10 relative z-10">
              <div className="shrink-0 space-y-6">
                <div className="w-24 h-24 bg-royale text-gold rounded-[2rem] flex items-center justify-center text-4xl font-black shadow-xl">
                  {t.name[0]}
                </div>
                <div className="bg-gold/10 p-4 rounded-2xl border border-gold/20 flex flex-col items-center gap-2">
                   <ShieldCheck className="text-gold" />
                   <span className="text-[10px] font-black text-gold text-center leading-tight">موثق<br />بشهادات رسمية</span>
                </div>
              </div>
              
              <div className="flex-1 space-y-6">
                <div>
                  <h3 className="text-3xl font-black text-royale dark:text-white">{t.name}</h3>
                  <p className="text-emerald-500 font-black text-sm mt-2">{t.ijaza}</p>
                </div>
                
                <p className="text-slate-500 font-bold leading-relaxed">{t.desc}</p>
                
                <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">التسلسل الروحي للمعلم:</p>
                  <div className="space-y-3">
                    {t.lineage.map((l, idx) => (
                      <div key={idx} className="flex items-center gap-4 group/line">
                        <div className={`w-2 h-2 rounded-full ${idx === 0 ? 'bg-gold' : 'bg-slate-300 dark:bg-slate-700'}`}></div>
                        <span className={`text-sm font-bold ${idx === 0 ? 'text-royale dark:text-white' : 'text-slate-400'}`}>{l}</span>
                        {idx < t.lineage.length - 1 && <ChevronLeft className="w-3 h-3 text-slate-300 rotate-90 md:rotate-0" />}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto bg-royale rounded-[4rem] p-12 text-center text-white relative overflow-hidden shadow-2xl border-b-[12px] border-gold">
         <Sparkles className="text-gold/20 w-20 h-20 mx-auto mb-6" />
         <h4 className="text-2xl font-black mb-4">هل ترغب في الحصول على إجازة؟</h4>
         <p className="text-slate-400 font-bold mb-10">نقدم دورات متخصصة في الإتقان والتأهيل للحصول على السند المتصل لحفاظ القرآن المتميزين في كافة فروعنا.</p>
         <button className="bg-gold text-royale px-12 py-4 rounded-2xl font-black hover:scale-105 transition-all shadow-xl">تواصل مع مسؤول السند</button>
      </div>
    </div>
  );
};

export default SanadGallery;
