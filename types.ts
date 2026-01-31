
export enum Gender {
  MALE = 'ذكر',
  FEMALE = 'أنثى'
}

export enum Rank {
  BUD = 'برعم القرآن',
  STRIVER = 'درع المثابر',
  STAR = 'نجم الحلقات',
  SILVER_CROWN = 'تاج الوقار الفضي',
  MAHER = 'الماهر بالقرآن',
  MASTER = 'متقن مجاز',
  AMBASSADOR = 'سفير الوحي'
}

export enum Level {
  BEGINNER = 'تمهيدي (تأسيس)',
  FIRST = 'المستوى الأول',
  INTERMEDIATE = 'المستوى المتوسط',
  ADVANCED = 'المستوى المتقدم',
  EXPERT = 'مستوى الخبير',
  SANAD = 'مستوى الإجازة'
}

// Added Statistics interface for components/Dashboard.tsx
export interface Statistics {
  totalKhatmas: number;
  totalPoints: number;
}

// Added SyllabusTrack interface for constants.tsx and Roadmap.tsx
export interface SyllabusTrack {
  id: string;
  name: string;
  badgeName: string;
  requiredJuz: number;
  minXp: number;
  description: string;
  requirements: string[];
}

// Added ProgressRecord interface for geminiService.ts
export interface ProgressRecord {
  date: string;
  surah: string;
  verses: number;
  xpEarned: number;
}

// Added LevelThreshold interface for components/LevelManager.tsx
export interface LevelThreshold {
  level: Level | Rank;
  xpRequired: number;
  juzRequired: number;
}

// Added LevelConfig interface for components/LevelManager.tsx and SiteConfig
export interface LevelConfig {
  mode: 'xp' | 'juz';
  levelThresholds: LevelThreshold[];
  rankThresholds: LevelThreshold[];
}

// Added Mosque interface for services/AdminSheetService.ts and components/admin/AdminDashboard.tsx
export interface Mosque {
  id: string;
  name: string;
  location: string;
  studentCount: number;
  teacherCount: number;
}

export interface AttendanceRecord {
  date: string;
  status: 'present' | 'absent' | 'late';
  note?: string;
}

export interface StudentMistake {
  date: string;
  count: number;
  note: string;
}

export interface Student {
  id: string;
  name: string;
  password?: string;
  age: number;
  gender: Gender;
  rank: Rank;
  xp: number; 
  points: number;
  juzCount: number;
  streak: number;
  lastActive: string;
  centerName: string;
  teacherId: string;
  parentPhone: string;
  status: 'active' | 'absent' | 'struggling' | 'excelling';
  level: Level;
  joinDate: string;
  currentSurah: string;
  dailyGoal: number;
  attendanceLog: string[];
  mistakeHistory: StudentMistake[];
}

export interface TeacherPermissions {
  canEditProgress: boolean;
  canManageAttendance: boolean;
  canSendBroadcast: boolean;
  canViewReports: boolean;
}

export interface Teacher {
  id: string;
  name: string;
  password?: string;
  specialization: string;
  assignedMosque: string;
  studentCount: number;
  rating: number;
  email: string;
  phone: string;
  isActive: boolean;
  joinDate: string;
  permissions: TeacherPermissions;
}

export interface SiteConfig {
  siteTitle: string;
  heroTitle: string;
  heroSubtitle: string;
  announcement: string;
  showAnnouncement: boolean;
  maintenanceMode: boolean;
  registrationOpen: boolean;
  primaryEmerald: string;
  primaryGold: string;
  logoUrl: string;
  heroImageUrl: string;
  waqfProgress: number;
  waqfTarget: number;
  footerText: string;
  adminPin: string;
  faviconUrl: string;
  forceDarkMode: boolean;
  socialLinks: { facebook: string; instagram: string; youtube: string; twitter: string; };
  customImages: { hero: string; header: string; };
  // Updated levelConfig to use defined interface
  levelConfig: LevelConfig;
  contactInfo: { phone: string; email: string; whatsapp: string; location: string; };
}

export interface NewsArticle {
  id: string;
  title: string;
  date: string;
  category: string;
  image: string;
  desc: string;
}

export interface ActivityLog {
  id: string;
  adminName: string;
  action: string;
  target: string;
  timestamp: string;
  status: 'success' | 'failure' | 'warning';
}

export interface ChatMessage {
  id: string;
  senderName: string;
  text: string;
  timestamp: string;
  role: 'super' | 'admin' | 'tech';
}

export interface PendingRegistration {
  id: string;
  name: string;
  age: number;
  gender: Gender;
  mosque: string;
  contact: string;
  status: 'pending' | 'approved' | 'rejected';
  timestamp: string;
}

export type CompetitionCategory = 'quran' | 'prophets' | 'sirah' | 'sahaba';

export interface QuizQuestion {
  id: string;
  category: CompetitionCategory;
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options: string[];
  correctAnswer: number;
}
