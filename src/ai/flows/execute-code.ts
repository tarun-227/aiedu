
'use server';
/**
 * @fileOverview A code execution AI agent.
 *
 * - executeCode - A function that handles the code execution process.
 * - ExecuteCodeInput - The input type for the executeCode function.
 * - ExecuteCodeOutput - The return type for the executeCode function.
 */

import { z } from 'zod';

const ExecuteCodeInputSchema = z.object({
  code: z.string().describe('The code to execute'),
  language: z.string().describe('The programming language for the code'),
});
export type ExecuteCodeInput = z.infer<typeof ExecuteCodeInputSchema>;

const ExecuteCodeOutputSchema = z.object({
  output: z.string().describe('The output of the code execution'),
});
export type ExecuteCodeOutput = z.infer<typeof ExecuteCodeOutputSchema>;

// Judge0 Language IDs: https://judge0.com/
const LANGUAGE_IDS: Record<string, number> = {
  cpp: 54, // GCC 9.2.0
  c: 50, // GCC 9.2.0
  python: 71, // Python 3.8.1
  java: 62, // OpenJDK 13.0.1
  rust: 73, // Rust 1.40.0
};

export async function executeCode(
  input: ExecuteCodeInput
): Promise<ExecuteCodeOutput> {
  // Always use Piston (stable online executor). This avoids local Docker issues on Windows.
  try {
    // Call our own API route to avoid CORS/network issues from the browser
    const baseUrl = (() => {
      if (process.env.NEXT_PUBLIC_BASE_URL && process.env.NEXT_PUBLIC_BASE_URL.trim()) {
        return process.env.NEXT_PUBLIC_BASE_URL.replace(/\/$/, '');
      }
      if (process.env.VERCEL_URL && process.env.VERCEL_URL.trim()) {
        return `https://${process.env.VERCEL_URL}`;
      }
      return 'http://localhost:9002';
    })();
    const resp = await fetch(`${baseUrl}/api/execute`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: input.code, language: input.language }),
      cache: 'no-store',
    });
    const data = await resp.json().catch(() => ({ output: 'Error: Invalid response from executor.' }));
    return { output: typeof data?.output === 'string' ? data.output : 'Error: Invalid response from executor.' };
  } catch (error) {
    return { output: 'Error: Could not reach executor endpoint.' };
  }
}
