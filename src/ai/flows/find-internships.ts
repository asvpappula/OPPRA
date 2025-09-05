'use server';
/**
 * @fileOverview Finds internships based on a user's role preference.
 *
 * - findInternships - A function that finds internships.
 * - FindInternshipsInput - The input type for the findInternships function.
 * - FindInternshipsOutput - The return type for the findInternships function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FindInternshipsInputSchema = z.object({
  role: z.string().describe('The desired internship role.'),
});
export type FindInternshipsInput = z.infer<typeof FindInternshipsInputSchema>;

const JobSchema = z.object({
    id: z.string().describe("A unique identifier for the job."),
    title: z.string().describe("The title of the job."),
    company: z.string().describe("The company offering the job."),
    location: z.string().describe("The location of the job."),
    type: z.enum(["Full-time", "Part-time", "Contract"]).describe("The type of employment."),
    description: z.string().describe("A description of the job."),
    postedAt: z.string().describe("The date the job was posted."),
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
        description: 'Search for internships on various job sites like LinkedIn, Indeed, and company career pages.',
        inputSchema: z.object({
            query: z.string().describe("The search query, e.g., 'Software Engineering Internships'"),
        }),
        outputSchema: FindInternshipsOutputSchema
    },
    async (input) => {
        // In a real application, this would use a web scraping service or API to search job boards.
        // For this demo, we'll return a set of realistic mock data.
        console.log(`Searching for internships with query: ${input.query}`);
        
        return {
            jobs: [
                {
                    id: 'swe-google-1',
                    title: 'Software Engineer Intern',
                    company: 'Google',
                    location: 'Mountain View, CA',
                    type: 'Full-time',
                    description: 'Work on core Google products and services. Responsibilities include designing, developing, testing, deploying, maintaining and improving software.',
                    postedAt: '2024-07-20T10:00:00Z',
                },
                {
                    id: 'swe-meta-1',
                    title: 'Software Engineering Intern, University Grad',
                    company: 'Meta',
                    location: 'Menlo Park, CA',
                    type: 'Full-time',
                    description: 'Join us for a 12-week internship. You will be paired with a mentor and work on a meaningful project that impacts billions of people.',
                    postedAt: '2024-07-19T12:30:00Z',
                },
                {
                    id: 'swe-amazon-1',
                    title: 'SDE Intern',
                    company: 'Amazon',
                    location: 'Seattle, WA',
                    type: 'Full-time',
                    description: 'As a Software Development Engineer (SDE) Intern, you will be a full-fledged member of a software development team, working on projects that have a direct impact on our customers.',
                    postedAt: '2024-07-18T15:00:00Z',
                },
                 {
                    id: 'swe-netflix-1',
                    title: 'Intern - L1',
                    company: 'Netflix',
                    location: 'Los Gatos, CA',
                    type: 'Full-time',
                    description: 'Interns at Netflix are given the opportunity to work on challenging projects that have a real impact on our business.',
                    postedAt: '2024-07-21T09:00:00Z',
                },
                {
                    id: 'swe-apple-1',
                    title: 'Software Engineering Intern',
                    company: 'Apple',
                    location: 'Cupertino, CA',
                    type: 'Full-time',
                    description: 'This is an opportunity to work with the team that created the world’s most advanced mobile operating system.',
                    postedAt: '2024-07-20T18:00:00Z',
                },
                {
                    id: 'swe-microsoft-1',
                    title: 'Software Engineer: Intern Opportunity',
                    company: 'Microsoft',
                    location: 'Redmond, WA',
                    type: 'Full-time',
                    description: 'Our software engineers work on a variety of projects, including building new features, improving existing products, and developing new technologies.',
                    postedAt: '2024-07-17T11:00:00Z',
                }
            ],
        }
    }
);


const prompt = ai.definePrompt({
  name: 'findInternshipsPrompt',
  input: {schema: FindInternshipsInputSchema},
  output: {schema: FindInternshipsOutputSchema},
  prompt: `You are an expert at finding internships. Use the provided tools to find internships for the given role.
Role: {{{role}}}`,
  tools: [findInternshipsTool],
});

const findInternshipsFlow = ai.defineFlow(
  {
    name: 'findInternshipsFlow',
    inputSchema: FindInternshipsInputSchema,
    outputSchema: FindInternshipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
