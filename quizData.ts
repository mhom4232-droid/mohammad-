
import { QuizQuestion } from './types';

export const QUIZ_DATABASE: QuizQuestion[] = [
  // --- علوم القرآن (سهل) ---
  { id: 'q_e1', category: 'quran', difficulty: 'easy', question: "ما هي السورة التي تعدل ثلث القرآن؟", options: ["الفاتحة", "الإخلاص", "الكرسي", "يس"], correctAnswer: 1 },
  { id: 'q_e2', category: 'quran', difficulty: 'easy', question: "ما هو أطول اسم سورة في القرآن؟", options: ["البقرة", "آل عمران", "المائدة", "الأنعام"], correctAnswer: 0 },
  { id: 'q_e3', category: 'quran', difficulty: 'easy', question: "كم عدد أجزاء القرآن الكريم؟", options: ["20 جزءاً", "30 جزءاً", "114 جزءاً", "60 جزءاً"], correctAnswer: 1 },
  
  // --- علوم القرآن (متوسط) ---
  { id: 'q_m1', category: 'quran', difficulty: 'medium', question: "كم عدد السور المدنية في القرآن الكريم؟", options: ["28 سورة", "30 سورة", "12 سورة", "86 سورة"], correctAnswer: 0 },
  { id: 'q_m2', category: 'quran', difficulty: 'medium', question: "من هو الصحابي الذي لُقب بـ (جامع القرآن)؟", options: ["عمر بن الخطاب", "عثمان بن عفان", "زيد بن ثابت", "علي بن أبي طالب"], correctAnswer: 1 },
  { id: 'q_m3', category: 'quran', difficulty: 'medium', question: "ما هي السورة التي تسمى (سنام القرآن)؟", options: ["يس", "الفاتحة", "البقرة", "الكهف"], correctAnswer: 2 },

  // --- علوم القرآن (صعب) ---
  { id: 'q_h1', category: 'quran', difficulty: 'hard', question: "ما هي السورة التي بدأت بـ (ألمر)؟", options: ["الرعد", "إبراهيم", "يونس", "هود"], correctAnswer: 0 },
  { id: 'q_h2', category: 'quran', difficulty: 'hard', question: "كم عدد كلمات القرآن الكريم (تقريباً)؟", options: ["77,439 كلمة", "66,000 كلمة", "100,000 كلمة", "50,000 كلمة"], correctAnswer: 0 },
  { id: 'q_h3', category: 'quran', difficulty: 'hard', question: "ما هو اسم السورة التي تنتهي جميع آياتها بحرف (السين)؟", options: ["الناس", "الإخلاص", "العصر", "القمر"], correctAnswer: 0 },

  // --- السيرة النبوية (سهل) ---
  { id: 's_e1', category: 'sirah', difficulty: 'easy', question: "ما اسم والدة النبي ﷺ؟", options: ["خديجة بنت خويلد", "آمنة بنت وهب", "حليمة السعدية", "فاطمة بنت أسد"], correctAnswer: 1 },
  { id: 's_e2', category: 'sirah', difficulty: 'easy', question: "في أي شهر وُلد النبي ﷺ؟", options: ["رمضان", "شوال", "ربيع الأول", "محرم"], correctAnswer: 2 },
  
  // --- السيرة النبوية (متوسط) ---
  { id: 's_m1', category: 'sirah', difficulty: 'medium', question: "كم كان عمر النبي ﷺ عندما نزل عليه الوحي؟", options: ["25 سنة", "30 سنة", "40 سنة", "45 سنة"], correctAnswer: 2 },
  { id: 's_m2', category: 'sirah', difficulty: 'medium', question: "ما اسم الغار الذي كان يتعبد فيه النبي ﷺ؟", options: ["غار ثور", "غار حراء", "كهف أهل الكهف", "غار المدينة"], correctAnswer: 1 },

  // --- السيرة النبوية (صعب) ---
  { id: 's_h1', category: 'sirah', difficulty: 'hard', question: "كم كان عمر النبي ﷺ عندما سافر مع عمه أبو طالب إلى الشام للمرة الأولى؟", options: ["12 سنة", "15 سنة", "9 سنوات", "20 سنة"], correctAnswer: 0 },
  { id: 's_h2', category: 'sirah', difficulty: 'hard', question: "من هو الصحابي الذي أرسله النبي ﷺ كأول سفير في الإسلام للمدينة؟", options: ["علي بن أبي طالب", "مصعب بن عمير", "جعفر بن أبي طالب", "أبو عبيدة الجراح"], correctAnswer: 1 },

  // --- قصص الأنبياء (سهل) ---
  { id: 'p_e1', category: 'prophets', difficulty: 'easy', question: "من هو النبي الذي لُقب بـ (أبو البشر)؟", options: ["نوح", "إبراهيم", "آدم", "محمد"], correctAnswer: 2 },
  { id: 'p_e2', category: 'prophets', difficulty: 'easy', question: "ما هي معجزة النبي صالح عليه السلام؟", options: ["العصا", "الناقة", "إحياء الموتى", "السفينة"], correctAnswer: 1 },

  // --- سير الصحابة (سهل) ---
  { id: 'sa_e1', category: 'sahaba', difficulty: 'easy', question: "من هو أول من آمن من الرجال؟", options: ["عمر بن الخطاب", "علي بن أبي طالب", "أبو بكر الصديق", "عثمان بن عفان"], correctAnswer: 2 },
  { id: 'sa_e2', category: 'sahaba', difficulty: 'easy', question: "من هو الصحابي الذي لُقب بـ (الفاروق)؟", options: ["أبو بكر", "عمر بن الخطاب", "حمزة بن عبد المطلب", "خالد بن الوليد"], correctAnswer: 1 }
];
