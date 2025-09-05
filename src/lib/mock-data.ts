
export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  description: string;
  postedAt: string;
  url: string;
};

export const jobs: Job[] = [];

export type Application = {
  id: string;
  jobTitle: string;
  company: string;
  dateApplied: string;
  status: "Applied" | "Viewed" | "Interviewing" | "Offer" | "Rejected";
}

export const applications: Application[] = [];

export type CreditHistoryItem = {
    id: string;
    description: string;
    amount: number;
    date: string;
}

export const creditHistory: CreditHistoryItem[] = [];
