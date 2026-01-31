
import { Rank } from '../types';

export const TOTAL_QURAN_VERSES = 6236;

/**
 * Calculates XP based on production-ready weighted metrics
 * Verses: 10xp each
 * Attendance: 50xp each day
 * Points (Quizzes/Behavior): 1:1
 */
export const calculateXP = (versesMemorized: number, attendanceDays: number, quizScore: number): number => {
  const verseWeight = 10;
  const attendanceWeight = 50;
  const quizWeight = 1;
  return (versesMemorized * verseWeight) + (attendanceDays * attendanceWeight) + (quizScore * quizWeight);
};

/**
 * Determines Rank based on the Imperial Seven Crowns System
 */
export const getCrownTier = (xp: number): { rank: string; color: string; nextTierXP: number } => {
  if (xp >= 200000) return { rank: 'التاج الماسي الملكي', color: '#E5E4E2', nextTierXP: 500000 };
  if (xp >= 100000) return { rank: 'التاج البلاتيني', color: '#B4B4B4', nextTierXP: 200000 };
  if (xp >= 50000) return { rank: 'التاج الذهبي العظيم', color: '#D4AF37', nextTierXP: 100000 };
  if (xp >= 25000) return { rank: 'التاج الفضي المرصع', color: '#C0C0C0', nextTierXP: 50000 };
  if (xp >= 10000) return { rank: 'التاج البرونزي المشرف', color: '#CD7F32', nextTierXP: 25000 };
  if (xp >= 5000) return { rank: 'وسام الفارس الصاعد', color: '#004953', nextTierXP: 10000 };
  return { rank: 'برعم القرآن الكريم', color: '#004953', nextTierXP: 5000 };
};

/**
 * Predicts Khatma Date based on rolling average performance
 */
export const predictKhatmaDate = (currentVerses: number, avgVersesPerDay: number): { date: string; daysRemaining: number } => {
  if (avgVersesPerDay <= 0) return { date: 'في القريب العاجل', daysRemaining: 0 };
  
  const remainingVerses = TOTAL_QURAN_VERSES - currentVerses;
  const daysRemaining = Math.ceil(remainingVerses / avgVersesPerDay);
  
  const completionDate = new Date();
  completionDate.setDate(completionDate.getDate() + daysRemaining);
  
  return {
    date: completionDate.toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' }),
    daysRemaining
  };
};

/**
 * Formats an Imperial WhatsApp nudge message for parents
 */
export const formatParentNudge = (studentName: string, rank: string, progress: number): string => {
  return `✨ تحية طيبة من مدرسة محمد ﷺ ✨

نود أن نبشركم بأن ابننا الغالي (${studentName}) يسير بخطى ثابتة في رحاب القرآن.
🏆 الرتبة الحالية: ${rank}
📊 نسبة الإتمام: ${Math.round(progress)}%

نسأل الله أن يجعله ذخراً لكم وللإسلام والمسلمين. 🌿`;
};
