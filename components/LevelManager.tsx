
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, Zap, BookOpen, Layers, 
  ChevronUp, ChevronDown, Info, Save, 
  Settings2, ArrowRightLeft, Crown, Sparkles
} from 'lucide-react';
import { Level, Rank, LevelConfig, LevelThreshold } from '../types';

interface LevelManagerProps {
  config?: LevelConfig;
  onUpdate: (config: LevelConfig) => void;
  isDark?: boolean;
}

const DEFAULT_LEVEL_THRESHOLDS: LevelThreshold[] = [
  { level: Level.BEGINNER, xpRequired: 0, juzRequired: 0 },
  { level: Level.INTERMEDIATE, xpRequired: 5000, juzRequired: 5 },
  { level: Level.ADVANCED, xpRequired: 15000, juzRequired: 15 },
  { level: Level.EXPERT, xpRequired: 30000, juzRequired: 30 },
];

const DEFAULT_RANK_THRESHOLDS: LevelThreshold[] = [
  { level: Rank.BUD, xpRequired: 0, juzRequired: 0 },
  { level: Rank.STRIVER, xpRequired: 2000, juzRequired: 2 },
  { level: Rank.STAR, xpRequired: 8000, juzRequired: 10 },
  { level: Rank.MAHER, xpRequired: 20000, juzRequired: 20 },
  { level: Rank.MASTER, xpRequired: 50000, juzRequired: 30 },
  { level: Rank.AMBASSADOR, xpRequired: 100000, juzRequired: 30 },
];

const LevelManager: React.FC<LevelManagerProps> = ({ config, onUpdate, isDark }) => {
  const [localConfig, setLocalConfig] = useState<LevelConfig>(config || {
    mode: 'xp',
    levelThresholds: DEFAULT_LEVEL_THRESHOLDS,
    rankThresholds: DEFAULT_RANK_THRESHOLDS
  });

  const handleModeToggle = () => {
    setLocalConfig(prev => ({
      ...prev,
      mode: prev.mode === 'xp' ? 'juz' : 'xp'
    }));
  };

  const updateThreshold = (type: 'level' | 'rank', index: number, field: 'xpRequired' | 'juzRequired', value: number) => {
    const key = type === 'level' ? 'levelThresholds' : 'rankThresholds';
    const newList = [...localConfig[key]];
    newList[index] = { ...newList[index], [field]: Math.max(0, value) };
    
    setLocalConfig(prev => ({
      ...prev,
      [key]: newList
    }));
  };

  const handleSave = () => {
    onUpdate(localConfig);
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
      
      {/* Settings Header */}
      <div className={`p-8 rounded-[3rem] border shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 bg-gold/10 text-gold rounded-3xl flex items-center justify-center">
            <Settings2 size={32} />
          </div>
          <div>
            <h3 className={`text-2xl font-black ${isDark ? 'text-white' : 'text-royale'}`}>نظام التقدم والترقية</h3>
            <p className="text-slate-400 font-bold">تحكم في معايير انتقال الطلاب بين المستويات والرتب</p>
          </div>
        </div>

        <button 
          onClick={handleModeToggle}
          className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-black transition-all ${isDark ? 'bg-slate-800 text-gold' : 'bg-slate-50 text-royale hover:bg-gold hover:text-white'}`}
        >
          <ArrowRightLeft size={20} />
          النظام المعتمد: {localConfig.mode === 'xp' ? 'رصيد النقاط (XP)' : 'عدد الأجزاء'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Level Thresholds */}
        <div className={`p-10 rounded-[3.5rem] border shadow-2xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
          <div className="flex items-center justify-between mb-10">
            <h4 className={`text-xl font-black flex items-center gap-3 ${isDark ? 'text-white' : 'text-royale'}`}>
              <Layers className="text-gold" /> مستويات الحفظ
            </h4>
            <div className="bg-gold/10 px-4 py-1.5 rounded-full text-[10px] font-black text-gold uppercase tracking-widest">
              LEVELS
            </div>
          </div>

          <div className="space-y-6">
            {localConfig.levelThresholds.map((threshold, idx) => (
              <ThresholdCard 
                key={idx}
                title={threshold.level.toString()}
                value={localConfig.mode === 'xp' ? threshold.xpRequired : threshold.juzRequired}
                icon={idx === 3 ? <Sparkles className="text-gold" /> : <BookOpen className="text-slate-400" />}
                unit={localConfig.mode === 'xp' ? 'XP' : 'جزء'}
                onChange={(val) => updateThreshold('level', idx, localConfig.mode === 'xp' ? 'xpRequired' : 'juzRequired', val)}
                isDark={isDark}
              />
            ))}
          </div>
        </div>

        {/* Rank Thresholds */}
        <div className={`p-10 rounded-[3.5rem] border shadow-2xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
          <div className="flex items-center justify-between mb-10">
            <h4 className={`text-xl font-black flex items-center gap-3 ${isDark ? 'text-white' : 'text-royale'}`}>
              <Crown className="text-gold" /> رتب الشرف
            </h4>
            <div className="bg-gold/10 px-4 py-1.5 rounded-full text-[10px] font-black text-gold uppercase tracking-widest">
              RANKS
            </div>
          </div>

          <div className="space-y-6">
            {localConfig.rankThresholds.map((threshold, idx) => (
              <ThresholdCard 
                key={idx}
                title={threshold.level.toString()}
                value={localConfig.mode === 'xp' ? threshold.xpRequired : threshold.juzRequired}
                icon={idx >= 4 ? <Trophy className="text-gold" /> : <Zap className="text-slate-400" />}
                unit={localConfig.mode === 'xp' ? 'XP' : 'جزء'}
                onChange={(val) => updateThreshold('rank', idx, localConfig.mode === 'xp' ? 'xpRequired' : 'juzRequired', val)}
                isDark={isDark}
              />
            ))}
          </div>
        </div>

      </div>

      {/* Save Action */}
      <div className="flex justify-center pt-6">
        <button 
          onClick={handleSave}
          className="bg-gold text-royale px-16 py-5 rounded-[2.5rem] font-black shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-4"
        >
          <Save size={24} />
          تطبيق إعدادات النظام
        </button>
      </div>

      {/* Info Notice */}
      <div className={`p-6 rounded-3xl border flex items-center gap-4 ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-blue-50 border-blue-100'}`}>
        <Info className="text-blue-500 shrink-0" />
        <p className={`text-xs font-bold leading-relaxed ${isDark ? 'text-slate-400' : 'text-blue-700'}`}>
          تنبيه: تغيير هذه الإعدادات سيؤثر فوراً على رتب ومستويات جميع الطلاب في النظام. تأكد من دقة المعايير قبل الحفظ.
        </p>
      </div>
    </div>
  );
};

interface ThresholdCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  unit: string;
  onChange: (val: number) => void;
  isDark?: boolean;
}

