
import React from 'react';
import { Heart, Mail, Phone, MapPin, Facebook, Instagram, Twitter, MessageCircle, Crown, ShieldCheck } from 'lucide-react';

const Footer: React.FC<{ isDark?: boolean }> = ({ isDark }) => {
  return (
    <footer className={`pt-20 pb-10 border-t ${isDark ? 'bg-[#0a0f1d] border-slate-800 text-slate-100' : 'bg-slate-900 border-slate-800 text-white'}`}>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
        
        {/* Branding Column */}
        <div className="space-y-8">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-gold text-royale rounded-2xl flex items-center justify-center shadow-xl">
                <Crown size={28} />
             </div>
             <h2 className="text-2xl font-black tracking-tight">مدرسة محمد ﷺ</h2>
          </div>
          <p className="text-slate-400 font-medium leading-relaxed">
            صرح قرآني رائد في قطاع غزة - النصيرات، يسعى لتربية جيل متمسك بالوحي، متسلح بالعلم والتقوى.
          </p>
          <div className="flex gap-4">
             <SocialIcon icon={<Facebook />} />
             <SocialIcon icon={<Instagram />} />
             <SocialIcon icon={<Twitter />} />
             <SocialIcon icon={<MessageCircle />} />
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-8">
           <h3 className="text-xl font-black text-gold">روابط سريعة</h3>
           <ul className="space-y-4 font-bold text-slate-400">
              <li><a href="#" className="hover:text-gold transition-colors">بوابة الطالب</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">لوحة الشرف</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">مشروع الإعمار</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">رواق السند</a></li>
           </ul>
        </div>

        {/* Support & Values */}
        <div className="space-y-8">
           <h3 className="text-xl font-black text-gold">قيمنا المركزية</h3>
           <ul className="space-y-4">
              <ValueItem label="الإتقان في الحفظ" />
              <ValueItem label="الخلق الرباني" />
              <ValueItem label="التطوير التقني" />
              <ValueItem label="العمل المؤسسي" />
           </ul>
        </div>

        {/* Location & Contact */}
        <div className="space-y-8">
           <h3 className="text-xl font-black text-gold">تواصل معنا</h3>
           <div className="space-y-6">
              <ContactItem icon={<Phone size={18} />} text="059-911-2222" />
              <ContactItem icon={<Mail size={18} />} text="info@hafiz.ps" />
              <ContactItem icon={<MapPin size={18} />} text="النصيرات، المخيم الجديد" />
           </div>
           <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex items-center gap-4">
              <ShieldCheck className="text-emerald-500" />
              <p className="text-xs font-bold text-slate-400 leading-tight">كافة البيانات مشفرة<br />ومحفوظة في سحابة مؤمنة</p>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
         <p className="text-xs font-black text-slate-500 uppercase tracking-widest">جميع الحقوق محفوظة © {new Date().getFullYear()} مدرسة محمد ﷺ</p>
         <div className="flex items-center gap-2 text-slate-500 font-bold text-xs">
            صُنع بحب <Heart size={14} className="text-rose-500 fill-current" /> في قلب غزة
         </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ icon }: any) => (
  <a href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-gold hover:text-royale transition-all shadow-lg">{icon}</a>
);

const ValueItem = ({ label }: any) => (
  <li className="flex items-center gap-3 text-slate-400 font-bold text-sm">
     <div className="w-1.5 h-1.5 bg-gold rounded-full"></div>
     {label}
  </li>
);

const ContactItem = ({ icon, text }: any) => (
  <div className="flex items-center gap-4 text-slate-400 font-bold text-sm">
     <div className="text-gold">{icon}</div>
     {text}
  </div>
);

export default Footer;
