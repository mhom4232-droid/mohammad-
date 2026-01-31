
import React from 'react';
import { motion } from 'framer-motion';
import { Newspaper, Calendar, ArrowLeft, Sparkles, Tag } from 'lucide-react';
import { NewsArticle } from '../types';

interface NewsSectionProps {
  news: NewsArticle[];
  isDark?: boolean;
}

const NewsSection: React.FC<NewsSectionProps> = ({ news = [], isDark }) => {
  // استخدام بيانات افتراضية في حال كانت المصفوفة القادمة فارغة لضمان مظهر الموقع
  const displayNews = (Array.isArray(news) && news.length > 0) ? news : [
    { id: '1', title: 'افتتاح التسجيل للفصل الدراسي الجديد بمركز التابعين', date: '١٥ شعبان', category: 'إعلانات', image: 'https://images.unsplash.com/photo-1585036156171-384164a8c675?q=80&w=800', desc: 'نرحب بطلابنا الجدد في رحاب القرآن الكريم لهذا الفصل الحافل بالإنجاز.' },
    { id: '2', title: 'تكريم حفظة سورة البقرة في احتفال مهيب بالنصيرات', date: '١٠ شعبان', category: 'إنجازات', image: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=800', desc: 'حفل بهيج كرمنا فيه نخبة من أبطال القرآن الذين أتموا حفظ وتثبيت سورة البقرة.' },
    { id: '3', title: 'انطلاق مسابقة الفرسان السنوية لحفظ المتون العلمية', date: '٥ شعبان', category: 'مسابقات', image: 'https://images.unsplash.com/photo-1523213139764-415255973bc5?q=80&w=800', desc: 'تحدي القوة في الحفظ والإتقان لمتني تحفة الأطفال والجزرية بمشاركة واسعة.' }
  ];

  return (
    <div className="space-y-12 py-10">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 px-4">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 px-4 py-1.5 rounded-full border border-blue-100 dark:border-blue-800">
            <Newspaper size={16} />
            <span className="text-[10px] font-black uppercase tracking-widest">أخبار الصرح والأنشطة</span>
          </div>
          <h2 className={`text-4xl font-black ${isDark ? 'text-white' : 'text-royale'}`}>نبض <span className="text-gold">مدرسة محمد</span></h2>
        </div>
        <button className="text-gold font-black text-sm flex items-center gap-2 hover:translate-x-[-8px] transition-transform">
          مشاهدة كافة الأخبار <ArrowLeft size={18} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
        {displayNews.map((item, i) => (
          <motion.div 
            key={item.id || i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`group rounded-[3rem] overflow-hidden border transition-all hover:shadow-2xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-xl shadow-slate-200/50'}`}
          >
            <div className="h-64 overflow-hidden relative">
              <img src={item.image || 'https://images.unsplash.com/photo-1540553016722-983e48a2cd10'} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={item.title} />
              <div className="absolute top-6 right-6">
                <div className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full flex items-center gap-2 shadow-lg">
                  <Tag size={12} className="text-gold" />
                  <span className="text-[10px] font-black text-royale uppercase">{item.category || 'عام'}</span>
                </div>
              </div>
            </div>
            <div className="p-8 space-y-4">
              <div className="flex items-center gap-2 text-slate-400 font-bold text-[10px]">
                <Calendar size={14} />
                <span>{item.date || 'اليوم'}</span>
              </div>
              <h3 className={`text-xl font-black leading-tight group-hover:text-gold transition-colors ${isDark ? 'text-white' : 'text-royale'}`}>
                {item.title}
              </h3>
              <p className="text-slate-500 font-medium text-sm line-clamp-2 leading-relaxed">
                {item.desc}
              </p>
              <div className="pt-4 border-t border-slate-50 dark:border-slate-800">
                <button className="flex items-center gap-2 text-xs font-black text-royale dark:text-gold">
                  اقرأ المزيد <Sparkles size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default NewsSection;
