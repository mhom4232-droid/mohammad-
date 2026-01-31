
import { SyllabusTrack, Rank, Teacher } from './types';

export const CENTERS = [
  'المقر الرئيسي - مسجد التابعين',
  'مسجد معاذ بن جبل',
  'مركز التابعين للنساء',
  'مسجد ذو النورين (قريباً)'
];

export const INITIAL_TEACHERS: Teacher[] = [
  // المقر الرئيسي - مسجد التابعين
  {
    id: 't1',
    name: 'الشيخ ناهض العصار',
    password: 'nahed_tabien',
    specialization: 'لجنة السند المركزية',
    assignedMosque: CENTERS[0],
    studentCount: 50,
    rating: 5.0,
    email: 'nahed@m-school.ps',
    phone: '0599111222',
    isActive: true,
    joinDate: '2020-01-01',
    permissions: { canEditProgress: true, canManageAttendance: true, canSendBroadcast: true, canViewReports: true }
  },
  {
    id: 't2',
    name: 'الشيخ محمد العصار',
    password: 'mohammed_tabien',
    specialization: 'أحكام التجويد والإتقان',
    assignedMosque: CENTERS[0],
    studentCount: 45,
    rating: 4.9,
    email: 'mohammed@m-school.ps',
    phone: '0599333444',
    isActive: true,
    joinDate: '2021-01-01',
    permissions: { canEditProgress: true, canManageAttendance: true, canSendBroadcast: true, canViewReports: true }
  },
  { id: 't3', name: 'الشيخ أحمد جحجوح', assignedMosque: CENTERS[0], specialization: 'تحفيظ وتثبيت', isActive: true, studentCount: 30, rating: 4.8, email: 'jahjouh@m-school.ps', phone: '0599000001', joinDate: '2022-01-01', permissions: { canEditProgress: true, canManageAttendance: true, canSendBroadcast: true, canViewReports: false } },
  { id: 't4', name: 'الشيخ أحمد يونس', assignedMosque: CENTERS[0], specialization: 'ناشئة التابعين', isActive: true, studentCount: 25, rating: 4.7, email: 'younis@m-school.ps', phone: '0599000002', joinDate: '2022-01-01', permissions: { canEditProgress: true, canManageAttendance: true, canSendBroadcast: true, canViewReports: false } },
  { id: 't5', name: 'الشيخ أحمد أبو سلمية', assignedMosque: CENTERS[0], specialization: 'حفظ وتمكين', isActive: true, studentCount: 35, rating: 4.9, email: 'salmiya@m-school.ps', phone: '0599000003', joinDate: '2022-01-01', permissions: { canEditProgress: true, canManageAttendance: true, canSendBroadcast: true, canViewReports: false } },
  { id: 't6', name: 'الشيخ قصي يونس', assignedMosque: CENTERS[0], specialization: 'أشبال التابعين', isActive: true, studentCount: 20, rating: 4.8, email: 'qusai@m-school.ps', phone: '0599000004', joinDate: '2022-01-01', permissions: { canEditProgress: true, canManageAttendance: true, canSendBroadcast: true, canViewReports: false } },

  // مسجد معاذ بن جبل
  { id: 't7', name: 'الشيخ محمود العمصي', assignedMosque: CENTERS[1], specialization: 'كبير محفظي معاذ', isActive: true, studentCount: 30, rating: 5.0, email: 'mahmoud@m-school.ps', phone: '0599000005', joinDate: '2022-01-01', permissions: { canEditProgress: true, canManageAttendance: true, canSendBroadcast: true, canViewReports: true } },
  { id: 't8', name: 'الشيخ عبد الله العمصي', assignedMosque: CENTERS[1], specialization: 'حفظ وقراءات', isActive: true, studentCount: 28, rating: 4.9, email: 'abdullah@m-school.ps', phone: '0599000006', joinDate: '2022-01-01', permissions: { canEditProgress: true, canManageAttendance: true, canSendBroadcast: true, canViewReports: false } },
  { id: 't9', name: 'الشيخ محمد العمصي', assignedMosque: CENTERS[1], specialization: 'تمكين وتثبيت', isActive: true, studentCount: 22, rating: 4.8, email: 'mo_amsi@m-school.ps', phone: '0599000007', joinDate: '2022-01-01', permissions: { canEditProgress: true, canManageAttendance: true, canSendBroadcast: true, canViewReports: false } },

  // فرع النساء
  { id: 't10', name: 'أ. أفنان أبو الحسن', assignedMosque: CENTERS[2], specialization: 'مديرة فرع الطالبات', isActive: true, studentCount: 120, rating: 5.0, email: 'afnan@m-school.ps', phone: '0599000008', joinDate: '2022-01-01', permissions: { canEditProgress: true, canManageAttendance: true, canSendBroadcast: true, canViewReports: true } }
];

export const TRACKS: SyllabusTrack[] = [
  { id: 'tr1', name: 'برعم الهدى', badgeName: '🌱 برعم', requiredJuz: 1, minXp: 0, description: 'بداية رحلة النور بحفظ جزء عم.', requirements: ['إتقان الفاتحة', 'حفظ جزء عم'] },
  { id: 'tr2', name: 'فارس التثبيت', badgeName: '⚔️ فارس', requiredJuz: 5, minXp: 5000, description: 'المرحلة الثانية والتركيز على مخارج الحروف.', requirements: ['حفظ ٥ أجزاء', 'دراسة التحفة'] },
  { id: 'tr3', name: 'نجم الحلقات', badgeName: '🌟 نجم', requiredJuz: 15, minXp: 20000, description: 'نصف القرآن الكريم مع ضبط الأحكام.', requirements: ['حفظ ١٥ جزءاً', 'إجازة في الجزرية'] },
  { id: 'tr4', name: 'الحافظ المتقن', badgeName: '🏆 حافظ', requiredJuz: 30, minXp: 60000, description: 'ختم القرآن الكريم كاملاً برواية حفص.', requirements: ['سرد الختمة كاملة'] },
  { id: 'tr5', name: 'سفير الوحي', badgeName: '💎 سفير', requiredJuz: 30, minXp: 120000, description: 'مرحلة التمكين والإجازة بالسند المتصل.', requirements: ['السند المتصل لرسول الله ﷺ'] }
];
