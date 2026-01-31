
import React, { useState, useEffect } from 'react';
import { Smartphone, Download, X, Crown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PWAInstallPrompt: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // Show prompt after 5 seconds to not annoy user immediately
      setTimeout(() => setShowPrompt(true), 5000);
    });

    window.addEventListener('appinstalled', () => {
      setDeferredPrompt(null);
      setShowPrompt(false);
      console.log('PWA was installed');
    });
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`User response to install prompt: ${outcome}`);
    setDeferredPrompt(null);
    setShowPrompt(false);
  };

  return (
    <AnimatePresence>
      {showPrompt && (
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-24 left-4 right-4 md:bottom-10 md:left-1/2 md:-translate-x-1/2 md:max-w-xl z-[150]"
        >
          <div className="bg-gold text-royale p-6 md:p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-2 border-white/20 flex items-center justify-between gap-6 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Crown size={80} />
            </div>
            
            <div className="flex items-center gap-5 relative z-10">
              <div className="w-14 h-14 bg-royale text-gold rounded-2xl flex items-center justify-center shadow-xl shrink-0">
                <Smartphone size={28} />
              </div>
              <div className="text-right">
                <h4 className="font-black text-lg leading-tight flex items-center gap-2">ثبت تطبيق المدرسة <Sparkles size={16} /></h4>
                <p className="text-xs font-bold opacity-80 mt-1">تجربة سريعة، تنبيهات فورية، ووصول بدون إنترنت.</p>
              </div>
            </div>

            <div className="flex items-center gap-3 relative z-10">
              <button 
                onClick={handleInstall}
                className="bg-royale text-white px-6 py-3 rounded-xl font-black text-xs shadow-lg hover:scale-105 active:scale-95 transition-all whitespace-nowrap"
              >
                تثبيت الآن
              </button>
              <button 
                onClick={() => setShowPrompt(false)}
                className="p-3 text-royale/40 hover:text-royale transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PWAInstallPrompt;
