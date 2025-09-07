
"use client";

import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import { z } from "zod";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Loader2, Upload, Save, Github, Linkedin, Link as LinkIcon, Trash2, Plus, Edit, X } from "lucide-react";
import { getUserProfile, saveUserProfile } from "@/lib/user-profile";
import { OnboardingFormValues } from "@/app/onboarding/page";
import { Combobox } from '@/components/ui/combobox';
import { universities, degrees, majors, classStandings } from '@/lib/education-data';
import { Checkbox } from '@/components/ui/checkbox';
import { MultiSelect } from '@/components/ui/multi-select';

const profileSchema = z.object({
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
  resume: z.any(),
  coverLetter: z.any(),

  experience: z.array(z.object({
      title: z.string().min(1, "Title is required"),
      company: z.string().min(1, "Company is required"),
      location: z.string().min(1, "Location is required"),
      startDate: z.string().min(1, "Start date is required"),
      endDate: z.string().optional(),
      description: z.string().optional(),
  })).optional(),

  companySize: z.enum(['startup', 'mid-size', 'big-tech', 'open']),
  updates: z.object({
      email: z.boolean(),
      sms: z.boolean(),
  }),
  terms: z.boolean().optional(),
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

export default function ProfileForm() {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [profileData, setProfileData] = useState<OnboardingFormValues | null>(null);
  const { toast } = useToast();

  const form = useForm<OnboardingFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {},
    mode: "onChange",
  });

  useEffect(() => {
    const data = getUserProfile();
    setProfileData(data);
    if (data) {
        // Since resume/coverLetter might be FileLists, we don't reset them here
        const { resume, coverLetter, ...restOfData } = data;
        form.reset(restOfData);
    }
  }, [form]);

   const { fields: experienceFields, append: appendExperience, remove: removeExperience } = useFieldArray({
    control: form.control,
    name: "experience",
  });

  async function onSubmit(data: OnboardingFormValues) {
    setIsSaving(true);
    try {
        const currentProfile = getUserProfile();
        const updatedProfile = {
            ...currentProfile,
            ...data,
        };
        saveUserProfile(updatedProfile);
        setProfileData(updatedProfile);
        setIsEditing(false);
        toast({
            title: "Profile Saved",
            description: "Your information has been successfully updated.",
        });
    } catch (error) {
         toast({
            title: "Error",
            description: "Could not save your profile. Please try again.",
            variant: "destructive",
        });
    } finally {
        setIsSaving(false);
    }
  }

  const renderSummary = (data: OnboardingFormValues) => {
    const summarySections = [
      { name: 'Basics', fields: ['legalFirstName', 'legalLastName', 'email', 'phone', 'preferredName', 'dateOfBirth', 'genderIdentity', 'pronouns', 'address'] },
      { name: 'Education', fields: ['school', 'otherSchool', 'degree', 'major', 'minor', 'classStanding', 'gradDate', 'gpa'] },
      { name: 'Work Eligibility', fields: ['isUSAuthorized', 'requireSponsorship', 'workAuthType', 'willingToRelocate', 'preferredLocations', 'roleInterests'] },
      { name: 'Skills & Portfolio', fields: ['skills', 'github', 'linkedin', 'portfolio', 'resume', 'coverLetter'] },
      { name: 'Experience', fields: ['experience'] },
      { name: 'Final Details', fields: ['companySize', 'updates'] },
    ];

    return (
        <div className="space-y-6">
            {summarySections.map((section) => (
                <div key={section.name}>
                    <h3 className="text-lg font-semibold font-headline text-primary mb-4">{section.name}</h3>
                    <div className="space-y-2 text-sm text-muted-foreground bg-muted/20 p-4 rounded-lg">
                        {Object.entries(data).map(([key, value]) => {
                             if (section.fields.includes(key as any)) {
                                let displayValue: any = value;
                                if (key === 'resume' || key === 'coverLetter') {
                                    // Handle both FileList from form state and plain object from storage
                                    if (value instanceof FileList) {
                                        displayValue = value.length > 0 ? value[0].name : 'Not uploaded';
                                    } else if (typeof value === 'object' && value !== null && value.name) {
                                        displayValue = value.name;
                                    } else {
                                        displayValue = 'Not uploaded';
                                    }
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
                                        } else {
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
  
  if (!profileData) {
      return (
        <Card>
            <CardHeader>
                <CardTitle>No Profile Found</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Please complete the onboarding process to create your profile.</p>
            </CardContent>
        </Card>
      );
  }

  if (!isEditing) {
    return (
        <Card>
            <CardHeader className="flex flex-row justify-between items-start">
                <div>
                    <CardTitle>Your Professional Profile</CardTitle>
                    <CardDescription>
                        This information will be used by the AI to match you with jobs. 
                        {profileData.lastUpdatedAt && (
                            <span className="block text-xs mt-1">
                                Last updated on {new Date(profileData.lastUpdatedAt).toLocaleDateString()}
                            </span>
                        )}
                    </CardDescription>
                </div>
                <Button variant="outline" onClick={() => setIsEditing(true)}>
                    <Edit className="mr-2 h-4 w-4" /> Edit Profile
                </Button>
            </CardHeader>
            <CardContent>
                {renderSummary(profileData)}
            </CardContent>
        </Card>
    );
  }


  return (
    <Card>
        <CardHeader className="flex flex-row justify-between items-start">
            <div>
                <CardTitle>Edit Your Profile</CardTitle>
                <CardDescription>Update your professional information below.</CardDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsEditing(false)}>
                <X className="h-4 w-4" />
            </Button>
        </CardHeader>
        <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                     <div className="space-y-4">
                        <h3 className="text-lg font-semibold font-headline text-primary">Basics</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField control={form.control} name="legalFirstName" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Legal First Name</FormLabel>
                                    <FormControl><Input {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="legalLastName" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Legal Last Name</FormLabel>
                                    <FormControl><Input {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                        </div>
                     </div>
                     
                     <div className="space-y-4">
                        <h3 className="text-lg font-semibold font-headline text-primary">Education</h3>
                         <FormField control={form.control} name="school" render={({ field }) => (
                            <FormItem className="flex flex-col">
                                <FormLabel>School</FormLabel>
                                <Combobox options={universities} {...field} />
                                <FormMessage />
                            </FormItem>
                        )} />
                        {form.watch('school') === 'other' && (
                            <FormField control={form.control} name="otherSchool" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>School Name</FormLabel>
                                    <FormControl><Input {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                        )}
                     </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold font-headline text-primary">Skills & Portfolio</h3>
                        <FormField control={form.control} name="skills" render={({ field }) => (
                           <FormItem>
                                <FormLabel>Skills</FormLabel>
                                <FormControl>
                                    <Input placeholder="Python, Java, C++" onChange={(e) => field.onChange(e.target.value.split(',').map(s => s.trim()))} value={Array.isArray(field.value) ? field.value.join(', ') : ''} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold font-headline text-primary">Experience</h3>
                        {experienceFields && experienceFields.map((field, index) => (
                            <Card key={field.id} className="p-4">
                                <CardContent className="space-y-4 p-0">
                                    <div className="flex justify-between items-center pb-2">
                                        <FormLabel>Experience #{index + 1}</FormLabel>
                                        <Button variant="ghost" size="icon" onClick={() => removeExperience(index)} type="button">
                                            <Trash2 className="h-4 w-4 text-destructive" />
                                        </Button>
                                    </div>
                                    <FormField control={form.control} name={`experience.${index}.title`} render={({ field }) => (
                                        <FormItem><FormLabel>Job Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={form.control} name={`experience.${index}.company`} render={({ field }) => (
                                        <FormItem><FormLabel>Company</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                     <FormField control={form.control} name={`experience.${index}.location`} render={({ field }) => (
                                        <FormItem><FormLabel>Location</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <FormField control={form.control} name={`experience.${index}.startDate`} render={({ field }) => (
                                            <FormItem><FormLabel>Start Date</FormLabel><FormControl><Input type="month" {...field} /></FormControl><FormMessage /></FormItem>
                                        )} />
                                        <FormField control={form.control} name={`experience.${index}.endDate`} render={({ field }) => (
                                            <FormItem><FormLabel>End Date</FormLabel><FormControl><Input type="month" {...field} /></FormControl><FormMessage /></FormItem>
                                        )} />
                                    </div>
                                    <FormField control={form.control} name={`experience.${index}.description`} render={({ field }) => (
                                        <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                </CardContent>
                            </Card>
                        ))}
                         <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => appendExperience({ title: "", company: "", location: "", startDate: "", endDate: "", description: "" })}
                        >
                            <Plus className="mr-2 h-4 w-4" /> Add Experience
                        </Button>
                    </div>

                    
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
