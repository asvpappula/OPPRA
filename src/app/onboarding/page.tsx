
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { saveUserProfile } from '@/lib/user-profile';
import { useToast } from '@/hooks/use-toast';
import { Combobox } from '@/components/ui/combobox';
import { universities, degrees, majors } from '@/lib/education-data';

const steps = [
  { id: '01', name: 'Basics', fields: ['firstName', 'lastName', 'email', 'phone', 'preferredName'] },
  { id: '02', name: 'Education', fields: ['school', 'otherSchool', 'degree', 'major', 'gradDate', 'gpa'] },
  { id: '03', name: 'Preferences', fields: ['roleInterests', 'employmentType', 'workAuthorization'] },
  { id: '04', name: 'Skills', fields: ['skills', 'github', 'linkedin', 'portfolio'] },
  { id: '05', name: 'Experience', fields: ['experience'] },
  { id: '06', name: 'Final Details', fields: ['companySize', 'industry', 'updates'] },
  { id: '07', name: 'Submit', fields: [] },
];

const onboardingSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email().min(1, 'Email is required'),
  phone: z.string().optional(),
  preferredName: z.string().optional(),
  
  // Education
  school: z.string().min(1, 'School is required'),
  otherSchool: z.string().optional(),
  degree: z.string().min(1, 'Degree is required'),
  major: z.string().min(1, 'Major is required'),
  minor: z.string().optional(),
  gradDate: z.string().min(1, 'Graduation date is required'),
  gpa: z.string().optional(),

  // Will add more schemas for other steps later
}).refine(data => {
    if (data.school === 'other') {
        return !!data.otherSchool && data.otherSchool.length > 0;
    }
    return true;
}, {
    message: 'Please specify your school name',
    path: ['otherSchool'],
});

export type OnboardingFormValues = z.infer<typeof onboardingSchema>;

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const { toast } = useToast();

  const form = useForm<OnboardingFormValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: 'student@example.com', // Prefill with auth user email
      phone: '',
      preferredName: '',
      school: '',
      otherSchool: '',
      degree: '',
      major: '',
      minor: '',
      gradDate: '',
      gpa: '',
    },
    mode: "onChange",
  });

  const nextStep = async () => {
    const fields = steps[currentStep].fields;
    const isValid = await form.trigger(fields as any);
    
    if (isValid && currentStep < steps.length - 1) {
      setCurrentStep(step => step + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(step => step - 1);
    }
  };

  async function processForm(data: OnboardingFormValues) {
    try {
        saveUserProfile(data);
        toast({
            title: "Profile Saved!",
            description: "Your information has been successfully saved.",
        });
        router.push('/dashboard');
    } catch (error) {
        toast({
            title: "Error",
            description: "Could not save your profile. Please try again.",
            variant: "destructive",
        });
    }
  }
  
  const schoolValue = form.watch('school');
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="flex flex-col items-center justify-center min-h-dvh p-4 bg-background">
      <Card className="w-full max-w-3xl bg-card/50 backdrop-blur-lg border-primary/20">
        <CardHeader>
          <div className="flex justify-center items-center mb-4">
            {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                    <div className={`flex items-center justify-center rounded-full h-8 w-8 text-sm ${index <= currentStep ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                        {index < currentStep ? <Check className="h-5 w-5"/> : step.id}
                    </div>
                    {index < steps.length - 1 && <div className={`flex-auto border-t-2 transition-colors duration-500 ease-in-out ${index < currentStep ? 'border-primary' : 'border-muted'}`} />}
                </div>
            ))}
          </div>
          <Progress value={progress} className="h-2 mb-4" />
          <CardTitle>{steps[currentStep].name}</CardTitle>
          <CardDescription>Tell us a bit about yourself. This will help us find the best opportunities for you.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(processForm)} className="space-y-6">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.3 }}
                    >
                        {currentStep === 0 && (
                            <div className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField
                                        control={form.control}
                                        name="firstName"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>First Name</FormLabel>
                                                <FormControl><Input placeholder="John" {...field} className="bg-transparent glow-input" /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="lastName"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Last Name</FormLabel>
                                                <FormControl><Input placeholder="Doe" {...field} className="bg-transparent glow-input" /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                 <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Email</FormLabel>
                                            <FormControl><Input type="email" {...field} readOnly className="bg-muted/50" /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField
                                        control={form.control}
                                        name="phone"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Phone (Optional)</FormLabel>
                                                <FormControl><Input placeholder="(123) 456-7890" {...field} className="bg-transparent glow-input" /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="preferredName"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Preferred Name (Optional)</FormLabel>
                                                <FormControl><Input placeholder="Johnny" {...field} className="bg-transparent glow-input" /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>
                        )}
                        {currentStep === 1 && (
                             <div className="space-y-4">
                                <FormField
                                    control={form.control}
                                    name="school"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-col">
                                            <FormLabel>School</FormLabel>
                                            <Combobox 
                                                options={universities}
                                                value={field.value}
                                                onChange={field.onChange}
                                                placeholder="Select your school..."
                                                searchPlaceholder="Search schools..."
                                                emptyPlaceholder="School not found."
                                            />
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                {schoolValue === 'other' && (
                                    <FormField
                                        control={form.control}
                                        name="otherSchool"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>School Name</FormLabel>
                                                <FormControl><Input placeholder="Your School Name" {...field} className="bg-transparent glow-input" /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                )}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                                                    placeholder="Select your degree..."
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
                                                    placeholder="Select your major..."
                                                    searchPlaceholder="Search majors..."
                                                    emptyPlaceholder="Major not found."
                                                />
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField
                                        control={form.control}
                                        name="gradDate"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Graduation Date</FormLabel>
                                                <FormControl><Input placeholder="MM/YYYY" {...field} className="bg-transparent glow-input" /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="gpa"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>GPA (Optional)</FormLabel>
                                                <FormControl><Input placeholder="e.g. 3.8" {...field} className="bg-transparent glow-input" /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                 </div>
                            </div>
                        )}
                        {/* Placeholder for other steps */}
                        {currentStep > 1 && currentStep < steps.length -1 && (
                             <div className="text-center py-12">
                                <p className="text-muted-foreground">Step {currentStep + 1} is under construction.</p>
                             </div>
                        )}
                        {currentStep === steps.length - 1 && (
                            <div className="text-center py-12">
                                <h2 className="text-2xl font-bold font-headline mb-4">Ready to Submit?</h2>
                                <p className="text-muted-foreground mb-6">Review your information and submit to complete your profile.</p>
                                <Button type="submit" size="lg" className="w-full max-w-xs mx-auto group bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_hsl(var(--primary)/0.4)]">
                                    Complete Onboarding
                                    <Check className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                                </Button>
                             </div>
                        )}
                    </motion.div>
                </AnimatePresence>

                 <div className="flex justify-between items-center pt-8">
                    <div>
                        {currentStep > 0 && (
                            <Button type="button" onClick={prevStep} variant="outline" className="border-primary/30 hover:bg-primary/10 hover:text-primary">
                                <ArrowLeft className="mr-2 h-4 w-4"/> Previous
                            </Button>
                        )}
                    </div>
                    <div>
                       {currentStep < steps.length - 1 && (
                            <Button type="button" onClick={nextStep} className="group bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_hsl(var(--primary)/0.4)]">
                                Next <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Button>
                        )}
                    </div>
                </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
