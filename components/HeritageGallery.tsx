
import React from 'react';
import { motion } from 'framer-motion';
import { Landmark, History, Camera, Quote, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

const HeritageGallery: React.FC<{ isDark?: boolean }> = ({ isDark }) => {
  const images = [
    { url: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=800', title: 'المصلى القديم', year: '١٩٨٥' },
    { url: 'https://images.unsplash.com/photo-1540553016722-983e48a2cd10?q=80&w=800', title: 'توسعة القاعات', year: '٢٠٠٥' },
    { url: 'https://images.unsplash.com/photo-1564121211835-e88c852648ab?q=80&w=800', title: 'حلقات التحفيظ', year: '٢٠١٥' },
    { url: 'https://images.unsplash.com/photo-1590076215667-873d6f00918c?q=80&w=800', title: 'المركز الجديد', year: '٢٠٢٣' },
  ];

  return (
    <div className="space-y-16 py-12 animate-in fade-in duration-1000">
      {/* Hero Header */}
      <div className="text-center max-w-4xl mx-auto space-y-6 px-4">
        <div className="inline-flex items-center gap-3 bg-emerald-500/10 px-6 py-2 rounded-full border border-emerald-500/20 text-emerald-600 text-xs font-black uppercase tracking-[0.3em]">
          <Landmark className="w-4 h-4" /> تراثنا العريق
        </div>
        <h2 className="text-5xl md:text-7xl font-black text-royale dark:text-white leading-tight">
          مسجد التابعين: <br /><span className="text-gold">ذاكرة ومستقبل</span>
        </h2>
        <p className="text-slate-500 font-bold text-xl leading-relaxed">
          منذ اللبنة الأولى، كان مسجد التابعين منارة للهدى في النصيرات، واليوم يواصل رحلته كصرحٍ تعليميٍّ تقنيٍّ فريد.
        </p>
      </div>

      {/* Interactive Timeline */}
      <div className="relative">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gold/10 -translate-y-1/2 hidden md:block"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-6">
          {images.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="relative group"
            >
              <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-4 shadow-xl border border-slate-100 dark:border-slate-800 group-hover:-translate-y-4 transition-all duration-500">
                <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden mb-6">
                  <img src={item.url} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={item.title} />
                </div>
                <div className="text-center pb-4">
                  <span className="text-gold font-black text-2xl tracking-tighter">{item.year}</span>
                  <h4 className="text-royale dark:text-white font-black text-lg mt-1">{item.title}</h4>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-gold rounded-full border-4 border-white shadow-lg z-20 hidden md:block group-hover:scale-150 transition-transform"></div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Wisdom Quote */}
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-royale rounded-[4rem] p-12 md:p-20 text-white text-center relative overflow-hidden shadow-2xl border-b-[12px] border-gold">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-[100px] -mr-32 -mt-32"></div>
          <Quote className="text-gold/20 w-24 h-24 mx-auto mb-8" />
          <p className="text-2xl md:text-4xl font-black leading-relaxed italic">
            "إنما يعمر مساجد الله من آمن بالله واليوم الآخر وأقام الصلاة وآتى الزكاة ولم يخش إلا الله"
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <div className="w-12 h-0.5 bg-gold/30"></div>
            <span className="text-gold font-black tracking-widest uppercase text-xs">سورة التوبة</span>
            <div className="w-12 h-0.5 bg-gold/30"></div>
          </div>
        </div>
      </div>

      {/* Virtual Tour Prompt */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 px-6 max-w-6xl mx-auto">
        <div className="p-10 rounded-[3.5rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl flex items-center gap-8 group">
          <div className="w-20 h-20 bg-gold rounded-3xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
            <Camera className="text-royale w-10 h-10" />
          </div>
          <div>
            <h4 className="text-2xl font-black text-royale dark:text-white">جولة افتراضية</h4>
            <p className="text-slate-400 font-bold">تصفح صوراً بانورامية ٣٦٠ درجة للمسجد والمركز.</p>
          </div>
        </div>
        <div className="p-10 rounded-[3.5rem] bg-[#004953] border border-white/10 shadow-xl flex items-center gap-8 group text-white">
          <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
            <History className="text-gold w-10 h-10" />
          </div>
          <div>
            <h4 className="text-2xl font-black">أرشيف العلماء</h4>
            <p className="text-emerald-300 font-bold">سير وأسماء الشيوخ الذين أسسوا هذا الصرح.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeritageGallery;
