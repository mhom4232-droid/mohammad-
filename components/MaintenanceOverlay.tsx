
import React from 'react';
import { Construction, ShieldCheck, Lock, Clock, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  onAdminAccess: () => void;
  isDark: boolean;
}

const MaintenanceOverlay: React.FC<Props> = ({ onAdminAccess, isDark }) => {
  return (
    <div className={`fixed inset-0 z-[1000] flex items-center justify-center p-6 ${isDark ? 'bg-[#050810]' : 'bg-slate-50'}`}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/20 rounded-full blur-[120px] -mr-64 -mt-64"></div>
         <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] -ml-64 -mb-64"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`w-full max-w-2xl p-12 md:p-20 rounded-[4.5rem] border-4 border-gold shadow-2xl text-center relative overflow-hidden ${isDark ? 'bg-slate-900 border-opacity-30' : 'bg-white'}`}
      >
        <div className="w-32 h-32 bg-gold/10 text-gold rounded-[3rem] flex items-center justify-center mx-auto mb-10 shadow-2xl animate-bounce">
           <Construction size={64} />
        </div>

        <h2 className={`text-4xl md:text-6xl font-black mb-6 tracking-tighter ${isDark ? 'text-white' : 'text-royale'}`}>نعملُ على <span className="text-gold">تطويرِ الصرحِ</span></h2>
        <p className="text-slate-500 font-bold text-xl leading-relaxed mb-12">
          نحنُ الآن في عمليةِ تحديثٍ تقنيٍّ شاملةٍ لضمانِ أفضلِ تجربةٍ لطلابِ مدرسةِ محمد ﷺ. سنعودُ قريباً بإذنِ الله.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
           <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/50 flex items-center gap-4 border border-transparent hover:border-gold/20 transition-all">
              <Clock className="text-gold" />
              <div className="text-right">
                 <p className="text-[10px] font-black text-slate-400 uppercase">الوقت المتوقع</p>
                 <p className="text-sm font-black">خلال 60 دقيقة</p>
              </div>
           </div>
           <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/50 flex items-center gap-4 border border-transparent hover:border-gold/20 transition-all">
              <MessageSquare className="text-emerald-500" />
              <div className="text-right">
                 <p className="text-[10px] font-black text-slate-400 uppercase">للحالات العاجلة</p>
                 <p className="text-sm font-black">059-911-2222</p>
              </div>
           </div>
        </div>

        <button 
          onClick={onAdminAccess}
          className="flex items-center gap-2 mx-auto px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-gold transition-all"
        >
           <Lock size={14} /> دخول المسؤولين فقط
        </button>
      </motion.div>
    </div>
  );
};

export default MaintenanceOverlay;
