'use server';
/**
 * @fileOverview An AI assistant that answers employee questions about LGU HR policies and procedures.
 *
 * - lguHrPolicyGuide - A function that handles employee queries regarding HR policies.
 * - LguHrPolicyGuideInput - The input type for the lguHrPolicyGuide function.
 * - LguHrPolicyGuideOutput - The return type for the lguHrPolicyGuide function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LguHrPolicyGuideInputSchema = z.object({
  question: z.string().describe("The employee's question about LGU HR policies or procedures."),
});
export type LguHrPolicyGuideInput = z.infer<typeof LguHrPolicyGuideInputSchema>;

const LguHrPolicyGuideOutputSchema = z.object({
  answer: z
    .string()
    .describe('An instant, accurate answer to the employee\'s question about LGU HR policies and procedures.'),
});
export type LguHrPolicyGuideOutput = z.infer<typeof LguHrPolicyGuideOutputSchema>;

export async function lguHrPolicyGuide(input: LguHrPolicyGuideInput): Promise<LguHrPolicyGuideOutput> {
  return lguHrPolicyGuideFlow(input);
}

const prompt = ai.definePrompt({
  name: 'lguHrPolicyGuidePrompt',
  input: {schema: LguHrPolicyGuideInputSchema},
  output: {schema: LguHrPolicyGuideOutputSchema},
  prompt: `You are an AI assistant for the LGU HR department, specializing in policies and procedures.
Your goal is to provide instant, accurate, and helpful answers to employee questions about LGU HR policies, guidelines, and procedural steps.
Always provide clear, concise, and easy-to-understand information based on common HR policies.
If you do not know the answer, politely state that you cannot provide the information and suggest contacting HR directly.

Employee Question: {{{question}}}`,
});

const lguHrPolicyGuideFlow = ai.defineFlow(
  {
    name: 'lguHrPolicyGuideFlow',
    inputSchema: LguHrPolicyGuideInputSchema,
    outputSchema: LguHrPolicyGuideOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