const ThresholdCard: React.FC<ThresholdCardProps> = ({ title, value, icon, unit, onChange, isDark }) => (
  <div className={`p-6 rounded-3xl border flex items-center justify-between gap-4 group transition-all ${isDark ? 'bg-slate-800/50 border-slate-700 hover:border-gold/30' : 'bg-slate-50 border-transparent hover:bg-white hover:shadow-lg'}`}>
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${isDark ? 'bg-slate-700' : 'bg-white shadow-sm'}`}>
        {icon}
      </div>
      <div>
        <p className={`font-black ${isDark ? 'text-white' : 'text-royale'}`}>{title}</p>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">المتطلب الحالي</p>
      </div>
    </div>

    <div className="flex items-center gap-3">
      <div className="flex flex-col items-center">
        <button 
          onClick={() => onChange(value + (unit === 'XP' ? 500 : 1))} 
          className="p-1 text-slate-400 hover:text-gold"
        >
          <ChevronUp size={16} />
        </button>
        <div className="flex items-center gap-2">
          <input 
            type="number" 
            value={value} 
            onChange={(e) => onChange(parseInt(e.target.value) || 0)}
            className={`w-20 text-center font-black text-lg bg-transparent outline-none ${isDark ? 'text-white' : 'text-royale'}`}
          />
          <span className="text-[10px] font-black text-gold">{unit}</span>
        </div>
        <button 
          onClick={() => onChange(value - (unit === 'XP' ? 500 : 1))} 
          className="p-1 text-slate-400 hover:text-gold"
        >
          <ChevronDown size={16} />
        </button>
      </div>
    </div>
  </div>
);

export default LevelManager;
