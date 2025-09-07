
'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Edit, Search, Loader2, View } from 'lucide-react';
import type { Job } from '@/lib/mock-data';
import JobCard from '@/components/dashboard/job-card';
import { findInternships } from '@/ai/flows/find-internships';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { getUserProfile } from '@/lib/user-profile';
import type { OnboardingFormValues } from '@/app/onboarding/page';
import { useFileViewer } from '@/hooks/use-file-viewer';

export default function DashboardPage() {
  const [profile, setProfile] = useState<OnboardingFormValues | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [internshipQuery, setInternshipQuery] = useState("");
  const { toast } = useToast();
  const { viewFile } = useFileViewer();

  useEffect(() => {
    const userProfile = getUserProfile();
    setProfile(userProfile);
    if (userProfile?.roleInterests && userProfile.roleInterests.length > 0) {
      const roleOptions = [
          { value: 'swe', label: 'Software Engineering Intern' },
          { value: 'ai-ml', label: 'AI/ML Intern' },
          { value: 'data', label: 'Data Analyst Intern' },
          { value: 'design', label: 'Design/UX Intern' },
          { value: 'pm', label: 'Product Manager Intern' },
          { value: 'quant', label: 'Quantitative Trading Intern' },
      ];
      const firstRole = roleOptions.find(o => o.value === userProfile.roleInterests[0]);
      setInternshipQuery(firstRole?.label || userProfile.roleInterests[0]);
    }
  }, []);

  const handleFindInternships = async () => {
      if (!internshipQuery) {
          toast({
              title: "Search query is empty",
              description: "Please enter a role to search for.",
              variant: "destructive",
          });
          return;
      }
      setIsLoading(true);
      try {
          const result = await findInternships({ role: internshipQuery });
          setJobs(result.jobs);
          if (result.jobs.length > 0) {
            toast({
                title: "Internships Found!",
                description: `We found ${result.jobs.length} opportunities for you.`,
            });
          } else {
             toast({
                title: "No Internships Found",
                description: `We couldn't find any internships for "${internshipQuery}". Try a different search term.`,
                variant: "destructive"
            });
          }
      } catch (error) {
          console.error("Failed to find internships:", error);
          toast({
              title: "Error",
              description: "Could not find internships. Please try again.",
              variant: "destructive",
          });
      } finally {
          setIsLoading(false);
      }
  };

  const profileCompleteness = profile ? 80 : 0; // Example calculation
  const resumeFileName = profile?.resume?.name || 'Not uploaded';
  const coverLetterFileName = profile?.coverLetter?.name || 'Not uploaded';


  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Your Profile</h1>
        <p className="text-muted-foreground">
          Your portal to internship opportunities.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <motion.div
            whileHover={{ y: -5 }}
            className="md:col-span-1"
        >
            <Card className="h-full flex flex-col justify-center items-center text-center p-6 bg-card/50 border-primary/20">
                <CardHeader>
                    <CardTitle className="text-2xl">Profile Completeness</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative h-32 w-32">
                        <svg className="absolute inset-0" viewBox="0 0 100 100">
                            <circle
                                className="stroke-current text-muted/20"
                                strokeWidth="10"
                                cx="50"
                                cy="50"
                                r="40"
                                fill="transparent"
                            ></circle>
                            <motion.circle
                                className="stroke-current text-primary"
                                strokeWidth="10"
                                cx="50"
                                cy="50"
                                r="40"
                                fill="transparent"
                                strokeDasharray="251.2"
                                strokeDashoffset={`calc(251.2 - (251.2 * ${profileCompleteness}) / 100))`}
                                strokeLinecap="round"
                                transform="rotate(-90 50 50)"
                                initial={{ strokeDashoffset: 251.2 }}
                                animate={{ strokeDashoffset: `calc(251.2 - (251.2 * ${profileCompleteness}) / 100)` }}
                                transition={{ duration: 1, ease: "circOut" }}
                            ></motion.circle>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-3xl font-bold font-headline text-primary">
                                {profileCompleteness}%
                            </span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </motion.div>

        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div whileHover={{ y: -5 }}>
                <Card className="h-full bg-card/50 border-primary/20">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-lg">Resume</CardTitle>
                        <FileText className="h-5 w-5 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm mb-4 truncate">{resumeFileName}</p>
                        <div className='flex gap-2'>
                            <Button variant="outline" size="sm" className="border-primary/30 hover:bg-primary/10 hover:text-primary" onClick={() => viewFile(profile?.resume?.content, profile?.resume?.type)}>
                                <View className="mr-2 h-4 w-4" />
                                View
                            </Button>
                            <Button variant="outline" size="sm" className="border-primary/30 hover:bg-primary/10 hover:text-primary">
                                <Edit className="mr-2 h-4 w-4" />
                                Update
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
            <motion.div whileHover={{ y: -5 }}>
                <Card className="h-full bg-card/50 border-primary/20">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-lg">Cover Letter</CardTitle>
                        <FileText className="h-5 w-5 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm mb-4 truncate">{coverLetterFileName}</p>
                         <div className='flex gap-2'>
                            <Button variant="outline" size="sm" className="border-primary/30 hover:bg-primary/10 hover:text-primary" onClick={() => viewFile(profile?.coverLetter?.content, profile?.coverLetter?.type)}>
                                <View className="mr-2 h-4 w-4" />
                                View
                            </Button>
                            <Button variant="outline" size="sm" className="border-primary/30 hover:bg-primary/10 hover:text-primary">
                                <Edit className="mr-2 h-4 w-4" />
                                Update
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
      </div>

      <Card className="bg-card/50 border-primary/20">
        <CardHeader>
          <CardTitle>Internship Matches</CardTitle>
        </CardHeader>
        <CardContent>
          {jobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {jobs.map(job => (
                    <JobCard key={job.id} job={job} />
                ))}
            </div>
          ) : (
            <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">Enter a role and click the button to find internships.</p>
                <div className="flex max-w-sm mx-auto">
                    <Input 
                        type="text"
                        placeholder="e.g. Software Engineering Internships"
                        value={internshipQuery}
                        onChange={(e) => setInternshipQuery(e.target.value)}
                        className="bg-transparent glow-input rounded-r-none focus:z-10"
                    />
                    <Button onClick={handleFindInternships} disabled={isLoading} className="rounded-l-none">
                        {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                    </Button>
                </div>
                <p className="text-sm text-muted-foreground/50 mt-4">Our AI will scan for your perfect opportunity.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
