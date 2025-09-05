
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
import { ApifyClient } from 'apify-client';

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


async function scrapeLinkedIn(query: string): Promise<FindInternshipsOutput> {
    console.log(`Starting Apify scrape for LinkedIn with query: ${query}`);

    if (!process.env.APIFY_TOKEN) {
        console.error("APIFY_TOKEN is not set in .env file.");
        throw new Error("Apify token is not configured.");
    }
    
    const client = new ApifyClient({
        token: process.env.APIFY_TOKEN,
    });
    
    // Using a specialized LinkedIn scraper actor for better reliability
    const actorCall = await client.actor('surayareddy/linkedin-jobs-scraper').call({
        "search_keywords": query,
        "location": "United States", // You can make this dynamic later
        "max_pages": 1, // Limit for demo purposes
        "max_jobs": 20, // Limit for demo purposes
    });

    const { items } = await client.dataset(actorCall.defaultDatasetId).listItems();
    
    // The items from the scraper need to be mapped to our JobSchema.
    const jobs = items.map((item: any) => ({
        id: item.job_id || item.job_url,
        title: item.job_title,
        company: item.company_name,
        location: item.job_location,
        type: "Internship", // The scraper might not specify this, so we assume for now.
        description: item.job_description || "No description available.",
        postedAt: item.posted_on || new Date().toISOString(),
        url: item.job_url,
    }));

    return { jobs };
}


const findInternshipsTool = ai.defineTool(
    {
        name: 'findInternshipsTool',
        description: 'Search for internships on LinkedIn.',
        inputSchema: z.object({
            query: z.string().describe("The search query, e.g., 'Software Engineering Internships'"),
        }),
        outputSchema: FindInternshipsOutputSchema
    },
    async (input) => {
        console.log(`Using Apify LinkedIn scraping tool for query: ${input.query}`);
        try {
            // In a real app, you might call different scrapers here and merge the results.
            return await scrapeLinkedIn(input.query);
        } catch (error) {
            console.error("Apify scraping failed:", error);
            // Fallback to mock data if the scrape fails.
             return {
                jobs: [
                    {
                        id: 'fallback-swe-google-1',
                        title: 'Software Engineer Intern (Fallback)',
                        company: 'Google',
                        location: 'Mountain View, CA',
                        type: 'Internship',
                        description: 'This is a fallback job description. The live scrape failed.',
                        postedAt: new Date().toISOString(),
                        url: 'https://careers.google.com/'
                    }
                ],
            };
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
    // The output can sometimes be null if the model decides not to call the tool.
    // We'll return an empty array in that case.
    return output || { jobs: [] };
  }
);
