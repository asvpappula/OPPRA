
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Combobox } from '@/components/ui/combobox';
import { universities, degrees, majors } from '@/lib/education-data';
import { ArrowLeft, ArrowRight, CheckCircle, User, BookOpen, Briefcase, Star, FolderGit2, Anchor } from 'lucide-react';
import { saveUserProfile } from '@/lib/user-profile';
import { useToast } from '@/hooks/use-toast';

const steps = [
  { id: 'Personal Info', icon: User },
  { id: 'Education', icon: BookOpen },
  { id: 'Experience', icon: Briefcase },
  { id: 'Skills', icon: Star },
  { id: 'Projects', icon: FolderGit2 },
  { id: 'Preferences', icon: Anchor },
  { id: 'Final Details', icon: CheckCircle },
];

const personalInfoSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  phone: z.string().min(1, 'Phone number is required'),
  location: z.string().min(1, 'Location is required'),
  dob: z.string().min(1, 'Date of birth is required'),
  relocation: z.boolean().default(false),
});

const educationSchema = z.object({
  university: z.string().min(1, 'University is required'),
  universityCustom: z.string().optional(),
  degree: z.string().min(1, 'Degree is required'),
  major: z.string().min(1, 'Major is required'),
  gpa: z.string().min(1, 'GPA is required'),
  gradDate: z.string().min(1, 'Graduation date is required'),
  coursework: z.string().optional(),
}).refine(data => {
    if (data.university === 'other' && !data.universityCustom) {
        return false;
    }
    return true;
}, {
    message: "Please specify your university",
    path: ["universityCustom"],
});

const experienceSchema = z.object({
  internships: z.string().optional(),
  research: z.string().optional(),
  volunteer: z.string().optional(),
});

const skillsSchema = z.object({
  programming: z.string().min(1, 'At least one programming language is required'),
  tools: z.string().optional(),
  languages: z.string().optional(),
});

const projectsSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  link: z.string().url().optional().or(z.literal('')),
});

const preferencesSchema = z.object({
    role: z.string().min(1, 'Role preference is required'),
    industry: z.string().min(1, 'Industry is required'),
    workModel: z.enum(['remote', 'onsite', 'hybrid']),
    startDate: z.string().min(1, 'Start date is required'),
});

const finalDetailsSchema = z.object({
    resume: z.any().optional(),
    coverLetter: z.any().optional(),
    linkedin: z.string().url().optional().or(z.literal('')),
    github: z.string().url().optional().or(z.literal('')),
    authorization: z.enum(['yes', 'no', 'sponsorship']),
    availability: z.string().min(1, 'Availability is required'),
});

const stepSchemas = [
  personalInfoSchema,
  educationSchema,
  experienceSchema,
  skillsSchema,
  projectsSchema,
  preferencesSchema,
  finalDetailsSchema
];

const formSchema = z.object({})
  .merge(personalInfoSchema)
  .merge(educationSchema)
  .merge(experienceSchema)
  .merge(skillsSchema)
  .merge(projectsSchema)
  .merge(preferencesSchema)
  .merge(finalDetailsSchema);

