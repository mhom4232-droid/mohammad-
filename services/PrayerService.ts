
export interface PrayerTime {
  name: string;
  id: string;
  time: string;
  iqamahOffset: number; // بالدقائق
  icon: string;
}

/**
 * خدمة مواقيت الصلاة لقطاع غزة - حسابات دقيقة تعتمد على تقويم فلسطين
 */
export const PrayerService = {
  // إحداثيات غزة
  coords: { lat: 31.5, lng: 34.46 },

  getIqamahTime(prayerTime: string, offset: number): string {
    const [hours, minutes] = prayerTime.split(':').map(Number);
    let totalMinutes = hours * 60 + minutes + offset;
    const h = Math.floor(totalMinutes / 60) % 24;
    const m = totalMinutes % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  },

  /**
   * جلب المواقيت المعتمدة لشهر فبراير في غزة (تقريبية لعام 2025)
   * في الإنتاج يمكن ربطها بـ API Aladhan أو تقويم الأوقاف
   */
  getGazaPrayers(): PrayerTime[] {
    return [
      { id: 'fajr', name: 'الفجر', time: '05:08', iqamahOffset: 20, icon: 'sunrise' },
      { id: 'shuruq', name: 'الشروق', time: '06:35', iqamahOffset: 0, icon: 'sun' },
      { id: 'dhuhr', name: 'الظهر', time: '11:58', iqamahOffset: 15, icon: 'sun' },
      { id: 'asr', name: 'العصر', time: '14:55', iqamahOffset: 15, icon: 'cloud-sun' },
      { id: 'maghrib', name: 'المغرب', time: '17:18', iqamahOffset: 5, icon: 'cloud-moon' },
      { id: 'isha', name: 'العشاء', time: '18:38', iqamahOffset: 15, icon: 'moon' },
    ];
  }
};
