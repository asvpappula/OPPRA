
export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract";
  description: string;
  postedAt: string;
};

export const jobs: Job[] = [
  {
    id: "1",
    title: "Senior Frontend Engineer",
    company: "Stripe",
    location: "Remote",
    type: "Full-time",
    description: "Seeking a senior frontend engineer with deep experience in React, TypeScript, and modern web technologies. You will be responsible for building and maintaining user-facing features, improving performance, and collaborating with design and product teams to create world-class experiences. You'll join a team of dedicated, brilliant engineers in a fast-paced environment.",
    postedAt: "2 weeks ago",
  },
  {
    id: "2",
    title: "Product Manager, AI",
    company: "Google",
    location: "Mountain View, CA",
    type: "Full-time",
    description: "Lead the development of new AI-powered products. Requires a strong technical background and extensive experience in product management, from conception to launch. You'll work with cross-functional teams to define product vision, strategy, and roadmap. Ideal candidates are passionate about artificial intelligence and its potential to change the world.",
    postedAt: "1 day ago",
  },
  {
    id: "3",
    title: "Full-Stack Developer",
    company: "Netflix",
    location: "Los Gatos, CA",
    type: "Full-time",
    description: "Join the content platform engineering team to build the next generation of tools for content creation and management. We are looking for a versatile engineer proficient in both front-end (React) and back-end (Node.js, Java) technologies. Experience with microservices and cloud platforms like AWS is a huge plus.",
    postedAt: "5 days ago",
  },
  {
    id: "4",
    title: "UX/UI Designer",
    company: "Figma",
    location: "Remote",
    type: "Contract",
    description: "We're looking for a talented UX/UI designer to help us shape the future of collaborative design tools. You will be involved in every aspect of the product development process, from brainstorming the next great product innovation to tweaking pixels right before launch. A strong portfolio of previous work is required.",
    postedAt: "1 month ago",
  },
  {
    id: "5",
    title: "Data Scientist",
    company: "OpenAI",
    location: "San Francisco, CA",
    type: "Full-time",
    description: "As a data scientist at OpenAI, you will work on analyzing large-scale data to extract insights that inform our research and product direction. You should have a strong background in statistics, machine learning, and programming (Python). Experience with deep learning frameworks like TensorFlow or PyTorch is highly desirable.",
    postedAt: "3 days ago",
  },
  {
    id: "6",
    title: "DevOps Engineer",
    company: "Vercel",
    location: "Remote",
    type: "Full-time",
    description: "We are seeking a DevOps engineer to help us build and maintain our infrastructure. You will be responsible for automating our build and deployment pipelines, ensuring the reliability and scalability of our systems, and working with developers to improve their workflows. Experience with Kubernetes, Docker, and CI/CD tools is essential.",
    postedAt: "10 days ago",
  },
];

export type Application = {
  id: string;
  jobTitle: string;
  company: string;
  dateApplied: string;
  status: "Applied" | "Viewed" | "Interviewing" | "Offer" | "Rejected";
}

export const applications: Application[] = [
  { id: "1", jobTitle: "Backend Engineer", company: "Vercel", dateApplied: "2024-05-20", status: "Interviewing"},
  { id: "2", jobTitle: "UX Designer", company: "Figma", dateApplied: "2024-05-18", status: "Viewed"},
  { id: "3", jobTitle: "Data Scientist", company: "OpenAI", dateApplied: "2024-05-15", status: "Rejected"},
  { id: "4", jobTitle: "Product Manager", company: "Stripe", dateApplied: "2024-06-01", status: "Applied"},
  { id: "5", jobTitle: "Frontend Developer", company: "Netflix", dateApplied: "2024-06-05", status: "Applied"},
];

export type CreditHistoryItem = {
    id: string;
    description: string;
    amount: number;
    date: string;
}

export const creditHistory: CreditHistoryItem[] = [
    { id: '1', description: 'Initial credit grant', amount: 10, date: '2024-06-01' },
    { id: '2', description: 'Applied to Backend Engineer at Vercel', amount: -1, date: '2024-06-02' },
    { id: '3', description: 'Applied to UX Designer at Figma', amount: -1, date: '2024-06-03' },
    { id: '4', description: 'Purchased Pro Credit Pack', amount: 50, date: '2024-06-05' },
    { id: '5', description: 'Applied to Data Scientist at OpenAI', amount: -1, date: '2024-06-06' },
]
