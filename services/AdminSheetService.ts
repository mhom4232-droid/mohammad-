
import { SiteConfig, Student, Teacher, Mosque, Level, Rank, ActivityLog } from '../types';
import { fetchSettings, fetchTeachersFromSheet, fetchActivityLogs, publishGlobalChanges } from './sheetService';

/**
 * تم تحديث الخدمة لتستخدم محرك apiFetch المركزي لضمان ثبات الاتصال
 */
export const AdminSheetService = {
  async fetchGlobalConfig(): Promise<SiteConfig> {
    const config = await fetchSettings();
    if (config) return config;
    
    // Fallback في حال فشل الاتصال تماماً
    return {
      siteTitle: "مدرسة محمد ﷺ",
      heroTitle: "مدرسة محمد ﷺ الصرح القرآني الأعظم",
      heroSubtitle: "منارة العلم والإيمان في قلب النصيرات - غزة",
      announcement: "✦ مرحباً بكم في العام الدراسي الجديد ✦",
      showAnnouncement: true,
      maintenanceMode: false,
      registrationOpen: true,
      forceDarkMode: false,
      primaryEmerald: "#004953",
      primaryGold: "#d4af37",
      heroImageUrl: "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?q=80&w=1600",
      logoUrl: "",
      faviconUrl: "",
      waqfProgress: 45,
      waqfTarget: 100000,
      adminPin: "2025",
      footerText: "جميع الحقوق محفوظة لمدرسة محمد ﷺ",
      contactInfo: {
        phone: "0599111222",
        email: "info@hafiz.ps",
        whatsapp: "0599111222",
        location: "النصيرات - المخيم الجديد"
      },
      socialLinks: { facebook: "", instagram: "", youtube: "", twitter: "" },
      customImages: { hero: "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?q=80&w=1600", header: "" },
      levelConfig: {
        mode: 'xp',
        levelThresholds: [],
        rankThresholds: []
      }
    };
  },

  async fetchTeachers(): Promise<Teacher[]> {
    return fetchTeachersFromSheet();
  },

  async fetchActivityLogs(): Promise<ActivityLog[]> {
    return fetchActivityLogs();
  },

  async publishChanges(config: SiteConfig, students: Student[], teachers: Teacher[], logs: ActivityLog[]): Promise<boolean> {
    // استخدام الدالة المركزية الموحدة التي تعالج الـ Retries والتحويلات
    const success = await publishGlobalChanges(config, students, teachers);
    return success === true;
  },

  async authenticateAdmin(pin: string): Promise<boolean> {
    const config = await this.fetchGlobalConfig();
    return pin === config.adminPin;
  }
};
