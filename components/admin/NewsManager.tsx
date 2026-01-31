
import React, { useState, useEffect } from 'react';
import { Newspaper, Plus, Trash2, Edit3, Image as ImageIcon, Calendar, Tag, Save, CheckCircle2, RefreshCw } from 'lucide-react';
import { NewsArticle } from '../../types';
import { fetchNewsFromSheet, saveNewsToCloud } from '../../services/sheetService';
import { useNotification } from '../NotificationSystem';

interface Props {
  isDark: boolean;
}

const NewsManager: React.FC<Props> = ({ isDark }) => {
  const { showNotification } = useNotification();
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    setIsLoading(true);
    const data = await fetchNewsFromSheet();
    setNews(data);
    setIsLoading(false);
  };

  const handleAdd = () => {
    const newArt: NewsArticle = {
      id: Date.now().toString(),
      title: 'عنوان النشاط الجديد',
      date: new Date().toLocaleDateString('ar-SA'),
      category: 'نشاط',
      image: 'https://images.unsplash.com/photo-1585036156171-384164a8c675?q=80&w=800',
      desc: 'وصف تفصيلي للنشاط هنا...'
    };
    setNews([newArt, ...news]);
    setEditingId(newArt.id);
  };

  const handleUpdate = (id: string, field: keyof NewsArticle, value: string) => {
    setNews(prev => prev.map(n => n.id === id ? { ...n, [field]: value } : n));
  };

  const handleDelete = (id: string) => {
    if (confirm("هل أنت متأكد من حذف هذا الخبر نهائياً؟")) {
      setNews(prev => prev.filter(n => n.id !== id));
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    const success = await saveNewsToCloud(news);
    if (success) {
      showNotification("تم تحديث ونشر الأخبار بنجاح ✅", "success");
      setEditingId(null);
    } else {
      showNotification("حدث خطأ أثناء حفظ الأخبار", "error");
    }
    setIsSaving(false);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className={`p-8 rounded-[3rem] border shadow-xl flex flex-col md:flex-row justify-between items-center gap-6 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
         <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-emerald-500/10 text-emerald-500 rounded-2xl flex items-center justify-center"><Newspaper size={28}/></div>
            <div>
               <h3 className="text-2xl font-black">غرفة الأخبار والأنشطة</h3>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">إدارة المحتوى العام للمنصة</p>
            </div>
         </div>
         <div className="flex gap-3">
            <button onClick={handleAdd} className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-black text-xs shadow-lg flex items-center gap-2 hover:scale-105 transition-all">
               <Plus size={18}/> إضافة خبر جديد
            </button>
            <button onClick={handleSave} disabled={isSaving} className="bg-royale text-gold px-10 py-4 rounded-2xl font-black text-xs shadow-xl flex items-center gap-2 hover:scale-105 transition-all disabled:opacity-50">
               {isSaving ? <RefreshCw className="animate-spin" size={18}/> : <Save size={18}/>} حفظ كافة التغييرات
            </button>
         </div>
      </div>

      {isLoading ? (
        <div className="py-40 text-center animate-pulse">
           <RefreshCw size={48} className="mx-auto text-gold animate-spin mb-4" />
           <p className="font-black text-slate-400">جاري تحميل الأرشيف...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {news.map(n => (
             <div key={n.id} className={`p-8 rounded-[3.5rem] border-2 transition-all ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-50 shadow-xl'} ${editingId === n.id ? 'border-gold ring-4 ring-gold/10' : ''}`}>
                <div className="flex justify-between items-start mb-8">
                   <div className="flex-1 space-y-6">
                      {editingId === n.id ? (
                        <div className="space-y-4">
                           <input 
                             className="w-full bg-slate-100 dark:bg-slate-800 p-4 rounded-xl font-black text-lg outline-none focus:ring-2 ring-gold/20" 
                             value={n.title} onChange={(e) => handleUpdate(n.id, 'title', e.target.value)} placeholder="عنوان الخبر" 
                           />
                           <input 
                             className="w-full bg-slate-100 dark:bg-slate-800 p-4 rounded-xl font-bold text-sm outline-none" 
                             value={n.image} onChange={(e) => handleUpdate(n.id, 'image', e.target.value)} placeholder="رابط الصورة المباشر" 
                           />
                           <textarea 
                             className="w-full bg-slate-100 dark:bg-slate-800 p-4 rounded-xl font-medium text-sm outline-none resize-none h-24" 
                             value={n.desc} onChange={(e) => handleUpdate(n.id, 'desc', e.target.value)} placeholder="محتوى الخبر..." 
                           />
                           <div className="grid grid-cols-2 gap-4">
                              <input className="bg-slate-100 dark:bg-slate-800 p-3 rounded-xl text-xs font-black" value={n.category} onChange={(e) => handleUpdate(n.id, 'category', e.target.value)} placeholder="التصنيف" />
                              <input className="bg-slate-100 dark:bg-slate-800 p-3 rounded-xl text-xs font-black" value={n.date} onChange={(e) => handleUpdate(n.id, 'date', e.target.value)} placeholder="التاريخ" />
                           </div>
                        </div>
                      ) : (
                        <>
                           <h4 className="text-2xl font-black leading-tight truncate">{n.title}</h4>
                           <div className="flex gap-4">
                              <span className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest"><Tag size={12} className="text-gold"/> {n.category}</span>
                              <span className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest"><Calendar size={12} className="text-blue-500"/> {n.date}</span>
                           </div>
                        </>
                      )}
                   </div>
                   <div className="flex gap-2">
                      <button onClick={() => setEditingId(editingId === n.id ? null : n.id)} className={`p-3 rounded-xl transition-all ${editingId === n.id ? 'bg-gold text-royale shadow-lg' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-gold'}`}>
                         {editingId === n.id ? <CheckCircle2 size={20}/> : <Edit3 size={20}/>}
                      </button>
                      <button onClick={() => handleDelete(n.id)} className="p-3 bg-rose-500/10 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all"><Trash2 size={20}/></button>
                   </div>
                </div>
                {!editingId && n.image && (
                   <div className="aspect-video rounded-3xl overflow-hidden shadow-inner border border-slate-100 dark:border-slate-800">
                      <img src={n.image} className="w-full h-full object-cover" alt="" />
                   </div>
                )}
             </div>
           ))}
        </div>
      )}
    </div>
  );
};

export default NewsManager;
