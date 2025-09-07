
"use client";

import { useState, useEffect } from "react";
import type { Job } from "@/lib/mock-data";
import { jobMatchAndRecommend } from "@/ai/flows/automated-application";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Briefcase, Zap, Loader2, ArrowRight } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { getUserProfile } from "@/lib/user-profile";

type MatchResult = {
  score: number;
  reasoning: string;
};

export default function JobCard({ job }: { job: Job }) {
  const [matchResult, setMatchResult] = useState<MatchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isApplying, setIsApplying] = useState(false);
  const { toast } = useToast();

  const getMatch = async () => {
    setIsLoading(true);
    try {
      const userProfileData = getUserProfile();
      if (!userProfileData) {
        toast({
          title: "Profile Not Found",
          description: "Please complete the onboarding questionnaire first.",
          variant: "destructive",
        });
        return;
      }
      
      const userProfileString = Object.entries(userProfileData)
        .map(([key, value]) => `${key}: ${value}`)
        .join('\n');
        
      const result = await jobMatchAndRecommend({ userProfile: userProfileString, jobDescription: job.description });
      setMatchResult({ score: result.matchScore, reasoning: result.reasoning });
    } catch (error) {
      console.error("Failed to get match score:", error);
      toast({
        title: "Error",
        description: "Could not fetch AI match score. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleApply = () => {
    setIsApplying(true);
    // Mock application submission. In a real app, this would use a credit and call an application submission flow.
    setTimeout(() => {
        setIsApplying(false);
        toast({
            title: "Application Sent!",
            description: `Your application for ${job.title} has been submitted.`,
        });
    }, 1500);
  }

  const matchPercentage = matchResult ? Math.round(matchResult.score * 100) : 0;

  return (
    <Card className="flex flex-col transition-all hover:shadow-lg hover:shadow-primary/10 bg-card/50 border-primary/20">
      <CardHeader>
        <CardTitle>{job.title}</CardTitle>
        <CardDescription>{job.company}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="flex items-center gap-1.5"><Briefcase className="h-3 w-3" />{job.type}</Badge>
            <Badge variant="secondary" className="flex items-center gap-1.5"><MapPin className="h-3 w-3" />{job.location}</Badge>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-3">{job.description}</p>
        
        {matchResult && (
          <div className="space-y-3 pt-2">
            <Separator/>
            <div>
                <div className="mb-2 flex items-center justify-between">
                    <p className="text-sm font-medium text-primary">AI Match Score</p>
                    <p className="font-headline text-lg font-bold text-primary">{matchPercentage}%</p>
                </div>
                <Progress value={matchPercentage} className="h-2" />
            </div>
            <p className="text-xs text-muted-foreground italic">&quot;{matchResult.reasoning}&quot;</p>
          </div>
        )}

      </CardContent>
      <CardFooter className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
        {!matchResult && (
            <Button variant="outline" onClick={getMatch} disabled={isLoading} className="w-full sm:w-auto border-primary/30 hover:bg-primary/10 hover:text-primary">
                {isLoading ? <Loader2 className="animate-spin" /> : <Zap className="mr-2 h-4 w-4" />}
                Get AI Match
            </Button>
        )}
        <Button onClick={handleApply} disabled={isApplying} className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_hsl(var(--primary)/0.4)]">
            {isApplying ? <Loader2 className="animate-spin" /> : "Apply with 1 Credit"}
            {!isApplying && <ArrowRight className="ml-2 h-4 w-4"/>}
        </Button>
      </CardFooter>
    </Card>
  );
}
