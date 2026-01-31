
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Phone, Mail, MapPin, Send, MessageCircle, 
  Instagram, Facebook, Twitter, CheckCircle2,
  Clock, Globe, Info, Loader2
} from 'lucide-react';
import { sendSupportMessage } from '../services/sheetService';
import { useNotification } from './NotificationSystem';

const ContactSection: React.FC<{ isDark?: boolean }> = ({ isDark }) => {
  const { showNotification } = useNotification();
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    subject: 'استفسار عن تسجيل جديد',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      showNotification("يرجى ملء جميع الحقول الإلزامية", "error");
      return;
    }

    setIsSending(true);
    const success = await sendSupportMessage(formData);
    
    if (success) {
      setSubmitted(true);
      showNotification("تم إرسال رسالتك للإدارة بنجاح", "success");
      setFormData({ name: '', phone: '', subject: 'استفسار عن تسجيل جديد', message: '' });
      setTimeout(() => setSubmitted(false), 8000);
    } else {
      showNotification("حدث خطأ أثناء الإرسال، حاول لاحقاً", "error");
    }
    setIsSending(false);
  };

  return (
    <div id="support-section" className="py-16 space-y-16">
      <div className="text-center max-w-2xl mx-auto space-y-4 px-4">
        <div className="inline-flex items-center gap-2 bg-gold/10 px-4 py-1.5 rounded-full border border-gold/20 text-gold text-[10px] font-black uppercase tracking-widest">
           <MessageCircle size={14} /> اتصل بنا الآن
        </div>
        <h2 className={`text-4xl md:text-5xl font-black ${isDark ? 'text-white' : 'text-royale'}`}>بوابة <span className="text-gold">الدعم والمساندة</span></h2>
        <p className="text-slate-500 font-bold text-lg">يسعدنا استقبال استفساراتكم واقتراحاتكم لتطوير العمل القرآني في صرحنا.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 px-4">
        {/* Info Column */}
        <div className="lg:col-span-5 space-y-8">
          <div className={`p-10 rounded-[3.5rem] border shadow-xl relative overflow-hidden transition-all ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
            <div className="absolute top-0 left-0 w-32 h-32 bg-gold/5 rounded-full blur-3xl -ml-16 -mt-16"></div>
            <h3 className="text-2xl font-black mb-10 flex items-center gap-4 relative z-10">
              <Info className="text-gold" /> بيانات التواصل المباشر
            </h3>
            <div className="space-y-8 relative z-10">
              <ContactInfoItem icon={<Phone />} title="الخط الساخن" value="059-911-2222" sub="متاح واتساب طوال اليوم" />
              <ContactInfoItem icon={<MapPin />} title="المقر الرئيسي" value="النصيرات - المخيم الجديد" sub="بجوار مدرسة العروبة" />
              <ContactInfoItem icon={<Mail />} title="المراسلات الرسمية" value="support@hafiz.ps" sub="للتعاون والتقارير الأكاديمية" />
            </div>

            <div className="mt-12 pt-10 border-t border-slate-50 dark:border-slate-800 flex justify-center gap-6 relative z-10">
               <SocialIcon icon={<Instagram />} />
               <SocialIcon icon={<Facebook />} />
               <SocialIcon icon={<MessageCircle />} />
            </div>
          </div>

          <div className="bg-emerald-600 p-10 rounded-[3.5rem] text-white shadow-2xl flex items-center gap-8 group relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
             <div className="w-20 h-20 bg-white/20 rounded-[2rem] flex items-center justify-center shrink-0 group-hover:rotate-12 transition-transform shadow-xl">
                <Clock size={40} />
             </div>
             <div>
                <p className="font-black text-2xl">ساعات العمل</p>
                <p className="text-emerald-100 font-bold mt-1">يومياً من الفجر حتى صلاة العشاء</p>
             </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-7">
          <div className={`p-10 md:p-14 rounded-[4rem] border shadow-2xl relative overflow-hidden transition-all ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
             {submitted ? (
               <div className="flex flex-col items-center justify-center py-20 text-center space-y-8 animate-in zoom-in-95">
                  <div className="w-32 h-32 bg-emerald-500 text-white rounded-[3rem] flex items-center justify-center shadow-[0_20px_50px_rgba(16,185,129,0.3)] animate-bounce">
                     <CheckCircle2 size={64} />
                  </div>
                  <div className="space-y-4">
                     <h4 className="text-3xl font-black text-royale dark:text-white">تم استلام رسالتكم</h4>
                     <p className="text-slate-500 font-bold max-w-sm mx-auto leading-relaxed">شكراً لتواصلك، سيقوم فريق الإدارة بمراجعة طلبك والرد عليك عبر الواتساب في أقرب وقت.</p>
                  </div>
                  <button onClick={() => setSubmitted(false)} className="text-gold font-black text-sm border-b-2 border-gold/20 pb-1 hover:border-gold transition-all">إرسال رسالة أخرى</button>
               </div>
             ) : (
               <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">اسمك الكامل</label>
                        <input 
                          required 
                          className={`w-full p-6 rounded-2xl font-bold outline-none border-2 transition-all ${isDark ? 'bg-slate-800 border-slate-700 text-white focus:border-gold/50' : 'bg-slate-50 border-slate-100 focus:border-gold/50 shadow-inner'}`} 
                          placeholder="أدخل اسمك هنا..." 
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                     </div>
                     <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">رقم الجوال (واتساب)</label>
                        <input 
                          required 
                          className={`w-full p-6 rounded-2xl font-bold outline-none border-2 transition-all ${isDark ? 'bg-slate-800 border-slate-700 text-white focus:border-gold/50' : 'bg-slate-50 border-slate-100 focus:border-gold/50 shadow-inner'}`} 
                          placeholder="059xxxxxxxx" 
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        />
                     </div>
                  </div>
                  <div className="space-y-3">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">ما هو موضوع استفسارك؟</label>
                     <select 
                        className={`w-full p-6 rounded-2xl font-bold outline-none border-2 transition-all appearance-none cursor-pointer ${isDark ? 'bg-slate-800 border-slate-700 text-white focus:border-gold/50' : 'bg-slate-50 border-slate-100 focus:border-gold/50 shadow-inner'}`}
                        value={formData.subject}
                        onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      >
                        <option>استفسار عن تسجيل جديد</option>
                        <option>بلاغ عن مشكلة في حساب الطالب</option>
                        <option>طلب مساعدة تقنية</option>
                        <option>مقترح لتطوير صرح التابعين</option>
                        <option>أخرى</option>
                     </select>
                  </div>
                  <div className="space-y-3">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">تفاصيل الرسالة</label>
                     <textarea 
                        required 
                        rows={5} 
                        className={`w-full p-6 rounded-2xl font-bold outline-none border-2 transition-all resize-none ${isDark ? 'bg-slate-800 border-slate-700 text-white focus:border-gold/50' : 'bg-slate-50 border-slate-100 focus:border-gold/50 shadow-inner'}`} 
                        placeholder="اكتب رسالتك هنا بكل وضوح..." 
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                      />
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSending}
                    className="w-full bg-royale text-gold py-6 rounded-[2.2rem] font-black text-xl shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 disabled:opacity-50 group"
                  >
                     {isSending ? <Loader2 className="animate-spin w-8 h-8" /> : <Send className="w-7 h-7 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />} 
                     إرسال الرسالة لمركز القيادة
                  </button>
               </form>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactInfoItem = ({ icon, title, value, sub }: any) => (
  <div className="flex items-start gap-6 group">
     <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 text-slate-400 rounded-2xl flex items-center justify-center group-hover:bg-gold group-hover:text-royale transition-all shadow-md shrink-0">
        {React.cloneElement(icon, { size: 32 })}
     </div>
     <div className="space-y-1">
        <h4 className="font-black text-slate-800 dark:text-white text-sm">{title}</h4>
        <p className="font-black text-royale dark:text-gold text-2xl leading-none tracking-tight">{value}</p>
        <p className="text-[11px] font-bold text-slate-400 mt-1">{sub}</p>
     </div>
  </div>
);

const SocialIcon = ({ icon }: any) => (
  <a href="#" className="w-12 h-12 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center hover:bg-gold hover:text-royale transition-all shadow-xl group">
    {React.cloneElement(icon, { size: 24, className: 'group-hover:scale-110 transition-transform' })}
  </a>
);

export default ContactSection;
