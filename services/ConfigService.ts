
import { SiteConfig, Level, Rank } from '../types';

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz-4yj_knmjw4zZDtoTfogdhEv-koEQrhvsxjVHOP-oTGw1avWQSBQeNTnkrq0k4SxR-A/exec';
const CACHE_KEY = 'imperial_config_v5';

export const FALLBACK_CONFIG: SiteConfig = {
  siteTitle: "مدرسة محمد ﷺ",
  heroTitle: "مدرسة محمد ﷺ الصرح القرآني الأعظم",
  heroSubtitle: "منارة العلم والإيمان في قلب النصيرات - غزة",
  announcement: "✦ مرحباً بكم في منصة مدرسة محمد ﷺ الرقمية ✦",
  showAnnouncement: true,
  maintenanceMode: false, // تم الإيقاف ليعمل الموقع فوراً
  registrationOpen: true,
  forceDarkMode: true,
  primaryEmerald: "#004953",
  primaryGold: "#d4af37",
  logoUrl: "",
  heroImageUrl: "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?q=80&w=1600",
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
  socialLinks: {
    facebook: "",
    instagram: "",
    youtube: "",
    twitter: ""
  },
  customImages: { 
    hero: "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?q=80&w=1600", 
    header: "" 
  },
  levelConfig: { 
    mode: 'xp',
    levelThresholds: [
      { level: Level.BEGINNER, xpRequired: 0, juzRequired: 0 },
      { level: Level.INTERMEDIATE, xpRequired: 5000, juzRequired: 5 },
      { level: Level.ADVANCED, xpRequired: 15000, juzRequired: 15 },
      { level: Level.EXPERT, xpRequired: 30000, juzRequired: 30 },
    ],
    rankThresholds: [
      { level: Rank.BUD, xpRequired: 0, juzRequired: 0 },
      { level: Rank.STRIVER, xpRequired: 2000, juzRequired: 2 },
      { level: Rank.STAR, xpRequired: 8000, juzRequired: 10 },
      { level: Rank.MAHER, xpRequired: 20000, juzRequired: 20 },
      { level: Rank.MASTER, xpRequired: 50000, juzRequired: 30 },
      { level: Rank.AMBASSADOR, xpRequired: 100000, juzRequired: 30 },
    ]
  }
};

export const ConfigService = {
  async fetchConfig(): Promise<SiteConfig> {
    try {
      const response = await fetch(`${SCRIPT_URL}?action=getSettings`, {
        method: 'GET',
        mode: 'cors',
        redirect: 'follow'
      });
      
      if (!response.ok) throw new Error("Fetch failed");
      
      const data = await response.json();
      const configMap: any = {};
      
      if (Array.isArray(data)) {
        data.forEach((row: any) => { if(row && row.key) configMap[row.key] = row.value; });
      }

      const config: SiteConfig = {
        ...FALLBACK_CONFIG,
        siteTitle: configMap['site_title'] || FALLBACK_CONFIG.siteTitle,
        heroTitle: configMap['hero_title'] || FALLBACK_CONFIG.heroTitle,
        maintenanceMode: configMap['maintenance_mode'] === 'true', // يقرأ القيمة الحقيقية من السحابة
        showAnnouncement: configMap['show_announcement'] !== 'false',
      };

      localStorage.setItem(CACHE_KEY, JSON.stringify(config));
      return config;
    } catch (e) {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        try { return JSON.parse(cached); } catch { return FALLBACK_CONFIG; }
      }
      return FALLBACK_CONFIG;
    }
  },

  async updateSetting(key: string, value: string): Promise<boolean> {
    try {
      const cachedStr = localStorage.getItem(CACHE_KEY);
      const cached = cachedStr ? JSON.parse(cachedStr) : FALLBACK_CONFIG;
      localStorage.setItem(CACHE_KEY, JSON.stringify({ ...cached, [key]: value }));

      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify({ action: 'updateSetting', key, value })
      });
      return true;
    } catch (e) {
      return false;
    }
  }
};
