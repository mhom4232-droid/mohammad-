
import React, { useState, useMemo } from 'react';
import { ScrollText, User, Clock, ShieldCheck, Search, Database, RefreshCw } from 'lucide-react';
import { ActivityLog } from '../../types';

interface Props {
  logs: ActivityLog[];
  isDark: boolean;
}

const AuditTrail: React.FC<Props> = ({ logs = [], isDark }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'success' | 'failure' | 'warning'>('all');

  const safeLogs = useMemo(() => Array.isArray(logs) ? logs : [], [logs]);

  const filteredLogs = useMemo(() => {
    return safeLogs.filter(log => {
      if (!log || !log.adminName) return false;
      const matchesSearch = !searchTerm || 
        log.adminName.toLowerCase().includes(searchTerm.toLowerCase()) || 
        log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (log.target && log.target.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesStatus = statusFilter === 'all' || log.status === statusFilter;
      return matchesSearch && matchesStatus;
    }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [safeLogs, searchTerm, statusFilter]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      <div className={`p-8 rounded-[3rem] border shadow-2xl flex flex-col md:flex-row gap-6 items-center justify-between ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
         <div className="relative flex-1 w-full group">
            <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-gold transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="البحث في سجل الرقابة..." 
              className={`w-full pr-16 pl-6 py-5 rounded-[1.8rem] text-lg font-black outline-none transition-all ${isDark ? 'bg-slate-800 text-white border-slate-700 focus:border-gold/30' : 'bg-slate-50 border-slate-100 text-slate-900 focus:border-gold/30 shadow-inner'}`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
         </div>
         <div className="flex gap-2 w-full md:w-auto overflow-x-auto no-scrollbar py-2">
            {(['all', 'success', 'warning', 'failure'] as const).map(f => (
               <button 
                 key={f} 
                 onClick={() => setStatusFilter(f)}
                 className={`px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${
                   statusFilter === f ? 'bg-royale text-gold shadow-xl scale-105' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-600'
                 }`}
               >
                 {f === 'all' ? 'الكل' : f === 'success' ? 'ناجح' : f === 'warning' ? 'تنبيه' : 'فشل'}
               </button>
            ))}
         </div>
      </div>

      <div className={`rounded-[3.5rem] border shadow-2xl overflow-hidden ${isDark ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-100'}`}>
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900/50 border-b dark:border-slate-800">
                <th className="py-8 px-10 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">المسؤول والنظام</th>
                <th className="py-8 px-10 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">الإجراء والهدف</th>
                <th className="py-8 px-10 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">توقيت العملية</th>
                <th className="py-8 px-10 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">الحالة السحابية</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-slate-800/50">
              {filteredLogs.length === 0 ? (
                <tr>
                   <td colSpan={4} className="py-32 text-center">
                     <div className="flex flex-col items-center opacity-30 gap-4">
                        <Database size={64}/>
                        <p className="font-black text-2xl italic">لا يوجد نشاط موثق حالياً</p>
                     </div>
                   </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors group">
                    <td className="py-8 px-10">
                       <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner ${isDark ? 'bg-slate-800 text-gold' : 'bg-slate-100 text-royale'}`}><User size={18}/></div>
                          <div>
                             <p className={`font-black text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>{log.adminName}</p>
                             <p className="text-[9px] text-slate-400 font-bold uppercase mt-1 tracking-widest">Sovereign Admin</p>
                          </div>
                       </div>
                    </td>
                    <td className="py-8 px-10">
                       <p className="font-black text-sm text-royale dark:text-emerald-400 group-hover:text-gold transition-colors">{log.action}</p>
                       <span className="inline-flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-lg text-[9px] font-black text-slate-500 uppercase mt-2">
                         <Database size={10}/> {log.target}
                       </span>
                    </td>
                    <td className="py-8 px-10">
                       <div className="flex items-center gap-2 text-xs text-slate-400 font-black tracking-tight">
                          <Clock size={14}/> {new Date(log.timestamp).toLocaleString('ar-SA')}
                       </div>
                    </td>
                    <td className="py-8 px-10">
                       <span className={`inline-flex items-center gap-3 px-5 py-2.5 rounded-full text-[10px] font-black border-2 ${
                         log.status === 'success' ? 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900/30' : 
                         log.status === 'failure' ? 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-950/20 dark:border-rose-900/30' : 
                         'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-950/20 dark:border-amber-900/30'
                       }`}>
                          <div className={`w-2 h-2 rounded-full ${log.status === 'success' ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : log.status === 'failure' ? 'bg-rose-500' : 'bg-amber-500'}`}></div>
                          {log.status === 'success' ? 'عملية ناجحة' : log.status === 'failure' ? 'فشل التنفيذ' : 'تنبيه إداري'}
                       </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AuditTrail;
