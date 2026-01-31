
import { Student } from '../types';

export const WhatsAppService = {
  /**
   * إرسال رسالة تهنئة للأهل عند إتمام جزء
   */
  async sendJuzCompletion(student: Student, juzNumber: number) {
    const message = `✨ بشرى من مدرسة محمد ﷺ ✨\n\nنبارك لكم إتمام ابننا البطل (${student.name}) لحفظ الجزء (${juzNumber}) بفضل الله. نسأل الله أن يجعله من أهل القرآن الكريم.\n\nرصيد نقاطه الحالي: ${student.points} XP\nرتبته: ${student.rank}`;
    const url = `https://wa.me/${student.parentPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  },

  /**
   * إشعار غياب الطالب
   */
  async sendAbsenceNotice(student: Student) {
    const message = `تنبيه من إدارة مدرسة محمد ﷺ:\n\nنود إعلامكم بأن الطالب (${student.name}) قد تغيب عن حلقة اليوم. نرجو الاطمئنان عليه وإعلامنا بسبب الغياب لضمان استمراريته في رحاب القرآن.`;
    const url = `https://wa.me/${student.parentPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  },

  /**
   * رسالة تشجيعية عامة
   */
  async sendEncouragement(student: Student) {
    const message = `تحية طيبة من مدرسة محمد ﷺ:\n\nيثني شيخ الحلقة على أداء (${student.name}) المتميز هذا الأسبوع. بارك الله في تربيتكم الطيبة.`;
    const url = `https://wa.me/${student.parentPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  }
};
