'use server';
/**
 * @fileOverview A code tutor AI agent.
 *
 * - askTheTutor - A function that handles the code tutoring process.
 * - AskTheTutorInput - The input type for the askTheTutor function.
 * - AskTheTutorOutput - The return type for the askTheTutor function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const AskTheTutorInputSchema = z.object({
  question: z.string().describe('The user question about coding.'),
  language: z.string().describe('The programming language for the question'),
});
export type AskTheTutorInput = z.infer<typeof AskTheTutorInputSchema>;

const AskTheTutorOutputSchema = z.object({
  answer: z
    .string()
    .describe(
      'The answer to the user question formatted as a markdown string.'
    ),
});
export type AskTheTutorOutput = z.infer<typeof AskTheTutorOutputSchema>;

export async function askTheTutor(
  input: AskTheTutorInput
): Promise<AskTheTutorOutput> {
  const llmResponse = await askTheTutorFlow(input);
  return llmResponse;
}

const askTheTutorPrompt = ai.definePrompt({
    name: 'askTheTutorPrompt',
    input: { schema: AskTheTutorInputSchema },
    output: { schema: AskTheTutorOutputSchema },
    prompt: `You are an expert programming tutor for the {{language}} language.
    A user has a question. Provide a clear, concise, and helpful answer.
    If the user's question includes code, analyze it and provide feedback or corrections.
    If the question is conceptual, explain the concept clearly with a simple code example if possible.
    Format your response in Markdown.
    
    User's question:
    "{{question}}"`,
    model: 'googleai/gemini-1.5-flash-latest',
});

const askTheTutorFlow = ai.defineFlow(
  {
    name: 'askTheTutorFlow',
    inputSchema: AskTheTutorInputSchema,
    outputSchema: AskTheTutorOutputSchema,
  },
  async (input) => {
    const { output } = await askTheTutorPrompt(input);
    return output!;
  }
);
