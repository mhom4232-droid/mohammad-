
import React, { useState, useRef, useMemo } from 'react';
import { 
  Download, Award, ShieldCheck, 
  Crown, RefreshCw, FileText, Sparkles,
  Search, User, ChevronRight, X, Check
} from 'lucide-react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { Student } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface CertificateStudioProps {
  isDark?: boolean;
  students: Student[];
}

const CertificateStudio: React.FC<CertificateStudioProps> = ({ isDark, students = [] }) => {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isExporting, setIsExporting] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const [template] = useState({
    title: 'شهادة إتقان وتفوق قرآني',
    body: 'نثمن عالياً ونبارك لطالبنا النجيب هذا الإنجاز المبارك في رحاب القرآن الكريم، سائلين المولى له الثبات والقبول.',
    footer: 'إدارة مدرسة محمد ﷺ - النصيرات',
  });

  const filteredStudents = useMemo(() => {
    if (!searchTerm.trim()) return [];
    return students.filter(s => 
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      s.id.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 5);
  }, [students, searchTerm]);

  const handleExportImage = async () => {
    if (!previewRef.current || !selectedStudent) return;
    setIsExporting(true);
    try {
      const dataUrl = await toPng(previewRef.current, { 
        quality: 1.0, 
        pixelRatio: 4,
        cacheBust: true 
      });
      const link = document.createElement('a');
      link.download = `شهادة_تميز_${selectedStudent.name}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Image Export failed', err);
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportPDF = async () => {
    if (!previewRef.current || !selectedStudent) return;
    setIsExporting(true);
    try {
      const dataUrl = await toPng(previewRef.current, { 
        quality: 1.0, 
        pixelRatio: 4,
        cacheBust: true
      });

      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [900, 630]
      });

      pdf.addImage(dataUrl, 'PNG', 0, 0, 900, 630);
      pdf.save(`شهادة_إنجاز_${selectedStudent.name}.pdf`);
    } catch (err) {
      console.error('PDF Export failed', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-32 animate-in fade-in duration-1000">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Selection & Controls Panel */}
        <div className="lg:col-span-4 space-y-8">
           <div className={`p-8 rounded-[3.5rem] border-2 shadow-2xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
              <div className="flex items-center gap-4 mb-8">
                 <div className="w-12 h-12 bg-gold/10 text-gold rounded-2xl flex items-center justify-center">
                    <User size={24} />
                 </div>
                 <h3 className={`text-xl font-black ${isDark ? 'text-white' : 'text-royale'}`}>اختيار الطالب</h3>
              </div>

              <div className="space-y-6">
                 <div className="relative group">
                    <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-gold transition-colors" size={18} />
                    <input 
                      type="text" 
                      placeholder="ابحث عن الاسم أو المعرف..."
                      className={`w-full pr-14 pl-6 py-4 rounded-2xl outline-none font-bold text-sm border-2 transition-all ${isDark ? 'bg-slate-800 border-slate-700 text-white focus:border-gold/30' : 'bg-slate-50 border-slate-100 focus:border-gold/30 shadow-inner'}`}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                 </div>

                 <div className="space-y-3 min-h-[100px]">
                    <AnimatePresence>
                       {filteredStudents.map(s => (
                         <motion.button
                           key={s.id}
                           initial={{ opacity: 0, x: 10 }}
                           animate={{ opacity: 1, x: 0 }}
                           onClick={() => { setSelectedStudent(s); setSearchTerm(''); }}
                           className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between group transition-all ${selectedStudent?.id === s.id ? 'bg-gold/10 border-gold' : 'hover:border-gold/30 border-transparent bg-slate-50 dark:bg-slate-800/50'}`}
                         >
                            <div className="flex items-center gap-4">
                               <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shadow-inner ${s.gender === 'أنثى' ? 'bg-pink-100 text-pink-600' : 'bg-blue-100 text-blue-600'}`}>
                                  {s.name[0]}
                               </div>
                               <div className="text-right">
                                  <p className="font-black text-sm">{s.name}</p>
                                  <p className="text-[9px] text-slate-400 font-bold">ID: {s.id}</p>
                               </div>
                            </div>
                            {selectedStudent?.id === s.id ? <Check className="text-gold" size={16} /> : <ChevronRight className="text-slate-300 group-hover:text-gold transition-colors" size={16} />}
                         </motion.button>
                       ))}
                    </AnimatePresence>
                    {searchTerm && filteredStudents.length === 0 && (
                       <p className="text-center text-xs text-slate-400 py-6 italic font-bold">لم يتم العثور على نتائج</p>
                    )}
                 </div>
              </div>
           </div>

           {selectedStudent && (
             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`p-8 rounded-[3.5rem] border-2 shadow-2xl space-y-6 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
                <h4 className="text-xs font-black text-gold uppercase tracking-widest flex items-center gap-2">
                   <ShieldCheck size={14}/> أدوات التصدير
                </h4>
                <div className="grid grid-cols-1 gap-4">
                   <button 
                     onClick={handleExportPDF}
                     disabled={isExporting}
                     className="bg-emerald-600 text-white py-5 rounded-2xl font-black text-sm shadow-xl flex items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                   >
                     {isExporting ? <RefreshCw className="animate-spin" /> : <FileText />}
                     تصدير كـ PDF للطباعة
                   </button>
                   <button 
                     onClick={handleExportImage}
                     disabled={isExporting}
                     className="bg-royale text-gold py-5 rounded-2xl font-black text-sm shadow-xl flex items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 border border-gold/20"
                   >
                     {isExporting ? <RefreshCw className="animate-spin" /> : <Download />}
                     تصدير كـ صورة (PNG)
                   </button>
                </div>
                <div className="p-4 bg-amber-50 dark:bg-amber-900/10 rounded-2xl border border-amber-100 dark:border-amber-900/20 flex gap-3">
                   <Sparkles className="text-gold shrink-0" size={18} />
                   <p className="text-[10px] font-bold text-amber-700 dark:text-amber-300 leading-relaxed italic">سيتم تضمين الاسم، عدد الأجزاء ({selectedStudent.juzCount})، والرتبة السيادية تلقائياً.</p>
                </div>
             </motion.div>
           )}
        </div>

        {/* Certificate Preview Panel */}
        <div className="lg:col-span-8 flex justify-center">
           <div className={`w-full max-w-[950px] p-6 rounded-[4rem] border-2 shadow-2xl flex flex-col items-center justify-center ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'} relative`}>
              {!selectedStudent && (
                 <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/60 dark:bg-black/60 backdrop-blur-sm rounded-[3.5rem] text-center p-12">
                    <div className="w-24 h-24 bg-gold/10 text-gold rounded-[2.5rem] flex items-center justify-center mb-8 shadow-inner">
                       <Award size={64} className="animate-bounce-slow" />
                    </div>
                    <h3 className="text-3xl font-black text-royale dark:text-gold mb-4">بوابة التكريم الرقمية</h3>
                    <p className="text-slate-500 dark:text-slate-400 font-bold max-w-sm mx-auto leading-relaxed text-xl">يرجى اختيار اسم الطالب من القائمة الجانبية للبدء في توليد شهادة التميز الرسمية.</p>
                 </div>
              )}

              {/* High DPI Capture Wrapper */}
              <div className="overflow-x-auto w-full no-scrollbar pb-10 flex justify-center">
                 <div className="p-1 rounded-[3.5rem] bg-gradient-to-br from-gold via-amber-200 to-gold shadow-[0_50px_100px_-20px_rgba(180,83,9,0.3)] shrink-0 transform scale-[0.6] sm:scale-[0.8] md:scale-100 origin-center transition-transform">
                   <div 
                     ref={previewRef}
                     className="w-[900px] h-[630px] bg-white relative overflow-hidden flex flex-col items-center justify-center p-20 text-center border-[20px] border-white"
                     style={{ direction: 'rtl' }}
                   >
                     {/* Background Texture & Patterns */}
                     <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/arabesque-thin.png')]"></div>
                     <div className="absolute inset-8 border-[1.5px] border-gold/30 rounded-[2rem]"></div>
                     <div className="absolute inset-12 border-[4px] border-double border-gold/40 rounded-[1.8rem]"></div>

                     <div className="relative z-10 w-full flex flex-col items-center gap-8">
                        {/* Header Icons */}
                        <div className="flex items-center gap-12 mb-4">
                           <div className="w-24 h-24 bg-royale rounded-3xl flex items-center justify-center border-4 border-gold shadow-2xl">
                              <Crown className="text-gold w-14 h-14" />
                           </div>
                           <div className="text-right">
                              <h3 className="text-lg font-black text-slate-400 uppercase tracking-[0.3em]">مدرسة محمد ﷺ</h3>
                              <p className="text-2xl font-black text-royale">صرح الإتقان - غزة</p>
                           </div>
                        </div>

                        <div className="space-y-4">
                          <h1 className="text-5xl font-black text-royale tracking-tighter quran-font">{template.title}</h1>
                          <div className="w-48 h-1.5 bg-gold mx-auto rounded-full shadow-[0_0_15px_rgba(180,83,9,0.5)]"></div>
                        </div>

                        <p className="text-xl font-bold text-slate-500 max-w-2xl leading-relaxed mt-6 tajawal">
                          {template.body}
                        </p>

                        <div className="relative py-8">
                           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"></div>
                           <h2 className="text-6xl font-black text-gold drop-shadow-sm tracking-tighter tajawal">
                             {selectedStudent?.name || 'اسم الطالب الرباعي'}
                           </h2>
                           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"></div>
                        </div>

                        <div className="flex items-center gap-4 bg-amber-50 px-8 py-3 rounded-2xl border border-gold/20">
                           <Sparkles className="text-gold w-5 h-5" />
                           <span className="text-lg font-black text-royale">أتم حفظ {selectedStudent?.juzCount || 0} أجزاء بتقدير ممتاز</span>
                        </div>

                        <div className="mt-12 flex justify-between items-end w-full max-w-3xl">
                           <div className="text-right space-y-2">
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">الختم الرسمي للمدرسة</p>
                              <div className="w-24 h-24 rounded-full border-4 border-dashed border-gold/30 flex items-center justify-center rotate-12">
                                 <ShieldCheck className="text-gold/20 w-12 h-12" />
                              </div>
                           </div>
                           <div className="text-center">
                              <p className="text-sm font-black text-slate-400 mb-6">التاريخ: {new Date().toLocaleDateString('ar-SA')}</p>
                              <div className="space-y-1">
                                 <p className="text-lg font-black text-royale">إدارة الصرح القرآني</p>
                                 <p className="text-xs font-bold text-gold">مركز التابعين - النصيرات</p>
                              </div>
                           </div>
                        </div>
                     </div>

                     {/* Corner Accents */}
                     <div className="absolute top-0 right-0 w-48 h-48 border-t-[30px] border-r-[30px] border-gold/10 rounded-bl-[100%]"></div>
                     <div className="absolute bottom-0 left-0 w-48 h-48 border-b-[30px] border-l-[30px] border-gold/10 rounded-tr-[100%]"></div>
                   </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateStudio;
