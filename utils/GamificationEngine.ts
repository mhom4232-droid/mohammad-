
import { Rank } from '../types';

export const XP_PER_VERSE = 10;
export const XP_PER_QUIZ = 100;

export const calculateLevel = (xp: number) => {
  // Formula: Level = floor(sqrt(xp / 100))
  return Math.floor(Math.sqrt(xp / 100)) || 1;
};

export const getXPForLevel = (level: number) => {
  return Math.pow(level, 2) * 100;
};

export const getRankFromLevel = (level: number): Rank => {
  if (level >= 50) return Rank.AMBASSADOR;
  if (level >= 30) return Rank.MASTER;
  if (level >= 20) return Rank.MAHER;
  if (level >= 10) return Rank.STAR;
  if (level >= 5) return Rank.STRIVER;
  return Rank.BUD;
};

export const getNextLevelXP = (level: number) => {
  return Math.pow(level + 1, 2) * 100;
};

// Spaced Repetition Logic (SRS)
// Returns true if a Surah is due for review based on days passed
export const isDueForReview = (lastReviewedDate: string, masteryLevel: number) => {
  const intervals = [1, 3, 7, 14, 30, 90]; // Days based on mastery
  const last = new Date(lastReviewedDate).getTime();
  const now = new Date().getTime();
  const diffDays = Math.ceil((now - last) / (1000 * 60 * 60 * 24));
  return diffDays >= (intervals[masteryLevel] || 1);
};
