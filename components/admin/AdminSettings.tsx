import React from 'react';
/**
 * Fix: Added missing 'motion' import from 'framer-motion'
 */
import { motion } from 'framer-motion';
import { 
  Type, ImageIcon, Palette, Globe, 
  ShieldAlert, ShieldCheck, Megaphone, 
  Phone, Mail, Facebook, Youtube, 
  Layout, Target, Lock, Power, UserPlus, Info
} from 'lucide-react';
import { SiteConfig } from '../../types';

interface Props {
  config: SiteConfig;
  onUpdate: (key: string, value: any) => void;
  isDark: boolean;
}

const AdminSettings: React.FC<Props> = ({ config, onUpdate, isDark }) => {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
        
        {/* Section 1: Brand & Content */}
        <div className="space-y-10">
          <SettingsCard title="هوية الواجهة والترحيب" icon={<Type className="text-emerald-500"/>} isDark={isDark}>
            <div className="space-y-8">
              <InputField label="اسم الصرح (Site Title)" value={config.siteTitle} onChange={(v) => onUpdate('siteTitle', v)} isDark={isDark} />
              <InputField label="العنوان الترحيبي العريض" value={config.heroTitle} onChange={(v) => onUpdate('heroTitle', v)} isDark={isDark} />
              <TextAreaField label="الوصف الفرعي للمنصة" value={config.heroSubtitle} onChange={(v) => onUpdate('heroSubtitle', v)} isDark={isDark} />
              
              <div className="pt-8 border-t dark:border-slate-800">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${isDark ? 'bg-gold/10' : 'bg-gold/5'}`}><Megaphone size={16} className="text-gold"/></div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">شريط الإعلانات المتحرك</span>
                  </div>
                  <Toggle active={config.showAnnouncement} onToggle={() => onUpdate('showAnnouncement', !config.showAnnouncement)} label="تفعيل" />
                </div>
                <TextAreaField label="" value={config.announcement} onChange={(v) => onUpdate('announcement', v)} isDark={isDark} placeholder="اكتب نص الإعلان الذي سيظهر في أعلى الموقع..." />
              </div>
            </div>
          </SettingsCard>

          <SettingsCard title="الألوان والمؤثرات" icon={<Palette className="text-gold"/>} isDark={isDark}>
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-8">
                 <ColorControl label="اللون الزمردي" value={config.primaryEmerald} onChange={(v) => onUpdate('primaryEmerald', v)} isDark={isDark} />
                 <ColorControl label="اللون الذهبي" value={config.primaryGold} onChange={(v) => onUpdate('primaryGold', v)} isDark={isDark} />
              </div>
              <InputField label="رابط صورة الغلاف الرئيسية" value={config.heroImageUrl} onChange={(v) => onUpdate('heroImageUrl', v)} icon={<ImageIcon size={14}/>} isDark={isDark} />
              <div className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-dashed dark:border-slate-700 flex items-center gap-4">
                <Info size={20} className="text-slate-400 shrink-0" />
                <p className="text-[9px] font-bold text-slate-500 leading-relaxed italic">يتم تحديث الهوية البصرية للموقع لحظياً فور نشر التغييرات. تأكد من استخدام روابط صور آمنة (HTTPS).</p>
              </div>
            </div>
          </SettingsCard>
        </div>

        {/* Section 2: Core System & Waqf */}
        <div className="space-y-10">
          <SettingsCard title="الأمن وحالة التشغيل" icon={<ShieldAlert className="text-rose-500"/>} isDark={isDark}>
            <div className="space-y-8">
              <div className={`p-6 rounded-3xl flex items-center justify-between transition-all ${config.maintenanceMode ? 'bg-rose-500/10 border-2 border-rose-500/30' : 'bg-slate-50 dark:bg-slate-900/50 border-2 border-transparent'}`}>
                 <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-colors ${config.maintenanceMode ? 'bg-rose-500 text-white' : 'bg-white dark:bg-slate-800 text-slate-400'}`}><Power size={24}/></div>
                    <div>
                       <p className={`font-black text-sm ${config.maintenanceMode ? 'text-rose-600' : ''}`}>وضع الصيانة العام</p>
                       <p className="text-[10px] text-slate-500 font-bold mt-1">حظر الدخول لكافة المستخدمين للتحديثات التقنية</p>
                    </div>
                 </div>
                 <Toggle active={config.maintenanceMode} onToggle={() => onUpdate('maintenanceMode', !config.maintenanceMode)} />
              </div>

              <div className={`p-6 rounded-3xl flex items-center justify-between transition-all ${config.registrationOpen ? 'bg-emerald-500/10 border-2 border-emerald-500/30' : 'bg-slate-50 dark:bg-slate-900/50 border-2 border-transparent'}`}>
                 <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-colors ${config.registrationOpen ? 'bg-emerald-500 text-white' : 'bg-white dark:bg-slate-800 text-slate-400'}`}><UserPlus size={24}/></div>
                    <div>
                       <p className={`font-black text-sm ${config.registrationOpen ? 'text-emerald-600' : ''}`}>استقبال الطلاب الجدد</p>
                       <p className="text-[10px] text-slate-500 font-bold mt-1">تفعيل أو تعطيل نموذج التسجيل في الصفحة الرئيسية</p>
                    </div>
                 </div>
                 <Toggle active={config.registrationOpen} onToggle={() => onUpdate('registrationOpen', !config.registrationOpen)} />
              </div>

              <div className="grid grid-cols-1 gap-6 pt-4 border-t dark:border-slate-800">
                 <InputField label="رمز PIN السيادي للمدير" value={config.adminPin} onChange={(v) => onUpdate('adminPin', v)} icon={<Lock size={14}/>} isDark={isDark} type="password" />
                 <InputField label="نص الحقوق أسفل الموقع" value={config.footerText} onChange={(v) => onUpdate('footerText', v)} isDark={isDark} />
              </div>
            </div>
          </SettingsCard>

          <SettingsCard title="رواق الوقف والتمويل" icon={<Target className="text-blue-500"/>} isDark={isDark}>
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <InputField label="الهدف المالي للمرحلة ($)" value={config.waqfTarget.toString()} onChange={(v) => onUpdate('waqfTarget', parseInt(v) || 0)} isDark={isDark} type="number" />
                <InputField label="نسبة الإنجاز الفعلية (%)" value={config.waqfProgress.toString()} onChange={(v) => onUpdate('waqfProgress', parseInt(v) || 0)} isDark={isDark} type="number" />
              </div>
              <div className={`p-8 rounded-[2.5rem] border shadow-inner ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-50'}`}>
                 <div className="flex justify-between items-end mb-4">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">معاينة مؤشر الوقف العام</p>
                    <p className="text-2xl font-black text-emerald-500">{config.waqfProgress}%</p>
                 </div>
                 <div className="w-full h-4 bg-white dark:bg-slate-800 rounded-full overflow-hidden p-1 shadow-md">
                    {/* Fix: 'motion' is now imported correctly above */}
                    <motion.div initial={{ width: 0 }} animate={{ width: `${config.waqfProgress}%` }} className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full" />
                 </div>
              </div>
            </div>
          </SettingsCard>
        </div>

      </div>
    </div>
  );
};

