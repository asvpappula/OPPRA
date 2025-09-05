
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

export const applications: Application[] = [
    { id: '1', jobTitle: 'Software Engineer Intern', company: 'Google', dateApplied: '2024-07-20', status: 'Interviewing' },
    { id: '2', jobTitle: 'Product Manager Intern', company: 'Facebook', dateApplied: '2024-07-18', status: 'Applied' },
    { id: '3', jobTitle: 'Data Science Intern', company: 'Amazon', dateApplied: '2024-07-15', status: 'Viewed' },
    { id: '4', jobTitle: 'UX Design Intern', company: 'Apple', dateApplied: '2024-07-12', status: 'Rejected' },
    { id: '5', jobTitle: 'Marketing Intern', company: 'Microsoft', dateApplied: '2024-07-10', status: 'Offer' },
];

export type CreditHistoryItem = {
    id: string;
    description: string;
    amount: number;
    date: string;
}

export const creditHistory: CreditHistoryItem[] = [
    { id: '1', description: 'Initial credit grant', amount: 10, date: '2024-07-01' },
    { id: '2', description: 'Purchased Pro Pack', amount: 50, date: '2024-07-10' },
    { id: '3', description: 'Applied to Google', amount: -1, date: '2024-07-20' },
    { id: '4', description: 'Applied to Facebook', amount: -1, date: '2024-07-18' },
    { id: '5', description: 'Applied to Amazon', amount: -1, date: '2024-07-15' },
    { id: '6', description: 'Applied to Apple', amount: -1, date: '2024-07-12' },
    { id: '7', description: 'Applied to Microsoft', amount: -1, date: '2024-07-10' },
];
