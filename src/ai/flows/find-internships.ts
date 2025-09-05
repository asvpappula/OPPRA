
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

function getApifyClient(): ApifyClient {
    if (!process.env.APIFY_TOKEN) {
        console.error("APIFY_TOKEN is not set in .env file.");
        throw new Error("Apify token is not configured.");
    }
    return new ApifyClient({ token: process.env.APIFY_TOKEN });
}

async function scrapeLinkedIn(query: string): Promise<FindInternshipsOutput> {
    console.log(`Starting Apify scrape for LinkedIn with query: ${query}`);
    const client = getApifyClient();
    
    // Using a specialized LinkedIn scraper actor for better reliability
    const actorCall = await client.actor('surayareddy/linkedin-jobs-scraper').call({
        "search_keywords": query,
        "location": "United States", // You can make this dynamic later
        "max_pages": 1, // Limit for demo purposes
        "max_jobs": 10, // Limit for demo purposes
    });

    const { items } = await client.dataset(actorCall.defaultDatasetId).listItems();
    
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

    console.log(`Found ${jobs.length} jobs on LinkedIn.`);
    return { jobs };
}

async function scrapeIndeed(query: string): Promise<FindInternshipsOutput> {
    console.log(`Starting Apify scrape for Indeed with query: ${query}`);
    const client = getApifyClient();
    
    const actorCall = await client.actor('dtrungtin/indeed-scraper').call({
        "positions": query,
        "country": "US",
        "location": "United States",
        "maxItems": 10, // Limit for demo purposes
    });

    const { items } = await client.dataset(actorCall.defaultDatasetId).listItems();

    const jobs = items.map((item: any) => ({
        id: item.jobKey || item.url,
        title: item.title,
        company: item.company,
        location: item.location,
        type: "Internship",
        description: item.summary || "No description available.",
        postedAt: item.postedAt || new Date().toISOString(),
        url: item.url,
    }));
    
    console.log(`Found ${jobs.length} jobs on Indeed.`);
    return { jobs };
}

async function scrapeHandshake(query: string): Promise<FindInternshipsOutput> {
    console.log(`Attempting to scrape Handshake with query: ${query}`);
    // NOTE: As of now, there is no reliable, public Apify actor for Handshake
    // because it requires authentication. To implement this, you would need to
    // find or build a custom actor that can handle the Handshake login process.
    // For now, this function will return an empty array.
    
    // Example of what it might look like with a custom actor:
    /*
    const client = getApifyClient();
    const actorCall = await client.actor('your-custom-handshake-actor').call({
        "searchQuery": query,
        "maxResults": 10,
    });
    const { items } = await client.dataset(actorCall.defaultDatasetId).listItems();
    const jobs = items.map(...) // map items to JobSchema
    return { jobs };
    */
    
    console.log("No public Handshake scraper available. Returning 0 jobs.");
    return { jobs: [] };
}


const findInternshipsTool = ai.defineTool(
    {
        name: 'findInternshipsTool',
        description: 'Search for internships on LinkedIn, Indeed, and Handshake.',
        inputSchema: z.object({
            query: z.string().describe("The search query, e.g., 'Software Engineering Internships'"),
        }),
        outputSchema: FindInternshipsOutputSchema
    },
    async (input) => {
        console.log(`Using Apify scraping tools for query: ${input.query}`);
        try {
            const results = await Promise.allSettled([
                scrapeLinkedIn(input.query),
                scrapeIndeed(input.query),
                scrapeHandshake(input.query)
            ]);
            
            const allJobs = results
                .filter(result => result.status === 'fulfilled')
                .flatMap(result => (result as PromiseFulfilledResult<FindInternshipsOutput>).value.jobs);

            console.log(`Found a total of ${allJobs.length} jobs from all sources.`);

            // Ensure we have some jobs, otherwise provide fallback for demonstration
            if (allJobs.length === 0) {
                 console.log("No jobs found from scraping, providing fallback.");
                 return {
                    jobs: [
                        {
                            id: 'fallback-swe-no-results-1',
                            title: 'Software Engineer Intern (No Results Fallback)',
                            company: 'Demo Company',
                            location: 'Anytown, USA',
                            type: 'Internship',
                            description: 'No live jobs were found from the scrape. This is a placeholder to show the UI works.',
                            postedAt: new Date().toISOString(),
                            url: 'https://example.com'
                        }
                    ],
                 }
            }

            return { jobs: allJobs };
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
    // The prompt will call the findInternshipsTool
    const {output} = await prompt(input);
    
    // The output can sometimes be null if the model decides not to call the tool.
    // We'll return an empty array in that case.
    return output || { jobs: [] };
  }
);
