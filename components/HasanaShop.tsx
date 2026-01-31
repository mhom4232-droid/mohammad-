
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, Star, Zap, Crown, Shield, 
  Palette, Lock, CheckCircle2, Sparkles, Flame,
  Ticket, Utensils, BookOpen, Shirt, Gift, Loader2, X, ArrowLeft
} from 'lucide-react';
import { Student } from '../types';
import { useNotification } from './NotificationSystem';
import { updateStudentInCloud, postActivityLog } from '../services/sheetService';
import confetti from 'canvas-confetti';

interface ShopItem {
  id: string;
  name: string;
  desc: string;
  price: number;
  icon: React.ReactNode;
  category: 'digital' | 'coupon';
  color: string;
}

const ITEMS: ShopItem[] = [
  { id: 'c1', name: 'كوبون مكتبة النجاح', desc: 'خصم ٢٠٪ على كافة الأدوات المدرسية والكتب.', price: 2000, icon: <BookOpen />, category: 'coupon', color: 'bg-indigo-600' },
  { id: 'c2', name: 'وجبة تكريم (مطعم السعيد)', desc: 'وجبة غداء متكاملة مجانية للحاصلين على ختمة جزء.', price: 5000, icon: <Utensils />, category: 'coupon', color: 'bg-rose-500' },
  { id: 'c3', name: 'قسيمة شراء ملابس', desc: 'قسيمة شراء بقيمة ١٠٠ شيكل من أرقى محلات النصيرات.', price: 10000, icon: <Shirt />, category: 'coupon', color: 'bg-emerald-600' },
  { id: 'f1', name: 'درع الزمرد الرقمي', desc: 'إطار مشع يحيط بصورتك الشخصية في لوحة الشرف العالمية.', price: 1500, icon: <Shield />, category: 'digital', color: 'bg-gold' },
  { id: 'f2', name: 'لقب "سفير النور"', desc: 'لقب ملكي يظهر بجانب اسمك في كافة تقارير المدرسة.', price: 15000, icon: <Crown />, category: 'digital', color: 'bg-royale' },
];