export type OnboardingFormValues = z.infer<typeof formSchema>;

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();
  const { toast } = useToast();
  
  const form = useForm<OnboardingFormValues>({
    resolver: zodResolver(stepSchemas[currentStep]),
    defaultValues: {
        fullName: "",
        phone: "",
        location: "",
        dob: "",
        relocation: false,
        university: "",
        universityCustom: "",
        degree: "",
        major: "",
        gpa: "",
        gradDate: "",
        coursework: "",
        internships: "",
        research: "",
        volunteer: "",
        programming: "",
        tools: "",
        languages: "",
        title: "",
        description: "",
        link: "",
        role: "",
        industry: "",
        workModel: 'hybrid',
        startDate: "",
        linkedin: "",
        github: "",
        authorization: 'no',
        availability: "",
        resume: undefined,
        coverLetter: undefined,
    },
    mode: "onChange",
  });

  const processForm = (data: OnboardingFormValues) => {
    try {
      saveUserProfile(data);
      toast({
        title: "Profile Saved!",
        description: "Your professional profile has been created successfully.",
      });
      router.push('/dashboard');
    } catch (error) {
      toast({
        title: "Error",
        description: "Could not save your profile. Please try again.",
        variant: "destructive",
      });
      console.error("Failed to save profile:", error);
    }
  };

  const nextStep = async () => {
    const currentSchema = stepSchemas[currentStep];
    const fieldNames = Object.keys(currentSchema.shape);
    const isValid = await form.trigger(fieldNames as (keyof OnboardingFormValues)[]);
    
    if (isValid) {
      if (currentStep < steps.length - 1) {
        setCurrentStep(step => step + 1);
      } else {
        // Since we validate step-by-step, the final submit should re-validate the whole form
        const finalValidation = await form.trigger();
        if(finalValidation) {
            form.handleSubmit(processForm)();
        } else {
            // Find the first step with an error and navigate to it
            for (let i = 0; i < stepSchemas.length; i++) {
                const stepSchema = stepSchemas[i];
                const stepFields = Object.keys(stepSchema.shape);
                const result = stepSchema.safeParse(form.getValues());
                if (!result.success) {
                    setCurrentStep(i);
                    // Trigger validation for that step to show errors
                    await form.trigger(stepFields as (keyof OnboardingFormValues)[]);
                    toast({
                        title: "Incomplete Information",
                        description: `Please review the ${steps[i].id} section for errors.`,
                        variant: "destructive",
                    });
                    break;
                }
            }
        }
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(step => step - 1);
    }
  };

  const progress = ((currentStep + 1) / steps.length) * 100;
  
  return (
    <div className="flex flex-col items-center justify-center min-h-dvh p-4 bg-background">
      <Card className="w-full max-w-3xl bg-card/50 backdrop-blur-lg border-primary/20">
        <CardHeader>
          <div className="flex justify-center items-center mb-4">
             {steps.map((step, index) => {
                const Icon = step.icon;
                const isCompleted = index < currentStep;
                const isCurrent = index === currentStep;
                return (
                    <div key={step.id} className="flex items-center">
                        <div className={`flex flex-col items-center transition-colors duration-300 ${isCurrent || isCompleted ? 'text-primary' : 'text-muted-foreground'}`}>
                           <div className={`h-8 w-8 rounded-full flex items-center justify-center border-2 transition-colors duration-300 ${isCurrent || isCompleted ? 'border-primary' : 'border-muted'}`}>
                               <Icon className="h-4 w-4" />
                           </div>
                           <p className="text-xs mt-1 text-center">{step.id}</p>
                        </div>
                        {index < steps.length - 1 && <div className={`flex-auto border-t-2 mx-2 transition-colors duration-300 ${isCompleted ? 'border-primary' : 'border-muted'}`} />}
                    </div>
                )
             })}
          </div>
          <Progress value={progress} className="h-1 [&>div]:bg-gradient-to-r [&>div]:from-primary/50 [&>div]:to-primary" />
        </CardHeader>
        <CardContent>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <Form {...form}>
                <form onSubmit={form.handleSubmit(processForm)} className="space-y-8">
                  
                  {/* Personal Info */}
                  {currentStep === 0 && (
                    <div className="space-y-6">
                      <FormField control={form.control} name="fullName" render={({ field }) => (
                        <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={form.control} name="location" render={({ field }) => (
                          <FormItem><FormLabel>Current Location</FormLabel><FormControl><Input {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={form.control} name="dob" render={({ field }) => (
                          <FormItem><FormLabel>Date of Birth</FormLabel><FormControl><Input type="date" {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={form.control} name="relocation" render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 border-primary/20"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl><div className="space-y-1 leading-none"><FormLabel>Open to relocation</FormLabel></div></FormItem>
                      )} />
                    </div>
                  )}

                  {/* Education */}
                  {currentStep === 1 && (
                    <div className="space-y-6">
                      <FormField
                        control={form.control}
                        name="university"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel>University/College</FormLabel>
                            <Combobox
                              options={universities}
                              value={field.value}
                              onChange={field.onChange}
                              placeholder="Select your university"
                              searchPlaceholder="Search universities..."
                              emptyPlaceholder="University not found."
                            />
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      {form.watch("university") === "other" && (
                        <FormField
                          control={form.control}
                          name="universityCustom"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Please specify your university</FormLabel>
                              <FormControl>
                                <Input {...field} className="bg-transparent glow-input" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      )}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                            control={form.control}
                            name="degree"
                            render={({ field }) => (
                                <FormItem className="flex flex-col">
                                <FormLabel>Degree</FormLabel>
                                <Combobox
                                    options={degrees}
                                    value={field.value}
                                    onChange={field.onChange}
                                    placeholder="Select your degree"
                                    searchPlaceholder="Search degrees..."
                                    emptyPlaceholder="Degree not found."
                                />
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="major"
                            render={({ field }) => (
                                <FormItem className="flex flex-col">
                                <FormLabel>Major</FormLabel>
                                <Combobox
                                    options={majors}
                                    value={field.value}
                                    onChange={field.onChange}
                                    placeholder="Select your major"
                                    searchPlaceholder="Search majors..."
                                    emptyPlaceholder="Major not found."
                                />
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                      </div>
                      <FormField control={form.control} name="gpa" render={({ field }) => (
                        <FormItem><FormLabel>GPA</FormLabel><FormControl><Input {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                      )} />
                       <FormField control={form.control} name="gradDate" render={({ field }) => (
                        <FormItem><FormLabel>Expected Graduation Date</FormLabel><FormControl><Input type="month" {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                      )} />
                       <FormField control={form.control} name="coursework" render={({ field }) => (
                        <FormItem><FormLabel>Relevant Coursework</FormLabel><FormControl><Textarea {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                      )} />
                    </div>
                  )}

                  {/* Experience */}
                  {currentStep === 2 && (
                    <div className="space-y-6">
                      <FormField control={form.control} name="internships" render={({ field }) => (
                        <FormItem><FormLabel>Internships</FormLabel><FormControl><Textarea placeholder="Company, Role, Duration" {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                      )} />
                       <FormField control={form.control} name="research" render={({ field }) => (
                        <FormItem><FormLabel>Research Experience</FormLabel><FormControl><Textarea placeholder="Lab, Project, Duration" {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                      )} />
                       <FormField control={form.control} name="volunteer" render={({ field }) => (
                        <FormItem><FormLabel>Volunteer Work</FormLabel><FormControl><Textarea placeholder="Organization, Role, Duration" {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                      )} />
                    </div>
                  )}

                  {/* Skills */}
                  {currentStep === 3 && (
                    <div className="space-y-6">
                        <FormField control={form.control} name="programming" render={({ field }) => (
                            <FormItem><FormLabel>Programming Languages</FormLabel><FormControl><Textarea placeholder="e.g. Python, JavaScript, Java" {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="tools" render={({ field }) => (
                            <FormItem><FormLabel>Tools & Technologies</FormLabel><FormControl><Textarea placeholder="e.g. Git, Docker, Figma" {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="languages" render={({ field }) => (
                            <FormItem><FormLabel>Spoken Languages</FormLabel><FormControl><Textarea placeholder="e.g. English, Spanish" {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></Form.Item>
                        )} />
                    </div>
                  )}
                  
                  {/* Projects */}
                  {currentStep === 4 && (
                    <div className="space-y-6">
                        <FormField control={form.control} name="title" render={({ field }) => (
                           <FormItem><FormLabel>Project Title</FormLabel><FormControl><Input {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="description" render={({ field }) => (
                           <FormItem><FormLabel>Project Description</FormLabel><FormControl><Textarea {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="link" render={({ field }) => (
                           <FormItem><FormLabel>Project Link</FormLabel><FormControl><Input {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                        )} />
                    </div>
                  )}

                  {/* Preferences */}
                  {currentStep === 5 && (
                    <div className="space-y-6">
                      <FormField control={form.control} name="role" render={({ field }) => (
                        <FormItem><FormLabel>Preferred Role</FormLabel><FormControl><Input {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={form.control} name="industry" render={({ field }) => (
                        <FormItem><FormLabel>Preferred Industry</FormLabel><FormControl><Input {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField
                          control={form.control}
                          name="workModel"
                          render={({ field }) => (
                            <FormItem className="space-y-3">
                              <FormLabel>Preferred Work Model</FormLabel>
                              <FormControl>
                                <RadioGroup defaultValue={field.value} onValueChange={field.onChange} className="flex flex-col space-y-1">
                                  <FormItem className="flex items-center space-x-3 space-y-0">
                                    <FormControl>
                                      <RadioGroupItem value="remote" />
                                    </FormControl>
                                    <FormLabel className="font-normal">Remote</FormLabel>
                                  </FormItem>
                                  <FormItem className="flex items-center space-x-3 space-y-0">
                                    <FormControl>
                                      <RadioGroupItem value="onsite" />
                                    </FormControl>
                                    <FormLabel className="font-normal">On-site</FormLabel>
                                  </FormItem>
                                  <FormItem className="flex items-center space-x-3 space-y-0">
                                    <FormControl>
                                      <RadioGroupItem value="hybrid" />
                                    </FormControl>
                                    <FormLabel className="font-normal">Hybrid</FormLabel>
                                  </FormItem>
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      <FormField control={form.control} name="startDate" render={({ field }) => (
                        <FormItem><FormLabel>Ideal Start Date</FormLabel><FormControl><Input type="month" {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                      )} />
                    </div>
                  )}

                  {/* Final Details */}
                  {currentStep === 6 && (
                    <div className="space-y-6">
                        <FormField control={form.control} name="resume" render={({ field }) => (
                           <FormItem><FormLabel>Resume</FormLabel><FormControl><Input type="file" {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="coverLetter" render={({ field }) => (
                           <FormItem><FormLabel>Cover Letter</FormLabel><FormControl><Input type="file" {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="linkedin" render={({ field }) => (
                           <FormItem><FormLabel>LinkedIn Profile</FormLabel><FormControl><Input {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="github" render={({ field }) => (
                           <FormItem><FormLabel>GitHub Profile</FormLabel><FormControl><Input {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField
                          control={form.control}
                          name="authorization"
                          render={({ field }) => (
                            <FormItem className="space-y-3">
                              <FormLabel>US Work Authorization</FormLabel>
                              <FormControl>
                                <RadioGroup defaultValue={field.value} onValueChange={field.onChange} className="flex flex-col space-y-1">
                                  <FormItem className="flex items-center space-x-3 space-y-0">
                                    <FormControl>
                                      <RadioGroupItem value="yes" />
                                    </FormControl>
                                    <FormLabel className="font-normal">Yes</FormLabel>
                                  </FormItem>
                                  <FormItem className="flex items-center space-x-3 space-y-0">
                                    <FormControl>
                                      <RadioGroupItem value="no" />
                                    </FormControl>
                                    <FormLabel className="font-normal">No</FormLabel>
                                  </FormItem>
                                  <FormItem className="flex items-center space-x-3 space-y-0">
                                    <FormControl>
                                      <RadioGroupItem value="sponsorship" />
                                    </FormControl>
                                    <FormLabel className="font-normal">Need Sponsorship</FormLabel>
                                  </FormItem>
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField control={form.control} name="availability" render={({ field }) => (
                           <FormItem><FormLabel>Availability</FormLabel><FormControl><Input {...field} className="bg-transparent glow-input" /></FormControl><FormMessage /></FormItem>
                        )} />
                    </div>
                  )}

                  <div className="flex justify-between pt-8">
                    <Button variant="outline" type="button" onClick={prevStep} disabled={currentStep === 0} className="hover:bg-primary/10 hover:text-primary border-primary/30">
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Previous
                    </Button>
                    <Button type="button" onClick={nextStep} className="group bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_hsl(var(--primary)/0.4)]">
                      {currentStep === steps.length - 1 ? 'Submit' : 'Next'}
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </div>
                </form>
              </Form>
            </motion.div>
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  );
}

    