const SettingsCard = ({ title, icon, children, isDark }: any) => (
  <div className={`p-10 rounded-[3.5rem] border shadow-2xl relative overflow-hidden transition-all duration-500 ${isDark ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-100'}`}>
    <div className="flex items-center gap-5 mb-10 border-b dark:border-slate-800/50 pb-8">
       <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
          {icon}
       </div>
       <h3 className={`font-black text-2xl tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>{title}</h3>
    </div>
    {children}
  </div>
);

const InputField = ({ label, value, onChange, icon, isDark, type = "text" }: any) => (
  <div className="space-y-3">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">{label}</label>
    <div className="relative">
      {icon && <div className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400">{icon}</div>}
      <input 
        type={type}
        className={`w-full ${icon ? 'pr-14' : 'pr-6'} pl-6 py-5 rounded-2xl outline-none font-black text-sm border-2 transition-all focus:border-gold ${isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-100 text-slate-900'}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  </div>
);

const TextAreaField = ({ label, value, onChange, isDark, placeholder }: any) => (
  <div className="space-y-3">
    {label && <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">{label}</label>}
    <textarea 
      rows={3}
      placeholder={placeholder}
      className={`w-full p-6 rounded-2xl outline-none font-bold text-sm border-2 transition-all focus:border-gold resize-none ${isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-100 text-slate-900'}`}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

const ColorControl = ({ label, value, onChange, isDark }: any) => (
  <div className="space-y-3">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">{label}</label>
    <div className="flex gap-4">
      <input 
        type="color" 
        value={value} 
        onChange={(e) => onChange(e.target.value)} 
        className={`w-14 h-14 rounded-2xl cursor-pointer p-1 border-4 ${isDark ? 'border-slate-800' : 'border-white shadow-xl'}`} 
      />
      <div className={`flex-1 flex items-center px-6 rounded-2xl font-mono text-xs border-2 ${isDark ? 'bg-slate-900 border-slate-800 text-gold' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
        {value}
      </div>
    </div>
  </div>
);

const Toggle = ({ active, onToggle, label }: { active: boolean, onToggle: () => void, label?: string }) => (
  <div className="flex items-center gap-4">
    {label && <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</span>}
    <button 
      onClick={onToggle}
      className={`w-16 h-8 rounded-full relative transition-all duration-300 p-1 shadow-inner ${active ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'}`}
    >
      <div className={`w-6 h-6 bg-white rounded-full shadow-lg transition-all duration-300 ${active ? 'translate-x-8' : 'translate-x-0'}`} />
    </button>
  </div>
);

export default AdminSettings;