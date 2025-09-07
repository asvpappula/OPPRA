
'use server';
/**
 * @fileOverview Finds internships based on a user's role preference.
 *
 * - findInternships - A function that finds internships.
 * - FindInternshipsInput - The input type for the findInternships function.
 * - FindInternshipsOutput - The return type for the findInternships function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const FindInternshipsInputSchema = z.object({
  role: z.string().describe('The desired internship role.'),
});
export type FindInternshipsInput = z.infer<typeof FindInternshipsInputSchema>;

const JobSchema = z.object({
    id: z.string().describe("A unique identifier for the job."),
    title: z.string().describe("The title of the job."),
    company: z.string().describe("The company offering the job."),
    location: z.string().describe("The location of the job."),
    type: z.enum(["Full-time", "Part-time", "Contract", "Internship"]).describe("The type of employment."),
    description: z.string().describe("A description of the job."),
    postedAt: z.string().describe("The date the job was posted."),
    url: z.string().url().describe("The direct URL to the job posting.")
});

const FindInternshipsOutputSchema = z.object({
  jobs: z.array(JobSchema).describe('A list of found internship opportunities.'),
});
export type FindInternshipsOutput = z.infer<typeof FindInternshipsOutputSchema>;

export async function findInternships(input: FindInternshipsInput): Promise<FindInternshipsOutput> {
  return findInternshipsFlow(input);
}

const findInternshipsTool = ai.defineTool(
    {
        name: 'findInternshipsTool',
        description: 'Search for internships based on a query.',
        inputSchema: z.object({
            query: z.string().describe("The search query, e.g., 'Software Engineering Internships'"),
        }),
        outputSchema: FindInternshipsOutputSchema
    },
    async (input) => {
        console.log(`Finding internships for query: ${input.query}`);
        // Returning mock data as Apify has been removed.
        return {
            jobs: [
                {
                    id: 'mock-swe-google-1',
                    title: 'Software Engineer Intern',
                    company: 'Google',
                    location: 'Mountain View, CA',
                    type: 'Internship',
                    description: 'Join Google as a Software Engineer Intern and work on exciting projects.',
                    postedAt: new Date().toISOString(),
                    url: 'https://careers.google.com/'
                },
                {
                    id: 'mock-pm-meta-1',
                    title: 'Product Manager Intern',
                    company: 'Meta',
                    location: 'Menlo Park, CA',
                    type: 'Internship',
                    description: 'As a Product Manager Intern at Meta, you will help define and build our products.',
                    postedAt: new Date().toISOString(),
                    url: 'https://www.metacareers.com/'
                },
                {
                    id: 'mock-ds-amazon-1',
                    title: 'Data Scientist Intern',
                    company: 'Amazon',
                    location: 'Seattle, WA',
                    type: 'Internship',
                    description: 'Work with large datasets and machine learning models as a Data Scientist Intern at Amazon.',
                    postedAt: new Date().toISOString(),
                    url: 'https://www.amazon.jobs/'
                }
            ],
        };
    }
);


const findInternshipsFlow = ai.defineFlow(
  {
    name: 'findInternshipsFlow',
    inputSchema: FindInternshipsInputSchema,
    outputSchema: FindInternshipsOutputSchema,
  },
  async input => {
    // Call the tool directly to avoid any JSON parsing issues from a text prompt.
    return await findInternshipsTool({ query: input.role });
  }
);
