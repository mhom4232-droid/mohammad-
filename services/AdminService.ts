import { SiteConfig } from '../types';

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz-4yj_knmjw4zZDtoTfogdhEv-koEQrhvsxjVHOP-oTGw1avWQSBQeNTnkrq0k4SxR-A/exec';

export const AdminService = {
  async fetchDynamicConfig(): Promise<Partial<SiteConfig>> {
    try {
      const response = await fetch(`${SCRIPT_URL}?action=getSettings`, {
        method: 'GET',
        mode: 'cors',
        redirect: 'follow'
      });
      if (!response.ok) throw new Error("Settings fetch failed");
      const data = await response.json();
      const configMap: any = {};
      if (Array.isArray(data)) {
        data.forEach((row: any) => { if (row.key) configMap[row.key] = row.value; });
      }
      return {
        siteTitle: configMap['site_title'] || "مدرسة محمد ﷺ",
        heroTitle: configMap['hero_title'] || "مدرسة محمد ﷺ الصرح القرآني",
        heroSubtitle: configMap['hero_subtitle'] || "منارة العلم والإيمان",
        announcement: configMap['announcement'] || "",
        showAnnouncement: configMap['show_announcement'] !== 'false',
        maintenanceMode: configMap['maintenance_mode'] === 'true',
        registrationOpen: configMap['registration_open'] === 'true',
        primaryEmerald: configMap['primary_emerald'] || "#004953",
        primaryGold: configMap['primary_gold'] || "#d4af37",
        logoUrl: configMap['logo_url'] || "",
        heroImageUrl: configMap['hero_image_url'] || "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?q=80&w=1600",
        footerText: configMap['footer_text'] || "جميع الحقوق محفوظة لمدرسة محمد ﷺ"
      };
    } catch (error) { 
      console.warn("Settings API failed. Using local storage.");
      return JSON.parse(localStorage.getItem('cached_site_config') || '{}'); 
    }
  },

  async updateSetting(key: string, value: string): Promise<boolean> {
    const currentConfig = JSON.parse(localStorage.getItem('cached_site_config') || '{}');
    localStorage.setItem('cached_site_config', JSON.stringify({ ...currentConfig, [key]: value }));
    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify({ action: 'updateSetting', key, value })
      });
      return true;
    } catch (error) {
      return false;
    }
  }
};