const HasanaShop: React.FC<{ student: Student; isDark?: boolean }> = ({ student, isDark }) => {
  const { showNotification } = useNotification();
  const [currentPoints, setCurrentPoints] = useState(student.points || 0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmItem, setConfirmItem] = useState<ShopItem | null>(null);
  const [successCoupon, setSuccessCoupon] = useState<{item: ShopItem, code: string} | null>(null);

  const handleConfirmPurchase = async () => {
    if (!confirmItem) return;
    setIsProcessing(true);

    // 1. الخصم المنطقي
    const newPoints = currentPoints - confirmItem.price;
    const updatedStudent = { ...student, points: newPoints, xp: newPoints };

    // 2. تحديث السحابة
    const success = await updateStudentInCloud(updatedStudent);
    
    if (success) {
      setCurrentPoints(newPoints);
      const couponCode = `HM-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
      
      // 3. توثيق العملية
      await postActivityLog({
        adminName: student.name,
        action: `استبدال مكافأة: ${confirmItem.name}`,
        target: 'متجر الحسنات',
        status: 'success',
        timestamp: new Date().toISOString()
      });

      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#D4AF37', '#004953'] });
      setSuccessCoupon({ item: confirmItem, code: couponCode });
      setConfirmItem(null);
      showNotification(`مبارك! تم إصدار قسيمة ${confirmItem.name}`, "success");
    } else {
      showNotification("فشل الاتصال بخادم المكافآت، يرجى المحاولة لاحقاً", "error");
    }
    setIsProcessing(false);
  };

  return (
    <div className="space-y-12 py-10 animate-in fade-in duration-1000">
      {/* Imperial Header */}
      <div className="bg-gradient-to-br from-[#004953] to-slate-900 rounded-[4rem] p-12 text-white relative overflow-hidden border-b-[12px] border-[#D4AF37] shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-[100px]"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-8">
            <div className="w-24 h-24 bg-gold text-royale rounded-3xl flex items-center justify-center shadow-2xl rotate-3">
              <ShoppingBag size={48} />
            </div>
            <div>
              <h2 className="text-4xl font-black tracking-tight">سوق "بركة النصيرات"</h2>
              <p className="text-slate-400 font-bold mt-2">حوّل نقاط إنجازك إلى مكافآت واقعية تدعم مسيرتك</p>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-xl px-10 py-6 rounded-[2.5rem] border border-white/10 text-center shadow-inner">
            <p className="text-[10px] font-black text-gold uppercase mb-2">رصيدك من الحسنات الرقمية</p>
            <div className="flex items-center justify-center gap-3">
              <Zap className="text-gold fill-gold animate-pulse" />
              <span className="text-5xl font-black tracking-tighter">{currentPoints.toLocaleString()}</span>
              <span className="text-xs font-bold text-slate-400">XP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 px-4">
        {ITEMS.map((item) => (
          <motion.div key={item.id} whileHover={{ y: -10 }} className={`p-8 rounded-[3.5rem] border-2 shadow-xl flex flex-col gap-6 transition-all h-full ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-slate-200/50 hover:border-gold/30'}`}>
            <div className={`w-16 h-16 rounded-[1.8rem] flex items-center justify-center text-white shadow-lg ${item.color}`}>
              {React.cloneElement(item.icon as any, { size: 32 })}
            </div>
            <div className="space-y-2 flex-1">
              <div className="flex justify-between items-start">
                 <h4 className="text-xl font-black text-royale dark:text-white leading-tight">{item.name}</h4>
                 {item.category === 'coupon' && <Ticket className="text-gold" size={18} />}
              </div>
              <p className="text-slate-400 font-bold text-[11px] leading-relaxed">{item.desc}</p>
            </div>
            <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-slate-400 uppercase">التكلفة:</span>
                <div className="flex items-center gap-2">
                  <Zap className="text-gold w-4 h-4" />
                  <span className="font-black text-xl text-gold">{item.price.toLocaleString()}</span>
                </div>
              </div>
              <button 
                onClick={() => setConfirmItem(item)}
                disabled={currentPoints < item.price}
                className={`w-full py-4 rounded-2xl font-black text-[11px] transition-all shadow-md ${currentPoints < item.price ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-royale text-gold hover:scale-105 active:scale-95'}`}
              >
                {currentPoints < item.price ? 'رصيد غير كافٍ' : 'شراء المكافأة'}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {confirmItem && (
          <div className="fixed inset-0 z-[500] flex items-center justify-center p-6 backdrop-blur-2xl bg-black/60">
             <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`w-full max-w-md p-10 rounded-[4rem] border-4 border-gold shadow-2xl text-center relative overflow-hidden ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
                <div className="w-20 h-20 bg-gold/10 text-gold rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-inner"><Star size={40} className="fill-gold" /></div>
                <h3 className="text-3xl font-black mb-4">تأكيد الاستبدال</h3>
                <p className="text-slate-500 font-bold leading-relaxed mb-10">هل ترغب في استبدال <span className="text-gold font-black">{confirmItem.price.toLocaleString()} حسنة</span> مقابل <br /> <span className="text-royale dark:text-white font-black">"{confirmItem.name}"</span>؟</p>
                
                <div className="flex gap-4">
                   <button 
                     onClick={handleConfirmPurchase}
                     disabled={isProcessing}
                     className="flex-1 bg-royale text-gold py-5 rounded-[1.8rem] font-black text-lg shadow-xl flex items-center justify-center gap-3 hover:scale-105 transition-all disabled:opacity-50"
                   >
                      {isProcessing ? <Loader2 className="animate-spin" /> : "نعم، استبدل الآن"}
                   </button>
                   <button onClick={() => setConfirmItem(null)} className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-400 py-5 rounded-[1.8rem] font-black">إلغاء</button>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Success Modal / Coupon View */}
      <AnimatePresence>
        {successCoupon && (
          <div className="fixed inset-0 z-[550] flex items-center justify-center p-6 backdrop-blur-3xl bg-emerald-950/40">
             <motion.div initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-full max-w-lg bg-white rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(16,185,129,0.4)] overflow-hidden relative border-4 border-emerald-500">
                <div className="p-10 bg-emerald-600 text-white text-center">
                   <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl animate-bounce">
                      <CheckCircle2 size={64} />
                   </div>
                   <h3 className="text-4xl font-black">تم الإصدار بنجاح!</h3>
                   <p className="text-emerald-100 font-bold mt-2">صور الشاشة وراجع الإدارة لتفعيل الكوبون</p>
                </div>
                <div className="p-12 text-center space-y-8">
                   <div className="bg-slate-50 border-4 border-dashed border-slate-200 p-8 rounded-[2.5rem]">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">رمز التحقق الفريد</p>
                      <p className="text-5xl font-black text-royale tracking-widest">{successCoupon.code}</p>
                   </div>
                   <div className="text-right space-y-2">
                      <p className="font-black text-xl text-royale">{successCoupon.item.name}</p>
                      <p className="text-xs font-bold text-slate-400">تاريخ الإصدار: {new Date().toLocaleDateString('ar-SA')}</p>
                   </div>
                   <button onClick={() => setSuccessCoupon(null)} className="w-full bg-royale text-white py-6 rounded-[2rem] font-black text-xl shadow-xl flex items-center justify-center gap-4">
                      تم الحفظ، العودة للمتجر <ArrowLeft />
                   </button>
                </div>
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-bl-full"></div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HasanaShop;
