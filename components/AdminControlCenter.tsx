
import React, { useState } from 'react';
import { 
  Settings, Image as ImageIcon, Newspaper, Megaphone, 
  Save, Plus, Trash2, Layout, CheckCircle, Globe, Camera,
  Layers
} from 'lucide-react';
import { NewsArticle, SiteConfig } from '../types';
import LevelManager from './LevelManager';

interface AdminControlCenterProps {
  config: SiteConfig;
  news: NewsArticle[];
  onUpdateConfig: (config: SiteConfig) => void;
  onUpdateNews: (news: NewsArticle[]) => void;
  isDark?: boolean;
}

const AdminControlCenter: React.FC<AdminControlCenterProps> = ({ config, news, onUpdateConfig, onUpdateNews, isDark }) => {
  const [activeTab, setActiveTab] = useState<'general' | 'news' | 'appearance' | 'levels'>('general');
  const [tempConfig, setTempConfig] = useState<SiteConfig>(config);
  const [saveStatus, setSaveStatus] = useState(false);

  const handleSave = () => {
    onUpdateConfig(tempConfig);
    setSaveStatus(true);
    setTimeout(() => setSaveStatus(false), 3000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-700">
      <div className={`p-10 rounded-[3.5rem] border shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-royale border-royale'}`}>
         <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-[100px] -mr-32 -mt-32"></div>
         <div className="relative z-10 flex items-center gap-6">
            <div className="w-20 h-20 bg-gold/20 rounded-[2.2rem] flex items-center justify-center text-gold border border-gold/20">
               <Settings className="w-10 h-10" />
            </div>
            <div>
               <h2 className="text-3xl font-black text-white">مركز القيادة <span className="text-gold">والتحكم</span></h2>
               <p className="text-slate-400 font-bold">إدارة هوية ومحتوى منصة مدرسة محمد ﷺ</p>
            </div>
         </div>
         <button onClick={handleSave} className="relative z-10 bg-gold text-royale px-10 py-4 rounded-2xl font-black shadow-xl hover:scale-105 transition-all flex items-center gap-3">
            {saveStatus ? <CheckCircle className="w-5 h-5" /> : <Save className="w-5 h-5" />}
            {saveStatus ? 'تم الحفظ بنجاح' : 'حفظ التغييرات'}
         </button>
      </div>

      <div className="flex bg-white dark:bg-slate-900 p-2 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-xl gap-2 overflow-x-auto no-scrollbar">
        <TabButton active={activeTab === 'general'} onClick={() => setActiveTab('general')} icon={<Globe />} label="الإعدادات العامة" />
        <TabButton active={activeTab === 'appearance'} onClick={() => setActiveTab('appearance')} icon={<ImageIcon />} label="الهوية البصرية" />
        <TabButton active={activeTab === 'levels'} onClick={() => setActiveTab('levels')} icon={<Layers />} label="نظام الرتب" />
        <TabButton active={activeTab === 'news'} onClick={() => setActiveTab('news')} icon={<Newspaper />} label="الأخبار والأنشطة" />
      </div>

      <div className="grid grid-cols-1 gap-10">
        {activeTab === 'general' && (
          <div className={`p-10 rounded-[3rem] border space-y-8 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-xl'}`}>
             <div className="space-y-4">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest mr-2">شريط الإعلانات المتحرك</label>
                <textarea 
                  className={`w-full p-6 rounded-3xl h-24 font-bold outline-none focus:border-gold transition-all ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-100'}`}
                  value={tempConfig.announcement}
                  onChange={(e) => setTempConfig({...tempConfig, announcement: e.target.value})}
                />
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                   <label className="text-xs font-black text-slate-400 uppercase tracking-widest mr-2">عنوان الترحيب الرئيسي</label>
                   <input className={`w-full p-5 rounded-2xl font-black text-lg outline-none focus:border-gold transition-all ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-100'}`} value={tempConfig.heroTitle} onChange={(e) => setTempConfig({...tempConfig, heroTitle: e.target.value})} />
                </div>
                <div className="space-y-4">
                   <label className="text-xs font-black text-slate-400 uppercase tracking-widest mr-2">الوصف التعريفي</label>
                   <textarea className={`w-full p-5 rounded-2xl h-24 font-bold outline-none focus:border-gold transition-all ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-100'}`} value={tempConfig.heroSubtitle} onChange={(e) => setTempConfig({...tempConfig, heroSubtitle: e.target.value})} />
                </div>
             </div>
          </div>
        )}

        {activeTab === 'appearance' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <ImageCard title="صورة الغلاف الرئيسية" current={tempConfig.customImages.hero} onUpdate={(url) => setTempConfig({...tempConfig, customImages: {...tempConfig.customImages, hero: url}})} isDark={isDark} />
             <ImageCard title="شعار الموقع (Header)" current={tempConfig.customImages.header} onUpdate={(url) => setTempConfig({...tempConfig, customImages: {...tempConfig.customImages, header: url}})} isDark={isDark} />
          </div>
        )}

        {activeTab === 'levels' && (
          <LevelManager 
            config={tempConfig.levelConfig}
            onUpdate={(newLevelConfig) => setTempConfig({ ...tempConfig, levelConfig: newLevelConfig })}
            isDark={isDark}
          />
        )}

        {activeTab === 'news' && (
          <div className="space-y-6">
             <button onClick={() => onUpdateNews([{ id: Date.now().toString(), title: 'نشاط جديد بمركز التابعين', date: 'الآن', category: 'نشاط', image: '', desc: '' }, ...news])} className="w-full py-10 rounded-[3rem] border-4 border-dashed border-slate-200 dark:border-slate-800 text-slate-400 font-black flex flex-col items-center gap-4 hover:border-gold hover:text-gold transition-all">
                <Plus className="w-12 h-12" />
                <span>إضافة خبر أو نشاط جديد للموقع</span>
             </button>
             {news.map(n => (
               <div key={n.id} className={`p-8 rounded-[2.5rem] border flex items-center justify-between ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-xl'}`}>
                  <div className="flex-1">
                     <input className="bg-transparent font-black text-xl w-full outline-none mb-1" value={n.title} onChange={(e) => onUpdateNews(news.map(x => x.id === n.id ? {...x, title: e.target.value} : x))} />
                     <p className="text-xs text-slate-400 font-bold">{n.date}</p>
                  </div>
                  <button onClick={() => onUpdateNews(news.filter(x => x.id !== n.id))} className="p-4 bg-rose-50 text-rose-500 rounded-2xl hover:bg-rose-500 hover:text-white transition-all"><Trash2 className="w-6 h-6" /></button>
               </div>
             ))}
          </div>
        )}
      </div>
    </div>
  );
};

