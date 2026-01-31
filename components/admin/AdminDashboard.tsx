
import React, { useState, useMemo, useEffect } from 'react';
import { 
  LayoutDashboard, Settings, Users, Landmark, Library, 
  ShieldAlert, Save, RefreshCw, Type, 
  Image as ImageIcon, Palette, LogOut, CheckCircle, 
  Trash2, Plus, Search, Filter, Edit3, ShieldCheck, 
  Activity, Crown, ChevronLeft, UserPlus, Mail, Phone,
  Globe, BarChart3, Trophy, Newspaper, BookOpen, Layers,
  Upload, Link as LinkIcon
} from 'lucide-react';
import { SiteConfig, Student, Teacher, Mosque, Gender, Level, NewsArticle } from '../../types';
import { AdminSheetService } from '../../services/AdminSheetService';
import { fetchStudentsFromSheet } from '../../services/sheetService';
import { INITIAL_TEACHERS } from '../../constants';

const AdminDashboard: React.FC<{ onLogout: () => void; isDark: boolean }> = ({ onLogout, isDark }) => {
  const [activeTab, setActiveTab] = useState<'branding' | 'org' | 'students' | 'content' | 'security'>('branding');
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>(INITIAL_TEACHERS);
  const [isSaving, setIsSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const loadAllData = async () => {
      const [cfg, stds] = await Promise.all([
        AdminSheetService.fetchGlobalConfig(),
        fetchStudentsFromSheet()
      ]);
      setConfig(cfg);
      if (stds) setStudents(stds);
    };
    loadAllData();
  }, []);

  const filteredStudents = useMemo(() => {
    return students.filter(s => 
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      s.id.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [students, searchTerm]);

  const handlePublish = async () => {
    if (!config) return;
    setIsSaving(true);
    const success = await AdminSheetService.publishChanges(config, students, teachers, []);
    if (success) {
      alert("تم تطبيق التعديلات بنجاح ✅ - ستظهر التغييرات في الموقع فوراً.");
      setTimeout(() => window.location.reload(), 1000);
    } else {
      alert("عذراً، فشل النشر. تأكد من إعدادات الشبكة.");
    }
    setIsSaving(false);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && config) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setConfig({ ...config, logoUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  if (!config) return (
    <div className="h-screen flex flex-col items-center justify-center gap-6 bg-slate-50 dark:bg-slate-950">
      <RefreshCw className="w-12 h-12 text-gold animate-spin" />
      <p className="font-black text-slate-900 dark:text-white text-xl">جاري استدعاء سجلات السيادة...</p>
    </div>
  );

  return (
    <div className={`flex min-h-screen ${isDark ? 'bg-[#050810] text-white' : 'bg-[#fcfdfe] text-slate-900'}`} dir="rtl">
      {/* Sidebar - Enhanced Contrast */}
      <aside className={`w-80 border-l fixed h-full z-50 transition-all duration-500 ${isDark ? 'bg-slate-950 border-slate-900 shadow-[20px_0_50px_rgba(0,0,0,0.5)]' : 'bg-white border-slate-100 shadow-xl'} p-8 flex flex-col`}>
        <div className="mb-12 flex items-center gap-4">
          <div className="w-14 h-14 bg-[#004953] text-[#D4AF37] rounded-[1.8rem] flex items-center justify-center shadow-2xl border border-white/5">
            <ShieldCheck size={32} />
          </div>
          <div>
            <h1 className={`font-black text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>مركز القيادة</h1>
            <p className="text-[10px] text-gold font-black uppercase tracking-[0.2em] mt-1">التحكم السيادي</p>
          </div>
        </div>

        <nav className="space-y-3 flex-1">
          <NavItem active={activeTab === 'branding'} onClick={() => setActiveTab('branding')} icon={<Palette />} label="هوية المنصة" isDark={isDark} />
          <NavItem active={activeTab === 'students'} onClick={() => setActiveTab('students')} icon={<Users />} label="شؤون الطلاب" isDark={isDark} />
          <NavItem active={activeTab === 'org'} onClick={() => setActiveTab('org')} icon={<Landmark />} label="المساجد والكادر" isDark={isDark} />
          <NavItem active={activeTab === 'security'} onClick={() => setActiveTab('security')} icon={<ShieldAlert />} label="الأمان والنظام" isDark={isDark} />
        </nav>

        <div className="mt-auto pt-8 border-t border-slate-100 dark:border-slate-900">
          <button onClick={onLogout} className="w-full flex items-center justify-between p-5 rounded-2xl bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition-all font-black text-xs group">
            <div className="flex items-center gap-3">
              <LogOut size={18} /> تسجيل خروج
            </div>
            <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          </button>
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 mr-80 transition-all duration-500">
        <header className={`sticky top-6 z-40 mx-10 p-6 rounded-[2.5rem] border backdrop-blur-3xl flex justify-between items-center shadow-2xl transition-all duration-500 ${isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white/90 border-slate-200'}`}>
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 bg-gold/10 text-gold rounded-2xl flex items-center justify-center">
               <Activity size={24} />
            </div>
            <div>
              <h2 className={`text-xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {activeTab === 'branding' && "تخصيص الهوية البصرية"}
                {activeTab === 'students' && "إدارة السجل الأكاديمي"}
                {activeTab === 'org' && "الهيكل التنظيمي"}
                {activeTab === 'security' && "إعدادات الأمان"}
              </h2>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">تعديلات حية - مدرسة محمد ﷺ</p>
            </div>
          </div>

          <button 
            onClick={handlePublish}
            disabled={isSaving}
            className="bg-[#D4AF37] text-[#004953] px-10 py-4 rounded-2xl font-black text-xs shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3 group disabled:opacity-50"
          >
            {isSaving ? <RefreshCw className="animate-spin" size={16} /> : <Save size={16} className="group-hover:rotate-12 transition-transform" />}
            نشر التعديلات للموقع
          </button>
        </header>

        <div className="p-10 space-y-12">
          {activeTab === 'branding' && (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
              <SectionCard title="نصوص الواجهة" icon={<Type />} isDark={isDark}>
                <div className="space-y-6">
                  <InputGroup label="عنوان المتصفح" value={config.siteTitle} onChange={(v: string) => setConfig({...config, siteTitle: v})} isDark={isDark} />
                  <InputGroup label="العنوان الترحيبي العريض" value={config.heroTitle} onChange={(v: string) => setConfig({...config, heroTitle: v})} isDark={isDark} />
                  <InputTextArea label="الوصف الفرعي للمنصة" value={config.heroSubtitle} onChange={(v: string) => setConfig({...config, heroSubtitle: v})} isDark={isDark} />
                  <InputTextArea label="رسالة الشريط المتحرك" value={config.announcement} onChange={(v: string) => setConfig({...config, announcement: v})} isDark={isDark} />
                </div>
              </SectionCard>

              <SectionCard title="الوسائط والألوان" icon={<Palette />} isDark={isDark}>
                <div className="space-y-8">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <ColorPicker label="اللون الزمردي الرئيسي" value={config.primaryEmerald} onChange={(v: string) => setConfig({...config, primaryEmerald: v})} isDark={isDark} />
                      <ColorPicker label="اللون الذهبي الرئيسي" value={config.primaryGold} onChange={(v: string) => setConfig({...config, primaryGold: v})} isDark={isDark} />
                   </div>

                   <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mr-2 flex items-center gap-2">
                        <ImageIcon size={14} /> شعار المنصة (Logo)
                      </label>
                      <div className="flex flex-col md:flex-row items-center gap-6 p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-dashed border-slate-200 dark:border-slate-700">
                        <div className="w-24 h-24 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center shadow-lg border border-slate-100 dark:border-slate-800 overflow-hidden shrink-0">
                           {config.logoUrl ? (
                             <img src={config.logoUrl} className="w-full h-full object-contain p-2" alt="Logo Preview" />
                           ) : (
                             <ImageIcon className="text-slate-300 w-10 h-10" />
                           )}
                        </div>
                        <div className="flex-1 space-y-4 w-full">
                           <div className="relative">
                             <LinkIcon className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                             <input 
                               type="text" 
                               placeholder="أدخل رابط الشعار المباشر..."
                               className={`w-full pr-12 pl-4 py-3 rounded-xl font-bold text-xs outline-none border border-transparent focus:border-gold/30 transition-all ${isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900 shadow-sm'}`}
                               value={config.logoUrl}
                               onChange={(e) => setConfig({...config, logoUrl: e.target.value})}
                             />
                           </div>
                           <div className="flex justify-center md:justify-start">
                             <input type="file" id="admin-logo-upload" className="hidden" accept="image/*" onChange={handleLogoUpload} />
                             <label htmlFor="admin-logo-upload" className="flex items-center gap-2 px-6 py-2.5 bg-royale text-gold rounded-xl font-black text-[10px] cursor-pointer hover:scale-105 active:scale-95 transition-all shadow-md">
                                <Upload size={14} /> رفع ملف شعار جديد
                             </label>
                           </div>
                        </div>
                      </div>
                   </div>

                   <div className="space-y-4">
                     <InputGroup label="رابط أيقونة المتصفح (Favicon URL)" value={config.faviconUrl} onChange={(v: string) => setConfig({...config, faviconUrl: v})} isDark={isDark} />
                     <InputGroup label="رابط صورة الغلاف (Hero Image)" value={config.heroImageUrl} onChange={(v: string) => setConfig({...config, heroImageUrl: v, customImages: {...config.customImages, hero: v}})} isDark={isDark} />
                   </div>
                </div>
              </SectionCard>
            </div>
          )}

          {activeTab === 'students' && (
            <div className="space-y-8">
               <div className={`p-8 rounded-[3rem] border shadow-xl flex flex-col md:flex-row gap-6 items-center justify-between ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
                  <div className="relative flex-1 w-full">
                     <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400" />
                     <input 
                       type="text" 
                       placeholder="ابحث عن طالب..."
                       className={`w-full border-none pr-14 pl-6 py-5 rounded-[1.8rem] font-bold outline-none focus:ring-2 ring-gold/30 transition-all ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-50 text-slate-900'}`}
                       value={searchTerm}
                       onChange={(e) => setSearchTerm(e.target.value)}
                     />
                  </div>
                  <button className="bg-emerald-600 text-white px-8 py-5 rounded-[1.8rem] font-black text-xs shadow-lg flex items-center gap-3">
                     <UserPlus size={18} /> إضافة طالب جديد
                  </button>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredStudents.slice(0, 21).map(s => (
                    <div key={s.id} className={`p-6 rounded-[2.5rem] border flex items-center justify-between group transition-all ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
                       <div className="flex items-center gap-4">
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl shadow-inner ${s.gender === Gender.FEMALE ? 'bg-pink-100 text-pink-600' : 'bg-blue-100 text-blue-600'}`}>
                             {(s.name || '?')[0]}
                          </div>
                          <div>
                             <h4 className="font-black text-sm">{s.name}</h4>
                             <p className="text-[10px] text-slate-400 font-bold uppercase">ID: {s.id}</p>
                          </div>
                       </div>
                       <button className="p-3 bg-slate-50 dark:bg-slate-800 text-slate-400 rounded-xl hover:text-gold transition-colors"><Edit3 size={16} /></button>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="max-w-2xl mx-auto">
              <SectionCard title="إدارة الوصول والأمان" icon={<ShieldAlert />} isDark={isDark}>
                 <div className="space-y-10">
                    <div className="p-6 rounded-2xl bg-rose-500/5 border border-rose-500/10 flex items-center justify-between">
                       <div>
                          <p className="font-black text-rose-500">وضع الصيانة</p>
                          <p className="text-[10px] text-slate-500 font-bold mt-1">منع الطلاب والمعلمين من الدخول مؤقتاً</p>
                       </div>
                       <Toggle active={config.maintenanceMode} onToggle={() => setConfig({...config, maintenanceMode: !config.maintenanceMode})} />
                    </div>
                    <div className="space-y-4">
                       <InputGroup label="تغيير رمز PIN للمدير" value="2025" onChange={() => {}} placeholder="••••" isDark={isDark} />
                       <div className="bg-amber-500/10 p-5 rounded-2xl flex gap-4">
                          <ShieldCheck className="text-amber-500 shrink-0" />
                          <p className="text-[10px] font-bold text-amber-600 leading-relaxed italic">تنبيه: هذا الرمز هو مفتاح الدخول الوحيد لمركز القيادة. لا تشاركه مع أي شخص لضمان حماية بيانات الطلاب.</p>
                       </div>
                    </div>
                 </div>
              </SectionCard>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

// Reusable Components Internal
const NavItem = ({ active, onClick, icon, label, isDark }: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center justify-between p-5 rounded-2xl font-black text-xs transition-all duration-300 group ${
      active 
      ? 'bg-[#004953] text-[#D4AF37] shadow-xl border border-white/5 scale-[1.02]' 
      : `text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900/50`
    }`}
  >
    <div className="flex items-center gap-4">
      {React.cloneElement(icon, { size: 18, className: active ? 'text-[#D4AF37]' : 'text-slate-400 group-hover:text-gold' })}
      {label}
    </div>
    {active && <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full"></div>}
  </button>
);

const SectionCard = ({ title, icon, children, isDark }: any) => (
  <div className={`rounded-[3.5rem] border p-10 shadow-2xl relative overflow-hidden transition-all duration-500 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
    <div className="flex items-center gap-4 mb-10 border-b border-slate-50 dark:border-slate-800 pb-6">
       <div className="w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-2xl flex items-center justify-center">
          {icon}
       </div>
       <h3 className={`font-black text-2xl tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>{title}</h3>
    </div>
    {children}
  </div>
);

const InputGroup = ({ label, value, onChange, placeholder, isDark }: any) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mr-2">{label}</label>
    <input 
      className={`w-full p-5 rounded-2xl font-bold text-sm outline-none border-2 border-transparent focus:border-gold/30 transition-all ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-50 text-slate-900'}`}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

const InputTextArea = ({ label, value, onChange, isDark }: any) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mr-2">{label}</label>
    <textarea 
      rows={3}
      className={`w-full p-5 rounded-2xl font-bold text-sm outline-none border-2 border-transparent focus:border-gold/30 transition-all resize-none ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-50 text-slate-900'}`}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

const ColorPicker = ({ label, value, onChange, isDark }: any) => (
  <div className="space-y-3">
    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mr-2">{label}</label>
    <div className="flex gap-3">
      <input type="color" className="w-12 h-12 rounded-xl cursor-pointer border-4 border-white dark:border-slate-800 shadow-lg" value={value} onChange={(e) => onChange(e.target.value)} />
      <input className={`flex-1 p-3 rounded-xl font-mono text-xs outline-none border ${isDark ? 'bg-slate-800 border-slate-700 text-gold' : 'bg-slate-50 border-slate-200 text-slate-600'}`} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  </div>
);

const Toggle = ({ active, onToggle }: any) => (
  <button 
    onClick={onToggle}
    className={`w-14 h-7 rounded-full relative transition-all duration-300 p-1 ${active ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'}`}
  >
    <div className={`w-5 h-5 bg-white rounded-full shadow-lg transition-all duration-300 ${active ? 'translate-x-7' : 'translate-x-0'}`} />
  </button>
);

export default AdminDashboard;
