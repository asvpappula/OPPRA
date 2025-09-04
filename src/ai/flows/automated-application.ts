'use server';
/**
 * @fileOverview Job matching and recommendation AI agent.
 *
 * - jobMatchAndRecommend - A function that handles the job matching and recommendation process.
 * - JobMatchAndRecommendInput - The input type for the jobMatchAndRecommend function.
 * - JobMatchAndRecommendOutput - The return type for the jobMatchAndRecommend function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const JobMatchAndRecommendInputSchema = z.object({
  userProfile: z.string().describe('The user profile, including skills, experience, and preferences.'),
  jobDescription: z.string().describe('The job description to match against the user profile.'),
});
export type JobMatchAndRecommendInput = z.infer<typeof JobMatchAndRecommendInputSchema>;

const JobMatchAndRecommendOutputSchema = z.object({
  matchScore: z.number().describe('A score indicating how well the job matches the user profile (0-1).'),
  reasoning: z.string().describe('Explanation of why the job was recommended or not.'),
});
export type JobMatchAndRecommendOutput = z.infer<typeof JobMatchAndRecommendOutputSchema>;

export async function jobMatchAndRecommend(input: JobMatchAndRecommendInput): Promise<JobMatchAndRecommendOutput> {
  return jobMatchAndRecommendFlow(input);
}

const prompt = ai.definePrompt({
  name: 'jobMatchAndRecommendPrompt',
  input: {schema: JobMatchAndRecommendInputSchema},
  output: {schema: JobMatchAndRecommendOutputSchema},
  prompt: `You are an AI job matching expert. Given a user profile and a job description, determine how well the job matches the user.

User Profile:
{{userProfile}}

Job Description:
{{jobDescription}}

Provide a match score between 0 and 1, and explain your reasoning for the recommendation.
Ensure that the matchScore is a number between 0 and 1.
`,
});

const jobMatchAndRecommendFlow = ai.defineFlow(
  {
    name: 'jobMatchAndRecommendFlow',
    inputSchema: JobMatchAndRecommendInputSchema,
    outputSchema: JobMatchAndRecommendOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