const TabButton = ({ active, onClick, icon, label }: any) => (
  <button onClick={onClick} className={`flex-1 min-w-[150px] px-8 py-5 rounded-[2rem] font-black text-sm flex items-center justify-center gap-4 transition-all ${active ? 'bg-royale text-gold shadow-2xl scale-[1.02]' : 'text-slate-400 hover:text-royale'}`}>
    {React.cloneElement(icon, { className: 'w-6 h-6' })} {label}
  </button>
);

const ImageCard = ({ title, current, onUpdate, isDark }: any) => (
  <div className={`p-8 rounded-[3.5rem] border space-y-6 group overflow-hidden ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-xl'}`}>
     <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">{title}</h4>
     <div className="aspect-video bg-slate-100 dark:bg-slate-800 rounded-[2rem] overflow-hidden relative border-4 border-transparent group-hover:border-gold/20 transition-all">
        <img src={current} className="w-full h-full object-cover" alt="" />
        <label className="absolute inset-0 bg-royale/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all flex flex-col items-center justify-center cursor-pointer">
           <Camera className="w-10 h-10 text-gold mb-4" />
           <span className="text-white font-black text-sm">تغيير الصورة</span>
           <input type="file" className="hidden" accept="image/*" onChange={(e) => {
             const file = e.target.files?.[0];
             if (file) {
               const reader = new FileReader();
               reader.onloadend = () => onUpdate(reader.result as string);
               reader.readAsDataURL(file);
             }
           }} />
        </label>
     </div>
  </div>
);

export default AdminControlCenter;
