
import { Student, Gender, Level, Rank, SiteConfig, Teacher, PendingRegistration, ActivityLog, NewsArticle, ChatMessage } from '../types';

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz-4yj_knmjw4zZDtoTfogdhEv-koEQrhvsxjVHOP-oTGw1avWQSBQeNTnkrq0k4SxR-A/exec';

// نظام حماية الطلبات (Retry Logic)
async function apiFetch(action: string, method: 'GET' | 'POST' = 'GET', body?: any): Promise<any> {
  const url = `${SCRIPT_URL}?action=${action}&_t=${Date.now()}`;
  let attempts = 0;
  const maxAttempts = 3;

  while (attempts < maxAttempts) {
    try {
      const response = await fetch(url, {
        method,
        mode: 'cors',
        redirect: 'follow',
        headers: method === 'POST' ? { 'Content-Type': 'text/plain;charset=utf-8' } : {},
        body: method === 'POST' ? JSON.stringify(body) : undefined,
      });

      if (!response.ok) throw new Error("Network response was not ok");
      
      const text = await response.text();
      try {
        return JSON.parse(text);
      } catch {
        return text.trim() === 'success' || text.trim() === 'true';
      }
    } catch (e) {
      attempts++;
      console.warn(`API Attempt ${attempts} failed for ${action}. Retrying...`);
      if (attempts === maxAttempts) {
        console.error(`API Final Failure [${action}]:`, e);
        return null;
      }
      await new Promise(r => setTimeout(r, 1000 * attempts));
    }
  }
}

export const fetchStudentsFromSheet = () => apiFetch('read').then(d => Array.isArray(d) ? d.map(mapRowToStudent) : []);
export const fetchTeachersFromSheet = () => apiFetch('getTeachers').then(d => Array.isArray(d) ? d : []);
export const fetchSettings = () => apiFetch('getSettings').then(parseSettings);
export const fetchPendingRegistrations = () => apiFetch('getPendingRegistrations').then(d => Array.isArray(d) ? d : []);
export const fetchActivityLogs = () => apiFetch('getLogs').then(d => Array.isArray(d) ? d : []);
export const fetchNewsFromSheet = () => apiFetch('getNews').then(d => Array.isArray(d) ? d : []);
export const fetchAdminChat = () => apiFetch('getAdminChat').then(d => Array.isArray(d) ? d : []);

export const updateStudentInCloud = (s: Student) => apiFetch('updateStudent', 'POST', s);
export const updateTeacherInCloud = (t: Teacher) => apiFetch('updateTeacher', 'POST', t);
export const saveNewsToCloud = (news: NewsArticle[]) => apiFetch('updateNews', 'POST', news);
export const postActivityLog = (log: Omit<ActivityLog, 'id'>) => apiFetch('postLog', 'POST', log);
export const postAdminChat = (msg: Omit<ChatMessage, 'id'>) => apiFetch('postAdminChat', 'POST', msg);
export const acceptRegistration = (reg: PendingRegistration) => apiFetch('acceptRegistration', 'POST', reg);
export const deleteRegistration = (id: string) => apiFetch('deleteRegistration', 'POST', { id });
export const deleteStudentFromCloud = (id: string, adminName: string) => apiFetch('deleteStudent', 'POST', { id, adminName });
export const addNewStudentToCloud = (data: any, adminName: string) => apiFetch('addStudent', 'POST', { ...data, adminName });
export const registerNewStudent = (data: any) => apiFetch('registerStudent', 'POST', data);
export const updateStudentMemorization = (studentId: string, surah: string, count: number) => apiFetch('updateMemorization', 'POST', { studentId, surah, count });
export const updateStudentProgress = (studentId: string, juz: number) => apiFetch('updateProgress', 'POST', { studentId, juzCount: juz });
export const sendSupportMessage = (data: any) => apiFetch('sendSupport', 'POST', data);
export const publishGlobalChanges = (config: SiteConfig, students: Student[], teachers: Teacher[]) => 
  apiFetch('publishGlobal', 'POST', { config, students, teachers });

function parseSettings(data: any[]): SiteConfig {
  const configMap: any = {};
  if (Array.isArray(data)) data.forEach((row: any) => { if (row && row.key) configMap[row.key] = row.value; });
  return {
    siteTitle: configMap['site_title'] || "مدرسة محمد ﷺ",
    heroTitle: configMap['hero_title'] || "مدرسة محمد ﷺ الصرح القرآني",
    heroSubtitle: configMap['hero_subtitle'] || "منارة العلم والإيمان",
    announcement: configMap['announcement'] || "",
    showAnnouncement: configMap['show_announcement'] !== 'false',
    maintenanceMode: configMap['maintenance_mode'] === 'true',
    registrationOpen: configMap['registration_open'] !== 'false',
    primaryEmerald: configMap['primary_emerald'] || "#004953",
    primaryGold: configMap['primary_gold'] || "#d4af37",
    logoUrl: configMap['logo_url'] || "",
    heroImageUrl: configMap['hero_image_url'] || "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?q=80&w=1600",
    waqfProgress: Number(configMap['waqf_progress'] || 45),
    waqfTarget: Number(configMap['waqf_target'] || 100000),
    footerText: configMap['footer_text'] || "جميع الحقوق محفوظة لمدرسة محمد ﷺ",
    adminPin: configMap['admin_pin'] || "2025",
    faviconUrl: configMap['favicon_url'] || "",
    forceDarkMode: configMap['force_dark_mode'] === 'true',
    socialLinks: { facebook: "", instagram: "", youtube: "", twitter: "" },
    customImages: { hero: configMap['hero_image_url'] || "", header: "" },
    levelConfig: { mode: 'xp', levelThresholds: [], rankThresholds: [] },
    contactInfo: { phone: "0599111222", email: "info@hafiz.ps", whatsapp: "0599111222", location: "النصيرات" }
  };
}

function mapRowToStudent(raw: any): Student {
  return {
    id: String(raw.id || '').trim(),
    name: String(raw.name || 'طالب مجهول').trim(),
    password: String(raw.password || '123').trim(),
    age: Number(raw.age || 0),
    gender: raw.gender === 'أنثى' ? Gender.FEMALE : Gender.MALE,
    rank: (raw.rank || Rank.BUD) as Rank,
    xp: Number(raw.xp || raw.points || 0),
    points: Number(raw.points || raw.xp || 0),
    juzCount: Number(raw.juzCount || 0),
    streak: Number(raw.streak || 0),
    lastActive: String(raw.lastActive || ''),
    centerName: String(raw.centerName || 'مركز التابعين'),
    teacherId: String(raw.teacherId || ''),
    parentPhone: String(raw.parentPhone || ''),
    status: (raw.status || 'active') as any,
    level: (raw.level || Level.BEGINNER) as Level,
    joinDate: String(raw.joinDate || ''),
    currentSurah: String(raw.currentSurah || 'الفاتحة'),
    dailyGoal: Number(raw.dailyGoal || 5),
    attendanceLog: Array.isArray(raw.attendanceLog) ? raw.attendanceLog : [],
    mistakeHistory: Array.isArray(raw.mistakeHistory) ? raw.mistakeHistory : []
  };
}
