
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { z } from 'zod';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Upload, Save, Github, Linkedin, Link as LinkIcon, Trash2, Plus, Edit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { saveUserProfile } from '@/lib/user-profile';
import { useToast } from '@/hooks/use-toast';
import { Combobox } from '@/components/ui/combobox';
import { universities, degrees, majors, classStandings } from '@/lib/education-data';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { MultiSelect } from '@/components/ui/multi-select';

const steps = [
  { id: '01', name: 'Basics', fields: ['legalFirstName', 'legalLastName', 'email', 'phone', 'preferredName', 'dateOfBirth', 'genderIdentity', 'pronouns', 'address'] },
  { id: '02', name: 'Education', fields: ['school', 'otherSchool', 'degree', 'major', 'minor', 'classStanding', 'gradDate', 'gpa'] },
  { id: '03', name: 'Work Eligibility', fields: ['isUSAuthorized', 'requireSponsorship', 'workAuthType', 'willingToRelocate', 'preferredLocations', 'roleInterests'] },
  { id: '04', name: 'Skills & Portfolio', fields: ['skills', 'github', 'linkedin', 'portfolio', 'resume', 'coverLetter'] },
  { id: '05', name: 'Experience', fields: ['experience'] },
  { id: '06', name: 'Final Details', fields: ['companySize', 'updates'] },
  { id: '07', name: 'Submit', fields: ['terms'] },
];

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = ["application/pdf"];

