
import React, { useState } from 'react';
import { 
  UserPlus, Phone, Send, CheckCircle2, X, Loader2, AlertCircle, AlertTriangle
} from 'lucide-react';
import { CENTERS } from '../constants';
import { registerNewStudent } from '../services/sheetService';
import { useNotification } from './NotificationSystem';

const RegistrationForm: React.FC<{ onSuccess: () => void; onCancel: () => void; isDark?: boolean }> = ({ onSuccess, onCancel, isDark }) => {
  const { showNotification } = useNotification();
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'ذكر',
    mosque: CENTERS[0],
    contact: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [errorCount, setErrorCount] = useState(0);

  const validate = () => {
    if (formData.name.trim().split(' ').length < 3) {
      showNotification("يرجى كتابة الاسم الثلاثي على الأقل", "error");
      return false;
    }
    if (formData.contact.length < 9) {
      showNotification("يرجى إدخال رقم جوال صحيح", "error");
      return false;
    }
    if (!formData.age) {
      showNotification("يرجى إدخال العمر", "error");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return; 

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      // المحاولة الأولى للإرسال
      const success = await registerNewStudent(formData);
      
      if (success) {
        setIsDone(true);
        showNotification("تم إرسال طلبك بنجاح، سيتم مراجعته فوراً", "success");
        setTimeout(onSuccess, 3000);
      } else {
        setErrorCount(prev => prev + 1);
        showNotification("فشل الاتصال بخادم التسجيل، جاري المحاولة بطريقة بديلة...", "info");
        
        // محاولة ثانية بعد تأخير بسيط (كـ Fail-over)
        setTimeout(async () => {
          const secondTry = await registerNewStudent(formData);
          if (secondTry) {
            setIsDone(true);
            showNotification("تم الإرسال بنجاح في المحاولة الثانية ✅", "success");
            setTimeout(onSuccess, 3000);
          } else {
            showNotification("تعذر الإرسال حالياً. يرجى التأكد من اتصال الإنترنت أو التواصل معنا عبر الواتساب.", "error");
            setIsSubmitting(false);
          }
        }, 3000);
      }
    } catch (err) {
      console.error("Registration submit error:", err);
      showNotification("حدث خطأ تقني أثناء معالجة الطلب", "error");
      setIsSubmitting(false);
    }
  };

  if (isDone) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-10 text-center space-y-8 animate-in zoom-in-95 duration-500">
        <div className="w-32 h-32 bg-emerald-500 text-white rounded-[3rem] flex items-center justify-center shadow-2xl animate-bounce">
          <CheckCircle2 size={64} />
        </div>
        <div className="space-y-4">
           <h2 className="text-4xl font-black text-[#004953] dark:text-white leading-tight">طلبك في عهدة الأمناء!</h2>
           <p className="text-slate-500 font-bold text-lg max-w-sm mx-auto leading-relaxed">شكراً لك يا {formData.name.split(' ')[0]}، سيقوم مدير المركز بمراجعة طلبك والتواصل معك عبر الواتساب.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 animate-in fade-in duration-700">
      <div className="bg-[#004953] p-12 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden mb-8 border-b-[10px] border-[#D4AF37]">
         <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-16 -mt-16"></div>
         <button onClick={onCancel} className="absolute top-8 left-8 text-white/40 hover:text-white transition-colors"><X size={28}/></button>
         <h2 className="text-4xl font-black tracking-tight">التحاق بالصرح القرآني</h2>
         <p className="text-emerald-300 font-bold mt-2">انضم لأكثر من ١٠٠٠ طالب في رحاب الوحي</p>
      </div>

      <form onSubmit={handleSubmit} className={`p-10 md:p-14 rounded-[4rem] border-2 shadow-2xl space-y-10 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-50'}`}>
         
         {errorCount > 0 && (
           <div className="p-6 bg-rose-50 dark:bg-rose-950/20 border-2 border-rose-100 dark:border-rose-900/30 rounded-3xl flex items-center gap-4 text-rose-600 dark:text-rose-400">
              <AlertTriangle className="shrink-0" />
              <p className="text-xs font-black">واجهنا صعوبة في الربط السحابي (المحاولة {errorCount}). يرجى التأكد من جودة الإنترنت لديك قبل النقر مجدداً.</p>
           </div>
         )}

         <div className="space-y-8">
            <div className="space-y-3">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-3">الاسم الرباعي للطالب/ة</label>
               <input 
                  className={`w-full p-6 rounded-2xl font-black text-lg outline-none border-2 transition-all focus:border-gold ${isDark ? 'bg-slate-800 text-white border-slate-700' : 'bg-slate-50 border-slate-100 shadow-inner'}`} 
                  placeholder="الاسم الكامل كما في الهوية..."
                  required 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  disabled={isSubmitting}
               />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-3">رقم جوال ولي الأمر</label>
                  <input 
                     className={`w-full p-6 rounded-2xl font-black text-lg outline-none border-2 transition-all focus:border-gold ${isDark ? 'bg-slate-800 text-white border-slate-700' : 'bg-slate-50 border-slate-100 shadow-inner'}`} 
                     placeholder="059xxxxxxx"
                     required 
                     value={formData.contact} 
                     onChange={(e) => setFormData({...formData, contact: e.target.value})} 
                     disabled={isSubmitting}
                  />
               </div>
               <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-3">عمر الطالب</label>
                  <input 
                     type="number" 
                     className={`w-full p-6 rounded-2xl font-black text-lg outline-none border-2 transition-all focus:border-gold ${isDark ? 'bg-slate-800 text-white border-slate-700' : 'bg-slate-50 border-slate-100 shadow-inner'}`} 
                     placeholder="العمر بالسنوات"
                     required 
                     value={formData.age} 
                     onChange={(e) => setFormData({...formData, age: e.target.value})} 
                     disabled={isSubmitting}
                  />
               </div>
            </div>

            <div className="space-y-3">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-3">الجنس</label>
               <div className="grid grid-cols-2 gap-4">
                  {['ذكر', 'أنثى'].map(g => (
                    <button 
                      key={g}
                      type="button"
                      onClick={() => setFormData({...formData, gender: g})}
                      className={`py-4 rounded-2xl font-black text-sm border-2 transition-all ${formData.gender === g ? 'bg-gold/10 border-gold text-royale' : 'border-slate-100 dark:border-slate-800 text-slate-400'}`}
                    >
                      {g}
                    </button>
                  ))}
               </div>
            </div>

            <div className="space-y-3">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-3">المسجد المراد الالتحاق به</label>
               <select 
                  className={`w-full p-6 rounded-2xl font-black text-lg outline-none border-2 transition-all focus:border-gold appearance-none cursor-pointer ${isDark ? 'bg-slate-800 text-white border-slate-700' : 'bg-slate-50 border-slate-100 shadow-inner'}`} 
                  value={formData.mosque} 
                  onChange={(e) => setFormData({...formData, mosque: e.target.value})}
                  disabled={isSubmitting}
               >
                  {CENTERS.map(c => <option key={c} value={c}>{c}</option>)}
               </select>
            </div>
         </div>

         <div className="p-6 bg-amber-50 dark:bg-amber-900/10 rounded-3xl border border-amber-100 dark:border-amber-900/20 flex gap-4">
            <AlertCircle className="text-amber-500 shrink-0" />
            <p className="text-[11px] font-bold text-amber-800 dark:text-amber-300 leading-relaxed italic">ملاحظة: النقر لمرة واحدة كافٍ، سيتم تأمين طلبك في سحابة مدرسة محمد ﷺ فوراً.</p>
         </div>

         <button 
            type="submit" 
            disabled={isSubmitting} 
            className={`w-full py-6 rounded-[2rem] font-black text-xl shadow-2xl transition-all flex items-center justify-center gap-4 ${isSubmitting ? 'bg-slate-400 cursor-not-allowed' : 'bg-royale text-gold hover:scale-[1.02] active:scale-95'}`}
         >
            {isSubmitting ? <Loader2 className="animate-spin" size={28} /> : <Send size={24} />} 
            {isSubmitting ? 'جاري تأمين الطلب سحابياً...' : 'إرسال طلب الانتساب الرسمي'}
         </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
