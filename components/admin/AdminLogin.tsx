
import React, { useState } from 'react';
import { ShieldCheck, Lock, ArrowLeft, Loader2, Info } from 'lucide-react';
import { AdminSheetService } from '../../services/AdminSheetService';

const AdminLogin: React.FC<{ onAuth: () => void; isDark: boolean }> = ({ onAuth, isDark }) => {
  const [pin, setPin] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    // التحقق من الرمز (الافتراضي هو 2025)
    const success = await AdminSheetService.authenticateAdmin(pin);
    if (success) {
      onAuth();
    } else {
      setError('الرمز المدخل غير صحيح. يرجى مراجعة إدارة النظام.');
    }
    setIsLoading(false);
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-6 ${isDark ? 'bg-[#0a0f1d]' : 'bg-slate-50'}`}>
      <div className={`w-full max-w-md p-10 md:p-14 rounded-[4rem] border shadow-2xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'} text-center relative overflow-hidden`}>
        <div className="absolute top-0 left-0 w-full h-2 bg-gold"></div>
        
        <div className="w-24 h-24 bg-[#004953] rounded-[2.5rem] flex items-center justify-center text-[#D4AF37] mx-auto mb-10 shadow-2xl border border-white/5 rotate-3">
           <ShieldCheck size={48} />
        </div>
        
        <h2 className={`text-3xl font-black mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>منطقة السيادة</h2>
        <p className="text-slate-500 font-bold text-sm mb-10">يرجى إدخال رمز التحقق الخاص بالإدارة (PIN)</p>

        <form onSubmit={handleLogin} className="space-y-8">
           <div className="relative">
              <div className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400">
                <Lock size={22} />
              </div>
              <input 
                type="password"
                placeholder="••••"
                maxLength={4}
                className={`w-full pr-16 pl-6 py-6 rounded-[2rem] outline-none font-black text-2xl text-center tracking-[1.5em] focus:ring-4 ring-gold/10 transition-all border-2 ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-100 text-slate-900'}`}
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                autoFocus
              />
           </div>
           
           {error && <p className="text-rose-500 font-black text-xs animate-shake bg-rose-500/10 py-3 rounded-xl">{error}</p>}

           <button 
             type="submit"
             disabled={isLoading || pin.length < 4}
             className="w-full bg-[#004953] text-[#D4AF37] py-6 rounded-[2rem] font-black shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 disabled:opacity-50"
           >
              {isLoading ? <Loader2 className="animate-spin" /> : "دخول مركز القيادة"}
           </button>
        </form>

        <div className="mt-10 p-4 bg-amber-50 dark:bg-amber-900/10 rounded-2xl flex items-center gap-3 border border-amber-100 dark:border-amber-900/20">
           <Info size={16} className="text-amber-500 shrink-0" />
           <p className="text-[10px] font-bold text-amber-700 dark:text-amber-300 text-right leading-relaxed">تنبيه: رمز الدخول الافتراضي للنظام هو "2025". يرجى تغييره من الإعدادات لاحقاً.</p>
        </div>

        <button 
          onClick={() => window.location.reload()}
          className="mt-8 text-slate-400 font-black text-xs flex items-center gap-2 mx-auto hover:text-gold transition-colors"
        >
          <ArrowLeft size={16} /> العودة للصفحة الرئيسية
        </button>
      </div>
    </div>
  );
};

export default AdminLogin;
