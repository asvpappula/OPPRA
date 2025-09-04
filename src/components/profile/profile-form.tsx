
"use client";

import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { parseResume } from "@/ai/flows/resume-parsing-for-profile-creation";
import { Loader2, Upload, Save } from "lucide-react";

const profileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email(),
  phone: z.string().optional(),
  experience: z.string().optional(),
  education: z.string().optional(),
  skills: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ProfileForm() {
  const [isParsing, setIsParsing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    // Mock data for initial state
    defaultValues: {
      name: "Jane Doe",
      email: "jane.doe@example.com",
      phone: "123-456-7890",
      experience: "5 years as a Senior Software Engineer at TechCorp, building scalable web applications with React and Node.js.\n3 years as a Frontend Developer at WebStart, focusing on UI/UX and performance.",
      education: "B.S. in Computer Science from University of Technology.",
      skills: "React, TypeScript, Node.js, Python, SQL, AWS, Docker, Kubernetes",
    },
    mode: "onChange",
  });

  const handleResumeUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsParsing(true);
    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const dataUri = e.target?.result as string;
        const result = await parseResume({ resumeDataUri: dataUri });
        
        form.reset({
            name: result.name,
            email: result.email,
            phone: result.phone,
            experience: result.experience.join("\n"),
            education: result.education.join("\n"),
            skills: result.skills.join("\n"),
        });

        toast({
          title: "Resume Parsed",
          description: "Your profile has been updated with your resume details.",
        });
      };
      reader.onerror = () => {
        throw new Error("Could not read file.");
      }
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Failed to parse resume:", error);
      toast({
        title: "Parsing Failed",
        description: "We couldn't parse your resume. Please try another file or fill the form manually.",
        variant: "destructive",
      });
    } finally {
      setIsParsing(false);
      event.target.value = ''; // Reset file input
    }
  };

  function onSubmit(data: ProfileFormValues) {
    setIsSaving(true);
    console.log("Saving profile data:", data);
    // Mock saving data
    setTimeout(() => {
        setIsSaving(false);
        toast({
            title: "Profile Saved",
            description: "Your information has been successfully updated.",
        });
    }, 1500);
  }

  return (
    <Card>
        <CardHeader>
            <CardTitle>Your Professional Profile</CardTitle>
            <CardDescription>This information will be used by the AI to match you with jobs.</CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <div>
                        <label htmlFor="resume-upload" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 cursor-pointer w-full sm:w-auto">
                            {isParsing ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Upload className="mr-2 h-4 w-4" />}
                            {isParsing ? "Parsing Resume..." : "Upload Resume to Autofill"}
                        </label>
                        <input id="resume-upload" type="file" className="hidden" onChange={handleResumeUpload} accept=".pdf,.doc,.docx,.txt" disabled={isParsing} />
                         <p className="text-xs text-muted-foreground mt-2">Upload a .pdf, .doc, .docx, or .txt file.</p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <FormField control={form.control} name="name" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Full Name</FormLabel>
                                <FormControl><Input placeholder="Your full name" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="email" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl><Input type="email" placeholder="your@email.com" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </div>

                    <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl><Input placeholder="(123) 456-7890" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />

                    <FormField control={form.control} name="skills" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Skills</FormLabel>
                            <FormControl><Textarea placeholder="List your skills, separated by commas or new lines" {...field} rows={4} /></FormControl>
                            <FormDescription>This is crucial for accurate job matching.</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )} />

                    <FormField control={form.control} name="experience" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Work Experience</FormLabel>
                            <FormControl><Textarea placeholder="Describe your work experience" {...field} rows={8} /></FormControl>
                             <FormDescription>List each position on a new line for best results.</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )} />

                    <FormField control={form.control} name="education" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Education</FormLabel>
                            <FormControl><Textarea placeholder="Your educational background" {...field} rows={3} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    
                    <Button type="submit" disabled={isSaving}>
                        {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                        {isSaving ? "Saving..." : "Save Changes"}
                    </Button>
                </form>
            </Form>
        </CardContent>
    </Card>
  );
}
