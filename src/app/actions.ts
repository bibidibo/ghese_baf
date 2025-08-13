'use server';

import { generateHumorousSentence } from '@/ai/flows/generate-humorous-sentence';

export async function generateStory(
  answers: string[]
): Promise<{ success: boolean; sentence?: string; error?: string }> {
  if (!answers || answers.length < 5 || answers.some(a => !a.trim())) {
    return { success: false, error: 'All 5 answers are required.' };
  }

  try {
    const result = await generateHumorousSentence({ words: answers });
    if (result.sentence) {
      return { success: true, sentence: result.sentence };
    }
    return { success: false, error: 'Failed to generate story from AI.' };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'An unexpected error occurred while generating the story.' };
  }
}