const onboardingSchema = z.object({
  legalFirstName: z.string().min(1, 'First name is required'),
  legalLastName: z.string().min(1, 'Last name is required'),
  email: z.string().email().min(1, 'Email is required'),
  phone: z.string().optional(),
  preferredName: z.string().optional(),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  genderIdentity: z.string().min(1, 'Gender identity is required'),
  pronouns: z.string().min(1, 'Pronouns are required'),
  address: z.object({
    street: z.string().min(1, "Street is required"),
    city: z.string().min(1, "City is required"),
    state: z.string().min(1, "State is required"),
    zip: z.string().min(1, "Zip code is required"),
    country: z.string().min(1, "Country is required"),
  }),
  
  school: z.string().min(1, 'School is required'),
  otherSchool: z.string().optional(),
  degree: z.string().min(1, 'Degree is required'),
  major: z.string().min(1, 'Major is required'),
  minor: z.string().optional(),
  classStanding: z.string().min(1, 'Class standing is required'),
  gradDate: z.string().min(1, 'Graduation date is required'),
  gpa: z.string().optional(),

  isUSAuthorized: z.string().min(1, 'This field is required'),
  requireSponsorship: z.string().min(1, 'This field is required'),
  workAuthType: z.string().min(1, 'Work authorization is required'),
  willingToRelocate: z.string().min(1, 'This field is required'),
  preferredLocations: z.array(z.string()).optional(),
  roleInterests: z.array(z.string()).nonempty("Select at least one role."),
  
  skills: z.array(z.string()).nonempty("Select at least one skill."),
  github: z.string().url().optional().or(z.literal('')),
  linkedin: z.string().url().optional().or(z.literal('')),
  portfolio: z.string().url().optional().or(z.literal('')),
  resume: z.any()
    .optional()
    .refine((file) => !file || file?.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
    .refine(
      (file) => !file || ACCEPTED_FILE_TYPES.includes(file?.type),
      "Only .pdf files are accepted."
    ),
   coverLetter: z.any()
    .optional()
    .refine((file) => !file || file?.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
    .refine(
      (file) => !file || ACCEPTED_FILE_TYPES.includes(file?.type),
      "Only .pdf files are accepted."
    ),

  experience: z.array(z.object({
      title: z.string().min(1, "Title is required"),
      company: z.string().min(1, "Company is required"),
      location: z.string().min(1, "Location is required"),
      startDate: z.string().min(1, "Start date is required"),
      endDate: z.string().optional(),
      description: z.string().optional(),
  })).optional().refine(items => {
    if(!items) return true;
    return items.every(item => {
        if(item.startDate && item.endDate && item.endDate !== 'Present') {
            try {
                // Ensure dates are valid before comparing
                const start = new Date(item.startDate);
                const end = new Date(item.endDate);
                if (!isNaN(start.getTime()) && !isNaN(end.getTime())) {
                    return start <= end;
                }
            } catch (e) {
                return true; // Let other validators handle format errors
            }
        }
        return true;
    })
  }, {
    message: "End date cannot be before start date.",
    path: ['experience'],
  }),

  companySize: z.enum(['startup', 'mid-size', 'big-tech', 'open']),
  updates: z.object({
      email: z.boolean(),
      sms: z.boolean(),
  }),
  terms: z.boolean().refine(val => val === true, {
      message: "You must agree to the terms and conditions."
  }),
  lastUpdatedAt: z.string().optional(),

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

const locationOptions = [
    { value: 'nyc', label: 'NYC' },
    { value: 'sf-bay-area', label: 'SF Bay Area' },
    { value: 'seattle', label: 'Seattle' },
    { value: 'austin', label: 'Austin' },
    { value: 'boston', label: 'Boston' },
    { value: 'chicago', label: 'Chicago' },
    { value: 'la', label: 'Los Angeles' },
    { value: 'remote', label: 'Remote' },
    { value: 'other', label: 'Other' },
];

const roleOptions = [
    { value: 'swe', label: 'Software Engineering Intern' },
    { value: 'ai-ml', label: 'AI/ML Intern' },
    { value: 'data', label: 'Data Analyst Intern' },
    { value: 'design', label: 'Design/UX Intern' },
    { value: 'pm', label: 'Product Manager Intern' },
    { value: 'quant', label: 'Quantitative Trading Intern' },
];


export default function OnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const { toast } = useToast();

  const form = useForm<OnboardingFormValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      legalFirstName: '',
      legalLastName: '',
      email: '',
      phone: '',
      preferredName: '',
      dateOfBirth: '',
      genderIdentity: '',
      pronouns: '',
      address: {
          street: '',
          city: '',
          state: '',
          zip: '',
          country: 'United States',
      },
      school: '',
      otherSchool: '',
      degree: '',
      major: '',
      minor: '',
      classStanding: '',
      gradDate: '',
      gpa: '',
      isUSAuthorized: '',
      requireSponsorship: '',
      workAuthType: '',
      willingToRelocate: '',
      preferredLocations: [],
      roleInterests: [],
      skills: [],
      github: '',
      linkedin: '',
      portfolio: '',
      experience: [],
      companySize: 'open',
      updates: { email: true, sms: false },
      terms: false,
    },
    mode: "onChange",
  });

  const { fields: experienceFields, append: appendExperience, remove: removeExperience } = useFieldArray({
    control: form.control,
    name: "experience",
  });

  const nextStep = async () => {
    const fields = steps[currentStep].fields;
    const isValid = await form.trigger(fields as any, { shouldFocus: true });
    
    if (isValid) {
        if (currentStep < steps.length - 1) {
            setCurrentStep(step => step + 1);
        }
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(step => step - 1);
    }
  };

  async function processForm(data: OnboardingFormValues) {
    try {
        await saveUserProfile(data);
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
  
  const renderSummary = () => {
    const data = form.getValues();
    return (
        <div className="space-y-6">
            {steps.slice(0, -1).map((step, index) => (
                <div key={step.id}>
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold font-headline text-primary">{step.name}</h3>
                        <Button variant="ghost" size="sm" onClick={() => setCurrentStep(index)}>
                            <Edit className="mr-2 h-4 w-4" /> Edit
                        </Button>
                    </div>
                    <div className="space-y-2 text-sm text-muted-foreground bg-muted/20 p-4 rounded-lg">
                        {Object.entries(data).map(([key, value]) => {
                             if (steps[index].fields.includes(key as any)) {
                                let displayValue: any = value;
                                if (key === 'resume' || key === 'coverLetter') {
                                    displayValue = value?.name || 'Not uploaded';
                                } else if (typeof value === 'object' && value !== null) {
                                    if(key === 'address') displayValue = `${value.street}, ${value.city}, ${value.state} ${value.zip}`;
                                    else if (key === 'updates') displayValue = `Email: ${value.email ? 'Yes' : 'No'}, SMS: ${value.sms ? 'Yes' : 'No'}`;
                                    else if (Array.isArray(value)) {
                                        if (key === 'experience') {
                                            return value.map((exp, i) => (
                                                <div key={i} className="py-2">
                                                    <p className="font-semibold text-foreground/90">{exp.title} at {exp.company}</p>
                                                    <p>{exp.location} | {exp.startDate} - {exp.endDate || 'Present'}</p>
                                                    <p className="text-xs pt-1">{exp.description}</p>
                                                </div>
                                            ));
                                        }
                                        if (key === 'preferredLocations') {
                                            displayValue = value.map(v => locationOptions.find(o => o.value === v)?.label || v).join(', ');
                                        } else if (key === 'roleInterests') {
                                             displayValue = value.map(v => roleOptions.find(o => o.value === v)?.label || v).join(', ');
                                        }
                                        else {
                                            displayValue = value.join(', ');
                                        }
                                    }
                                } else if (typeof value === 'boolean') {
                                    displayValue = value ? 'Yes' : 'No';
                                }
                                if (displayValue && key !== 'experience') {
                                     return <div key={key} className="flex justify-between"><strong className="capitalize text-foreground/80">{key.replace(/([A-Z])/g, ' $1')}:</strong> <span>{String(displayValue)}</span></div>;
                                }
                             }
                             return null;
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
  };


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
                                        name="legalFirstName"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Legal First Name</FormLabel>
                                                <FormControl><Input placeholder="John" {...field} className="bg-transparent glow-input" /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="legalLastName"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Legal Last Name</FormLabel>
                                                <FormControl><Input placeholder="Doe" {...field} className="bg-transparent glow-input" /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                                    <FormField
                                        control={form.control}
                                        name="dateOfBirth"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Date of Birth</FormLabel>
                                                <FormControl><Input type="date" {...field} className="bg-transparent glow-input" /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField
                                        control={form.control}
                                        name="genderIdentity"
                                        render={({ field }) => (
                                            <FormItem className="flex flex-col">
                                                <FormLabel>Gender Identity</FormLabel>
                                                <Combobox 
                                                    options={[
                                                        { label: 'Male', value: 'male' },
                                                        { label: 'Female', value: 'female' },
                                                        { label: 'Non-binary', value: 'non-binary' },
                                                        { label: 'Prefer not to say', value: 'prefer-not-to-say' },
                                                        { label: 'Other', value: 'other' }
                                                    ]}
                                                    value={field.value}
                                                    onChange={field.onChange}
                                                    placeholder="Select your gender..."
                                                />
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="pronouns"
                                        render={({ field }) => (
                                            <FormItem className="flex flex-col">
                                                <FormLabel>Pronouns</FormLabel>
                                                <Combobox 
                                                     options={[
                                                        { label: 'He/Him', value: 'he-him' },
                                                        { label: 'She/Her', value: 'she-her' },
                                                        { label: 'They/Them', value: 'they-them' },
                                                        { label: 'Custom', value: 'custom' },
                                                    ]}
                                                    value={field.value}
                                                    onChange={field.onChange}
                                                    placeholder="Select your pronouns..."
                                                />
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField
                                        control={form.control}
                                        name="phone"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Phone Number</FormLabel>
                                                <FormControl><Input placeholder="(123) 456-7890" {...field} className="bg-transparent glow-input" /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                     <FormField
                                        control={form.control}
                                        name="email"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Personal Email</FormLabel>
                                                <FormControl><Input type="email" placeholder="your.email@example.com" {...field} className="bg-transparent glow-input" /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                <FormField
                                    control={form.control}
                                    name="address.street"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Street Address</FormLabel>
                                            <FormControl><Input placeholder="123 Main St" {...field} className="bg-transparent glow-input" /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                     <FormField
                                        control={form.control}
                                        name="address.city"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>City</FormLabel>
                                                <FormControl><Input placeholder="Anytown" {...field} className="bg-transparent glow-input" /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                     <FormField
                                        control={form.control}
                                        name="address.state"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>State</FormLabel>
                                                <FormControl><Input placeholder="CA" {...field} className="bg-transparent glow-input" /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                     <FormField
                                        control={form.control}
                                        name="address.zip"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Zip Code</FormLabel>
                                                <FormControl><Input placeholder="12345" {...field} className="bg-transparent glow-input" /></FormControl>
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
                                                <FormLabel>Degree Program</FormLabel>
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
                                                <FormLabel>Major(s)</FormLabel>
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
                                        name="minor"
                                        render={({ field }) => (
                                            <FormItem className="flex flex-col">
                                                <FormLabel>Minor(s) (Optional)</FormLabel>
                                                <Combobox 
                                                    options={majors}
                                                    value={field.value}
                                                    onChange={field.onChange}
                                                    placeholder="Select your minor..."
                                                    searchPlaceholder="Search minors..."
                                                    emptyPlaceholder="Minor not found."
                                                />
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="classStanding"
                                        render={({ field }) => (
                                            <FormItem className="flex flex-col">
                                                <FormLabel>Class Standing</FormLabel>
                                                <Combobox 
                                                    options={classStandings}
                                                    value={field.value}
                                                    onChange={field.onChange}
                                                    placeholder="Select your class standing..."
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
                                                <FormLabel>Expected Graduation Month/Year</FormLabel>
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
                                                <FormControl><Input placeholder="e.g. 3.8 / 4.00" {...field} className="bg-transparent glow-input" /></FormControl>
                                                <FormDescription>You can choose not to answer.</FormDescription>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                 </div>
                            </div>
                        )}
                        {currentStep === 2 && (
                            <div className="space-y-4">
                                <FormField
                                    control={form.control}
                                    name="isUSAuthorized"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-col">
                                            <FormLabel>Are you legally authorized to work in the U.S.?</FormLabel>
                                            <Combobox 
                                                options={[
                                                    {label: "Yes", value: "yes"},
                                                    {label: "No", value: "no"},
                                                ]}
                                                value={field.value}
                                                onChange={field.onChange}
                                                placeholder="Select an option..."
                                            />
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="requireSponsorship"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-col">
                                            <FormLabel>Do you now, or will you in the future, require visa sponsorship?</FormLabel>
                                            <Combobox 
                                                options={[
                                                    {label: "Yes", value: "yes"},
                                                    {label: "No", value: "no"},
                                                ]}
                                                value={field.value}
                                                onChange={field.onChange}
                                                placeholder="Select an option..."
                                            />
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="workAuthType"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-col">
                                            <FormLabel>Work Authorization Type</FormLabel>
                                            <Combobox 
                                                options={[
                                                    {label: "Citizen/PR", value: "citizen-pr"},
                                                    {label: "F-1 CPT", value: "f1-cpt"},
                                                    {label: "F-1 OPT", value: "f1-opt"},
                                                    {label: "J-1", value: "j1"},
                                                    {label: "H-1B", value: "h1b"},
                                                    {label: "Other", value: "other"},
                                                ]}
                                                value={field.value}
                                                onChange={field.onChange}
                                                placeholder="Select your status..."
                                            />
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="willingToRelocate"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-col">
                                            <FormLabel>Willing to relocate?</FormLabel>
                                            <Combobox 
                                                options={[
                                                    {label: "Yes", value: "yes"},
                                                    {label: "No", value: "no"},
                                                ]}
                                                value={field.value}
                                                onChange={field.onChange}
                                                placeholder="Select an option..."
                                            />
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                 <FormField
                                    control={form.control}
                                    name="preferredLocations"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Preferred Work Locations</FormLabel>
                                            <FormDescription>Select all that apply.</FormDescription>
                                            <MultiSelect
                                                options={locationOptions}
                                                selected={field.value || []}
                                                onChange={field.onChange}
                                                className="bg-transparent glow-input"
                                            />
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="roleInterests"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Role Interests</FormLabel>
                                            <FormDescription>Select all that apply.</FormDescription>
                                            <MultiSelect
                                                options={roleOptions}
                                                selected={field.value || []}
                                                onChange={field.onChange}
                                                className="bg-transparent glow-input"
                                                placeholder="Select your desired roles..."
                                            />
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        )}
                        {currentStep === 3 && (
                            <div className="space-y-4">
                                <FormField
                                    control={form.control}
                                    name="skills"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Skills</FormLabel>
                                             <FormDescription>Separate skills with a comma.</FormDescription>
                                            <FormControl>
                                                <Input placeholder="Python, Java, C++, React, SQL, AWS, Figma" className="bg-transparent glow-input" onChange={(e) => field.onChange(e.target.value.split(',').map(s => s.trim()))} value={Array.isArray(field.value) ? field.value.join(', ') : ''} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField control={form.control} name="github" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>GitHub URL</FormLabel>
                                        <div className="relative">
                                            <Github className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                                            <FormControl><Input placeholder="https://github.com/your-username" {...field} className="bg-transparent glow-input pl-10" /></FormControl>
                                        </div>
                                        <FormMessage />
                                    </FormItem>
                                )}/>
                                <FormField control={form.control} name="linkedin" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>LinkedIn URL</FormLabel>
                                         <div className="relative">
                                            <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                                            <FormControl><Input placeholder="https://linkedin.com/in/your-profile" {...field} className="bg-transparent glow-input pl-10" /></FormControl>
                                        </div>
                                        <FormMessage />
                                    </FormItem>
                                )}/>
                                <FormField control={form.control} name="portfolio" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Portfolio URL (Optional)</FormLabel>
                                         <div className="relative">
                                            <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                                            <FormControl><Input placeholder="https://your.portfolio.site" {...field} className="bg-transparent glow-input pl-10" /></FormControl>
                                        </div>
                                        <FormMessage />
                                    </FormItem>
                                )}/>
                                <div className="space-y-2">
                                    <FormField
                                        control={form.control}
                                        name="resume"
                                        render={({ field: { onChange, ...fieldProps } }) => (
                                            <FormItem className="w-full">
                                                <FormLabel>Upload Resume</FormLabel>
                                                <FormControl>
                                                  <div className="flex items-center justify-center w-full">
                                                      <label htmlFor="resume-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-card/50 border-primary/20 hover:bg-muted/30">
                                                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                              <Upload className="w-8 h-8 mb-4 text-primary" />
                                                              <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                                              <p className="text-xs text-muted-foreground">PDF (MAX. 5MB)</p>
                                                          </div>
                                                          <Input id="resume-upload" type="file" className="hidden" accept=".pdf" onChange={(e) => onChange(e.target.files?.[0])} {...fieldProps} />
                                                      </label>
                                                  </div>
                                                </FormControl>
                                                <FormMessage />
                                                {form.watch('resume.name') && <p className="text-sm text-muted-foreground pt-2">File: {form.watch('resume.name')}</p>}
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                <div className="space-y-2">
                                     <FormField
                                        control={form.control}
                                        name="coverLetter"
                                        render={({ field: { onChange, ...fieldProps } }) => (
                                            <FormItem className="w-full">
                                                <FormLabel>Upload Sample Cover Letter</FormLabel>
                                                <FormControl>
                                                  <div className="flex items-center justify-center w-full">
                                                      <label htmlFor="cover-letter-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-card/50 border-primary/20 hover:bg-muted/30">
                                                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                              <Upload className="w-8 h-8 mb-4 text-primary" />
                                                              <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                                              <p className="text-xs text-muted-foreground">PDF (MAX. 5MB)</p>
                                                          </div>
                                                          <Input id="cover-letter-upload" type="file" className="hidden" accept=".pdf" onChange={(e) => onChange(e.target.files?.[0])} {...fieldProps}/>
                                                      </label>
                                                  </div>
                                                </FormControl>
                                                <FormMessage />
                                                {form.watch('coverLetter.name') && <p className="text-sm text-muted-foreground pt-2">File: {form.watch('coverLetter.name')}</p>}
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>
                        )}
                        {currentStep === 4 && (
                            <div className="space-y-4">
                                <FormLabel>Past Experience</FormLabel>
                                <FormDescription>Add your previous work experiences. This is optional.</FormDescription>
                                <div className="space-y-4">
                                    {experienceFields.map((field, index) => (
                                        <Card key={field.id} className="bg-card/50 border-primary/20 p-4">
                                            <CardContent className="space-y-4 p-0">
                                                 <div className="flex justify-between items-center pb-2">
                                                    <FormLabel>Experience #{index + 1}</FormLabel>
                                                    <Button variant="ghost" size="icon" onClick={() => removeExperience(index)} type="button">
                                                        <Trash2 className="h-4 w-4 text-destructive" />
                                                    </Button>
                                                </div>
                                                <FormField
                                                    control={form.control}
                                                    name={`experience.${index}.title`}
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Job Title</FormLabel>
                                                            <FormControl><Input placeholder="Software Engineer Intern" {...field} className="bg-transparent glow-input" /></FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={form.control}
                                                    name={`experience.${index}.company`}
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Company</FormLabel>
                                                            <FormControl><Input placeholder="Google" {...field} className="bg-transparent glow-input" /></FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={form.control}
                                                    name={`experience.${index}.location`}
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Location</FormLabel>
                                                            <FormControl><Input placeholder="Mountain View, CA" {...field} className="bg-transparent glow-input" /></FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    <FormField
                                                        control={form.control}
                                                        name={`experience.${index}.startDate`}
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel>Start Date</FormLabel>
                                                                <FormControl><Input type="month" placeholder="MM/YYYY" {...field} className="bg-transparent glow-input" /></FormControl>
                                                                <FormMessage />
                                                            </FormItem>
                                                        )}
                                                    />
                                                    <FormField
                                                        control={form.control}
                                                        name={`experience.${index}.endDate`}
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel>End Date</FormLabel>
                                                                <FormControl><Input type="month" placeholder="MM/YYYY or Present" {...field} className="bg-transparent glow-input" /></FormControl>
                                                                <FormMessage />
                                                            </FormItem>
                                                        )}
                                                    />
                                                </div>
                                                <FormField
                                                    control={form.control}
                                                    name={`experience.${index}.description`}
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Role Description</FormLabel>
                                                            <FormControl><Textarea placeholder="Describe your responsibilities and achievements." {...field} className="bg-transparent glow-input" /></FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    className="mt-2 border-primary/30 hover:bg-primary/10 hover:text-primary"
                                    onClick={() => appendExperience({ title: "", company: "", location: "", startDate: "", endDate: "", description: "" })}
                                >
                                    <Plus className="mr-2 h-4 w-4" /> Add Experience
                                </Button>
                            </div>
                        )}
                         {currentStep === 5 && (
                             <div className="space-y-4">
                                <FormField
                                    control={form.control}
                                    name="companySize"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-col">
                                            <FormLabel>Company Size Preference</FormLabel>
                                            <Combobox 
                                                options={[
                                                    {label: "Startup (1-50 employees)", value: "startup"},
                                                    {label: "Mid-size (51-1000 employees)", value: "mid-size"},
                                                    {label: "Big Tech (1001+ employees)", value: "big-tech"},
                                                    {label: "Open to any size", value: "open"},
                                                ]}
                                                value={field.value}
                                                onChange={field.onChange}
                                                placeholder="Select a size..."
                                                searchPlaceholder="Search sizes..."
                                                emptyPlaceholder="Size not found."
                                            />
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                 <FormField
                                    control={form.control}
                                    name="updates.email"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                                            <div className="space-y-0.5">
                                                <FormLabel className="text-base">Email Updates</FormLabel>
                                                <FormDescription>Receive email notifications about new roles and application updates.</FormDescription>
                                            </div>
                                            <FormControl>
                                                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="updates.sms"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                                            <div className="space-y-0.5">
                                                <FormLabel className="text-base">SMS Updates</FormLabel>
                                                <FormDescription>Receive text message notifications for urgent updates.</FormDescription>
                                            </div>
                                            <FormControl>
                                                <Checkbox checked={field.value} onCheckedChange={field.onChange} disabled={!form.watch('phone')} />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                             </div>
                        )}
                        {currentStep === 6 && (
                            <div className="space-y-6">
                                <h2 className="text-2xl font-bold font-headline mb-4 text-center">Review Your Information</h2>
                                {renderSummary()}
                                <div className="py-6 text-center">
                                    <FormField
                                        control={form.control}
                                        name="terms"
                                        render={({ field }) => (
                                            <FormItem className="flex flex-row items-start space-x-3 space-y-0 justify-center">
                                                <FormControl>
                                                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                                                </FormControl>
                                                <div className="space-y-1 leading-none">
                                                    <FormLabel>
                                                    I agree to the <a href="#" className="text-primary hover:underline">Terms of Service</a> and <a href="#" className="text-primary hover:underline">Privacy Policy</a>.
                                                    </FormLabel>
                                                    <FormMessage />
                                                </div>
                                            </FormItem>
                                        )}
                                    />
                                </div>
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
