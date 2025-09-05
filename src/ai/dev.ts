'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/automated-application.ts';
import '@/ai/flows/resume-parser.ts';
import '@/ai/flows/find-internships.ts';
