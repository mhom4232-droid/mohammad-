
import { GoogleGenAI, Modality } from "@google/genai";
import { Student, ProgressRecord } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * المعلم الذكي - يستخدم نموذج Gemini 3 Pro للمهام المعقدة والتربوية
 */
export async function askSmartTeacher(query: string, level: 'easy' | 'medium' | 'hard' = 'medium') {
  try {
    const levelInstructions = {
      easy: "خاطب الطالب بلغة بسيطة جداً وقصصية، ركز على الأخلاق والتشجيع كأنك تخاطب طفلاً في السابعة.",
      medium: "خاطب الطالب بلغة تربوية متوازنة، قدم شروحات واضحة ومعقولة تناسب الفئة العمرية المتوسطة.",
      hard: "خاطب الطالب بلغة أكاديمية عميقة، استشهد بالمصادر الفقهية واللغوية، وقدم تفاصيل دقيقة في علوم القراءات والتدبر."
    };

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: query,
      config: {
        systemInstruction: `أنت "المعلم الحكيم والمربي القائد" في مدرسة محمد ﷺ. المستوى المطلوب: ${levelInstructions[level]} أسلوبك: وقور، حكيم، ولطيف. ابدأ دائماً بـ (بني ريحانة القرآن..) أو (ابنتي الغالية..). التزم بالدقة العلمية والتربوية.`,
        thinkingConfig: { thinkingBudget: 2048 },
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("AI Teacher Error:", error);
    return "بني، واجهتني صعوبة في الوصول لسجل الحكمة حالياً، استعن بالله وأعد المحاولة بعد قليل.";
  }
}

/**
 * خدمة التسميع المباشر (Gemini Live)
 */
export const connectLiveTajweed = async (callbacks: any) => {
  return ai.live.connect({
    model: 'gemini-2.5-flash-native-audio-preview-12-2025',
    callbacks,
    config: {
      responseModalities: [Modality.AUDIO],
      systemInstruction: 'أنت خبير تجويد وقراءات في مدرسة محمد ﷺ. استمع لتلاوة الطالب بدقة، وصحح له الأخطاء في مخارج الحروف وأحكام النون والميم الساكنة والمدود بلطف ووقار.',
      speechConfig: {
        voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } }
      }
    }
  });
};

/**
 * مستكشف التدبر - تحليل عميق للآيات
 */
export async function exploreTafsir(verse: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `قدم تفسيراً تدبرياً عميقاً للآية التالية: "${verse}" مع ذكر اللطائف اللغوية والمقاصد التربوية.`,
      config: {
        systemInstruction: "أنت عالم متبحر في تفسير القرآن الكريم. حلل الآية بطريقة منظمة: 1. المعنى العام. 2. اللطائف اللغوية. 3. الهدايات العملية. اجعل لغتك أدبية رفيعة.",
        thinkingConfig: { thinkingBudget: 3072 },
        temperature: 0.6,
      }
    });
    return response.text;
  } catch (error) { 
    return "نعتذر، واجهنا صعوبة في فتح آفاق التدبر حالياً."; 
  }
}

/**
 * المساعد العام
 */
export async function askGeneralChatbot(query: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: "أنت المساعد الذكي لمدرسة محمد ﷺ. وظيفتك مساعدة الطلاب في استخدام الموقع والإجابة على أسئلة عامة حول القرآن والسيرة بأسلوب محبب وودود.",
        temperature: 0.8,
      }
    });
    return response.text;
  } catch (error) { 
    return "أواجه بعض الصعوبات التقنية حالياً، جرب المحاولة لاحقاً."; 
  }
}

/**
 * تحليل مسار الطالب
 */
export async function generateStudentInsight(student: Student, history: ProgressRecord[]) {
  try {
    const prompt = `حلل مسار الطالب ${student.name} الذي أتم ${student.juzCount} جزءاً ونقاطه ${student.points}. أعطِ توجيهاً تربوياً مخصصاً يدفعه للتميز.`;
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { 
        systemInstruction: "أنت موجه تربوي قدير. ردك موجز، عميق، ومؤثر، لا يتجاوز 50 كلمة.",
      }
    });
    return response.text;
  } catch (error) { 
    return "طريق القرآن هو طريق النور، فاستمسك بالذي أوحي إليك."; 
  }
}
