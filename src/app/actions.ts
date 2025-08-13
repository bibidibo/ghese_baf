'use server';

import { generateHumorousSentence } from '@/ai/flows/generate-humorous-sentence';

export async function generateStory(
  answers: string[]
): Promise<{ success: boolean; sentence?: string; error?: string }> {
  if (!answers || answers.length < 5 || answers.some(a => !a.trim())) {
    return { success: false, error: 'وارد کردن هر ۵ پاسخ الزامی است.' };
  }

  try {
    const result = await generateHumorousSentence({ words: answers });
    if (result.sentence) {
      return { success: true, sentence: result.sentence };
    }
    return { success: false, error: 'هوش مصنوعی نتوانست داستانی بسازد.' };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'یک خطای غیرمنتظره در هنگام ساخت داستان رخ داد.' };
  }
}
