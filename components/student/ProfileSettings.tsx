
import React, { useState } from 'react';
import { 
  User, Bell, Moon, Sun, Shield, 
  Smartphone, Save, CheckCircle, Info, Palette
} from 'lucide-react';
import { Student } from '../../types';

interface ProfileSettingsProps {
  student: Student;
  isDark: boolean;
  toggleDark: () => void;
}

const ProfileSettings: React.FC<ProfileSettingsProps> = ({ student, isDark, toggleDark }) => {
  const [notifications, setNotifications] = useState({
    dailyReminder: true,
    competitionAlerts: true,
    badgeUnlocked: true,
    parentWeeklyReport: false
  });

  const [saveStatus, setSaveStatus] = useState(false);

  const handleSave = () => {
    setSaveStatus(true);
    // Simulate API call to save preferences
    setTimeout(() => setSaveStatus(false), 2000);
  };

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-700 pb-32">
      
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-[#004953] text-[#D4AF37] rounded-3xl flex items-center justify-center shadow-xl">
             <User size={32} />
          </div>
          <div>
             <h2 className="text-3xl font-black text-royale dark:text-white">إعدادات الملف الشخصي</h2>
             <p className="text-xs font-bold text-slate-400">تحكم في مظهر وتجربة التطبيق الخاصة بك</p>
          </div>
        </div>
        <button 
          onClick={handleSave}
          className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-black transition-all ${saveStatus ? 'bg-emerald-500 text-white' : 'bg-gold text-royale shadow-lg hover:scale-105'}`}
        >
          {saveStatus ? <CheckCircle size={20} /> : <Save size={20} />}
          {saveStatus ? 'تم الحفظ' : 'حفظ التغييرات'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Profile Card Summary */}
        <div className="md:col-span-4 space-y-8">
           <div className={`p-8 rounded-[3rem] border shadow-xl flex flex-col items-center text-center ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
              <div className="w-24 h-24 bg-gradient-to-br from-gold to-amber-700 rounded-[2.5rem] flex items-center justify-center text-4xl font-black text-white mb-6 shadow-2xl">
                 {(student?.name || '?')[0]}
              </div>
              <h4 className="text-xl font-black mb-1">{student?.name || 'طالب الصرح'}</h4>
              <p className="text-xs font-bold text-gold uppercase tracking-widest mb-6">{student?.rank}</p>
              
              <div className="w-full space-y-2 pt-6 border-t border-slate-100 dark:border-slate-800">
                 <div className="flex justify-between text-[10px] font-black uppercase text-slate-400">
                    <span>رقم الهوية</span>
                    <span className="text-royale dark:text-white">{student?.id}</span>
                 </div>
                 <div className="flex justify-between text-[10px] font-black uppercase text-slate-400">
                    <span>المركز</span>
                    <span className="text-royale dark:text-white">{student?.centerName}</span>
                 </div>
              </div>
           </div>

           <div className="bg-royale rounded-3xl p-6 text-white shadow-xl flex items-center gap-4">
              <Shield className="text-gold" />
              <div>
                 <p className="text-sm font-black">حماية البيانات</p>
                 <p className="text-[10px] text-slate-400">سجلاتك محفوظة في سحابة مدرسة محمد ﷺ المشفرة.</p>
              </div>
           </div>
        </div>

        {/* Settings Options */}
        <div className="md:col-span-8 space-y-8">
           
           {/* Theme Settings */}
           <div className={`p-8 rounded-[3rem] border shadow-xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
              <h3 className="text-lg font-black mb-6 flex items-center gap-3">
                 <Palette className="text-gold" /> المظهر والهوية
              </h3>
              <div className="flex gap-4">
                 <button 
                  onClick={() => !isDark && toggleDark()}
                  className={`flex-1 flex flex-col items-center gap-3 p-6 rounded-3xl border-2 transition-all ${isDark ? 'border-gold bg-gold/5' : 'border-slate-100 bg-slate-50'}`}
                 >
                    <Moon className={isDark ? 'text-gold' : 'text-slate-400'} />
                    <span className="text-sm font-black">الوضع الليلي</span>
                 </button>
                 <button 
                  onClick={() => isDark && toggleDark()}
                  className={`flex-1 flex flex-col items-center gap-3 p-6 rounded-3xl border-2 transition-all ${!isDark ? 'border-gold bg-gold/5' : 'border-slate-100 bg-slate-50'}`}
                 >
                    <Sun className={!isDark ? 'text-gold' : 'text-slate-400'} />
                    <span className="text-sm font-black">الوضع النهاري</span>
                 </button>
              </div>
           </div>

           {/* Notification Settings */}
           <div className={`p-8 rounded-[3rem] border shadow-xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
              <h3 className="text-lg font-black mb-6 flex items-center gap-3">
                 <Bell className="text-sky-500" /> الإشعارات والتنبيهات
              </h3>
              <div className="space-y-4">
                 <ToggleOption 
                   label="منبه الورد اليومي" 
                   desc="تذكير لطيف لقراءة وردك وحفظك كل صباح"
                   active={notifications.dailyReminder}
                   onToggle={() => toggleNotification('dailyReminder')}
                 />
                 <ToggleOption 
                   label="تنبيهات المسابقات" 
                   desc="احصل على إشعار فور بدء مسابقة جديدة في مركزك"
                   active={notifications.competitionAlerts}
                   onToggle={() => toggleNotification('competitionAlerts')}
                 />
                 <ToggleOption 
                   label="أوسمة جديدة" 
                   desc="إشعار عند حصولك على وسام فخر جديد"
                   active={notifications.badgeUnlocked}
                   onToggle={() => toggleNotification('badgeUnlocked')}
                 />
                 <ToggleOption 
                   label="تقارير ولي الأمر" 
                   desc="إرسال تقرير أسبوعي تلقائي لولي الأمر عبر الواتساب"
                   active={notifications.parentWeeklyReport}
                   onToggle={() => toggleNotification('parentWeeklyReport')}
                 />
              </div>
           </div>

           {/* Mobile Connect */}
           <div className={`p-8 rounded-[3rem] border shadow-xl flex items-center justify-between ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500 rounded-2xl flex items-center justify-center">
                    <Smartphone />
                 </div>
                 <div>
                    <h4 className="font-black">تطبيق الهاتف</h4>
                    <p className="text-[10px] text-slate-400">ثبت التطبيق على شاشة جوالك للوصول الأسرع</p>
                 </div>
              </div>
              <button className="bg-slate-100 dark:bg-slate-800 px-6 py-3 rounded-2xl font-black text-xs hover:bg-gold hover:text-royale transition-all">تثبيت الآن</button>
           </div>
        </div>
      </div>
    </div>
  );
};

const ToggleOption = ({ label, desc, active, onToggle }: any) => (
  <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all">
     <div className="text-right">
        <p className="text-sm font-black">{label}</p>
        <p className="text-[10px] text-slate-500">{desc}</p>
     </div>
     <button 
       onClick={onToggle}
       className={`w-14 h-8 rounded-full relative transition-all duration-300 p-1 ${active ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-600'}`}
     >
        <div className={`w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 ${active ? 'translate-x-6' : 'translate-x-0'}`}></div>
     </button>
  </div>
);

export default ProfileSettings;
