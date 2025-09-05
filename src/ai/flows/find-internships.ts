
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


// This function now uses Apify to scrape a job site.
async function scrapeJobSites(query: string): Promise<FindInternshipsOutput> {
    console.log(`Starting Apify scrape for: ${query}`);

    if (!process.env.APIFY_TOKEN) {
        console.error("APIFY_TOKEN is not set in .env file.");
        throw new Error("Apify token is not configured.");
    }
    
    const client = new ApifyClient({
        token: process.env.APIFY_TOKEN,
    });

    // We will use the generic 'apify/web-scraper' actor.
    // This example is configured for a mock job site, but can be adapted.
    // In a real scenario, you might have different actors for different job boards.
    const actorCall = await client.actor('apify/web-scraper').call({
        "startUrls": [
            { "url": `https://web-scraper-demo.apify.org/search?q=${encodeURIComponent(query)}` }
        ],
        "pageFunction": `
            async function pageFunction(context) {
                const { $, request, log } = context;
                if (request.label === 'DETAIL') {
                    const title = $('header h1').text();
                    const company = $('.vendor').text();
                    const location = $('.location').text(); // Placeholder
                    const description = $('.description').text();
                    
                    const job = {
                        title,
                        company,
                        description,
                        location: location || 'N/A',
                        url: request.url,
                    };
                    return job;
                }

                log.info('Scraping search results.');
                const jobs = [];
                for (const el of $('.product-card')) {
                    const title = $(el).find('.title').text();
                    const url = $(el).find('a').attr('href');
                    
                    jobs.push({
                        title: title,
                        company: 'DemoCorp', // Placeholder for demo
                        location: 'Remote', // Placeholder
                        type: 'Internship',
                        description: $(el).find('.description').text(),
                        postedAt: new Date().toISOString(),
                        id: url.split('/').pop(),
                        url: url
                    });
                }
                return jobs;
            }
        `
    });

    const { items } = await client.dataset(actorCall.defaultDatasetId).listItems();
    
    // The items from the scraper need to be mapped to our JobSchema.
    const jobs = items.map((item: any) => ({
        id: item.id || item.url,
        title: item.title,
        company: item.company,
        location: item.location,
        type: "Internship", // Assume all scraped jobs are internships for this flow
        description: item.description,
        postedAt: item.postedAt || new Date().toISOString(),
        url: item.url,
    }));

    return { jobs };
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
        console.log(`Using Apify scraping tool for query: ${input.query}`);
        try {
            return await scrapeJobSites(input.query);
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
