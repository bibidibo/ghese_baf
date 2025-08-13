'use server';
/**
 * @fileOverview A flow that generates a humorous sentence from a list of words.
 *
 * - generateHumorousSentence - A function that generates a humorous sentence.
 * - GenerateHumorousSentenceInput - The input type for the generateHumorousSentence function.
 * - GenerateHumorousSentenceOutput - The return type for the generateHumorousSentence function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateHumorousSentenceInputSchema = z.object({
  words: z.array(z.string()).describe('An array of words to combine into a humorous sentence.'),
});
export type GenerateHumorousSentenceInput = z.infer<typeof GenerateHumorousSentenceInputSchema>;

const GenerateHumorousSentenceOutputSchema = z.object({
  sentence: z.string().describe('The generated humorous sentence.'),
});
export type GenerateHumorousSentenceOutput = z.infer<typeof GenerateHumorousSentenceOutputSchema>;

export async function generateHumorousSentence(input: GenerateHumorousSentenceInput): Promise<GenerateHumorousSentenceOutput> {
  return generateHumorousSentenceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateHumorousSentencePrompt',
  input: {schema: GenerateHumorousSentenceInputSchema},
  output: {schema: GenerateHumorousSentenceOutputSchema},
  prompt: `You are a creative writer who specializes in making funny sentences.

  Combine the following words into a short, coherent, and humorous sentence:

  {{#each words}}
  - {{{this}}}
  {{/each}}
  `,
});

const generateHumorousSentenceFlow = ai.defineFlow(
  {
    name: 'generateHumorousSentenceFlow',
    inputSchema: GenerateHumorousSentenceInputSchema,
    outputSchema: GenerateHumorousSentenceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
