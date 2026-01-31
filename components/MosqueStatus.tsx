
import React, { useState } from 'react';
import { 
  Hammer, ShieldCheck, AlertTriangle, Users, Heart, ArrowLeft, 
  Camera, MapPin, Building2, Layers, Zap,
  Droplets, DollarSign, Sparkles, Box, Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MosqueStatus: React.FC<{ isDark?: boolean }> = ({ isDark }) => {
  const [selectedArea, setSelectedArea] = useState<string | null>(null);

  const reconstructionAreas = [
    { id: 'foundation', name: 'الأساسات والأعمدة', cost: 15000, progress: 100, icon: <Layers /> },
    { id: 'roof', name: 'السقف الخرساني', cost: 25000, progress: 45, icon: <Box /> },
    { id: 'minaret', name: 'المئذنة (صوت الحق)', cost: 10000, progress: 0, icon: <Sparkles /> },
    { id: 'solar', name: 'منظومة الطاقة الشمسية', cost: 8000, progress: 10, icon: <Zap /> },
    { id: 'hall', name: 'قاعة الحفاظ المركزية', cost: 12000, progress: 5, icon: <Users /> },
  ];

  return (
    <div className="space-y-16 py-10 animate-in fade-in duration-700">
      <div className="text-center md:text-right space-y-6 px-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-3 bg-rose-50 dark:bg-rose-900/20 text-rose-600 px-6 py-2 rounded-full border border-rose-100 dark:border-rose-800">
           <AlertTriangle className="w-5 h-5" />
           <span className="text-xs font-black uppercase tracking-widest">غرفة عمليات الإعمار - النصيرات</span>
        </div>
        <h2 className="text-5xl md:text-8xl font-black text-royale dark:text-gold leading-tight tracking-tighter">إعادة إعمار <br />صرح التابعين العظيم</h2>
        <p className="text-slate-500 font-bold text-2xl leading-relaxed max-w-2xl">
           شاركنا رحلة إعادة البناء "طوبة بطوبة". كل مساهمة تضيء ركناً في بيت الله وتؤوي حافظاً للوحي.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 px-4 max-w-7xl mx-auto">
        {/* Interactive Blueprint */}
        <div className={`lg:col-span-7 p-10 md:p-14 rounded-[4rem] border shadow-2xl overflow-hidden relative ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
          <div className="flex justify-between items-center mb-10">
             <h3 className="text-2xl font-black flex items-center gap-3"><Building2 className="text-gold"/> المخطط الهندسي الحي</h3>
             <div className="flex gap-2">
                <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">تحديث ميداني مباشر</span>
             </div>
          </div>

          <div className="relative aspect-video bg-slate-50 dark:bg-slate-800 rounded-[3rem] border-4 border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center group">
             {/* Mock 3D Model Placeholder */}
             <div className="text-center space-y-4 opacity-30 group-hover:opacity-100 transition-opacity duration-700">
                <Hammer size={120} className="mx-auto text-gold animate-bounce" />
                <p className="text-xl font-black text-royale dark:text-white uppercase tracking-widest quran-font">جاري معالجة نموذج الـ 3D للإعمار</p>
             </div>
             
             {/* Info Tooltips */}
             {reconstructionAreas.map((area, idx) => (
                <button 
                  key={area.id}
                  onClick={() => setSelectedArea(area.id)}
                  className={`absolute p-4 rounded-full shadow-2xl transition-all hover:scale-125 bg-white dark:bg-slate-700 border-4 ${area.progress === 100 ? 'border-emerald-500 text-emerald-500' : 'border-gold text-gold'}`}
                  style={{ top: `${20 + idx * 15}%`, right: `${15 + idx * 10}%` }}
                >
                  {area.progress === 100 ? <ShieldCheck size={20}/> : <Hammer size={20}/>}
                </button>
             ))}
          </div>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-5 gap-4">
             {reconstructionAreas.map(area => (
               <div key={area.id} className="text-center space-y-2">
                  <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                     <div className="h-full bg-emerald-500" style={{ width: `${area.progress}%` }}></div>
                  </div>
                  <p className="text-[8px] font-black text-slate-400 uppercase truncate">{area.name}</p>
               </div>
             ))}
          </div>
        </div>

        {/* Donation & Needs Panel */}
        <div className="lg:col-span-5 space-y-8">
           <div className="bg-royale rounded-[4.5rem] p-10 text-white shadow-2xl relative overflow-hidden border-b-[15px] border-gold">
              <div className="absolute top-0 left-0 w-48 h-48 bg-gold/10 rounded-full blur-[80px] -ml-24 -mt-24"></div>
              <h4 className="text-3xl font-black mb-8 flex items-center gap-4 relative z-10">
                 <Heart className="text-gold w-8 h-8 fill-gold" />
                 احتياجات الإعمار العاجلة
              </h4>
              <div className="space-y-4 relative z-10">
                 {reconstructionAreas.filter(a => a.progress < 100).map(area => (
                   <button 
                    key={area.id}
                    className="w-full p-6 rounded-[2.5rem] bg-white/5 border border-white/10 flex items-center justify-between group hover:bg-gold hover:text-royale transition-all"
                   >
                     <div className="flex items-center gap-4 text-right">
                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-royale group-hover:text-gold transition-all">
                           {area.icon}
                        </div>
                        <div>
                           <p className="font-black text-lg">{area.name}</p>
                           <p className="text-[10px] opacity-60">متبقي لتمويل القطعة: ${area.cost}</p>
                        </div>
                     </div>
                     <ArrowLeft className="group-hover:-translate-x-2 transition-transform" />
                   </button>
                 ))}
              </div>
              <p className="mt-10 text-[10px] font-bold text-slate-400 leading-relaxed text-center italic opacity-60">
                 "من تبرع بطوبة؛ بنى الله له في الجنة قصراً"
              </p>
           </div>

           <div className={`p-10 rounded-[4rem] border shadow-xl text-center space-y-6 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
              <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/20 text-blue-500 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-lg">
                 <MapPin className="w-10 h-10" />
              </div>
              <div>
                 <h5 className="font-black text-2xl text-royale dark:text-white">مقر الصمود الميداني</h5>
                 <p className="text-sm text-slate-400 font-bold leading-relaxed px-6 mt-2">غزة، النصيرات، المخيم الجديد، بجوار مدرسة العروبة.</p>
              </div>
              <div className="flex gap-3">
                <button className="flex-1 py-4 bg-slate-50 dark:bg-slate-800 rounded-2xl font-black text-xs text-slate-400 hover:text-gold transition-colors">عرض الموقع الجغرافي</button>
                <button className="flex-1 py-4 bg-emerald-600 text-white rounded-2xl font-black text-xs hover:bg-emerald-700 shadow-lg">تواصل ميدانياً</button>
              </div>
           </div>
        </div>
      </div>
      
      {/* Transparency Banner */}
      <div className="max-w-4xl mx-auto px-4">
        <div className={`p-8 rounded-[3rem] border-2 border-dashed flex flex-col md:flex-row items-center justify-between gap-8 ${isDark ? 'border-slate-800 bg-slate-900/40' : 'border-slate-200 bg-white shadow-lg'}`}>
           <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-gold/10 text-gold rounded-2xl flex items-center justify-center"><Info size={32}/></div>
              <div className="text-right">
                 <h4 className="font-black text-xl">مبدأ الشفافية المطلقة</h4>
                 <p className="text-sm font-bold text-slate-400">يمكنك طلب تقرير مالي مصور لكل دولار تساهم به في الإعمار.</p>
              </div>
           </div>
           <button className="bg-royale text-gold px-10 py-4 rounded-2xl font-black text-xs hover:scale-105 transition-all">تحميل التقارير المالية</button>
        </div>
      </div>
    </div>
  );
};

export default MosqueStatus;
