
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Bot, Target, BarChart, SlidersHorizontal, Sparkles, Briefcase, Zap } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const GlassmorphicCard = ({ children, className }: { children: React.ReactNode, className?: string }) => (
    <motion.div
        className={cn(
            "relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl shadow-lg overflow-hidden",
            className
        )}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.3 }}
    >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 opacity-50" />
        <div className="absolute inset-0 border-2 border-transparent rounded-2xl group-hover:border-primary/50 transition-colors duration-300 pointer-events-none" />
        <div className="relative z-10 p-6 h-full">
            {children}
        </div>
    </motion.div>
);

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
    <GlassmorphicCard className="group flex flex-col items-center text-center p-8">
        <motion.div
            className="relative w-20 h-20 mb-6 flex items-center justify-center bg-primary/10 rounded-full border border-primary/20"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
        >
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="text-primary group-hover:scale-110 transition-transform duration-300">
                {icon}
            </div>
             <motion.div
                className="absolute inset-0 rounded-full border-2 border-primary/50"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: [1, 1.2, 1], opacity: [0, 0.5, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
             />
        </motion.div>
        <h3 className="font-headline text-xl font-bold mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm">{description}</p>
    </GlassmorphicCard>
);


const GlowingButton = ({ children, asChild, href, className }: { children: React.ReactNode, asChild?: boolean, href?: string, className?: string }) => {
    const content = (
        <Button 
            size="lg" 
            className={cn(
                "group relative overflow-hidden bg-black/30 border-2 border-cyan-400/50 text-white hover:bg-black/40 hover:border-cyan-400/80 transition-all duration-300 shadow-[0_0_15px_rgba(0,255,255,0.3),inset_0_0_10px_rgba(0,255,255,0.2)] hover:shadow-[0_0_25px_rgba(0,255,255,0.5),inset_0_0_14px_rgba(0,255,255,0.3)] font-semibold text-lg",
                className
            )}
        >
            <span className="relative z-10 flex items-center">
                {children}
            </span>
            <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            />
        </Button>
    );

    return asChild && href ? <Link href={href}>{content}</Link> : content;
};

export default function LandingPage() {
    return (
        <div className="flex flex-col min-h-dvh bg-background overflow-x-hidden text-foreground">
            {/* Animated Background */}
            <motion.div
                className="fixed inset-0 z-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2 }}
            >
                <div className="absolute inset-0 bg-black" />
                <div 
                    className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(124,58,237,0.1)_0,_rgba(124,58,237,0)_50%)]"
                    style={{ backgroundSize: '200% 200%' }}
                />
                <motion.div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: 'radial-gradient(circle, hsl(var(--primary) / 0.05) 1px, transparent 1px)',
                        backgroundSize: '2rem 2rem',
                    }}
                    animate={{
                        backgroundPosition: ["0% 0%", "100% 100%"],
                    }}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "linear",
                    }}
                />
            </motion.div>

            <header className="relative z-20 px-4 lg:px-6 h-20 flex items-center">
                <Link href="#" className="flex items-center justify-center gap-2" prefetch={false}>
                    <Zap className="w-7 h-7 text-primary" />
                    <span className="font-headline text-xl font-bold">HiraJobs</span>
                </Link>
                <nav className="ml-auto flex gap-2 sm:gap-4">
                     <Button asChild variant="ghost" className="hover:bg-primary/10 hover:text-primary">
                        <Link href="/login">Login</Link>
                    </Button>
                    <GlowingButton asChild href="/signup">
                        Get Started
                    </GlowingButton>
                </nav>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center relative z-10">

                {/* Hero Section */}
                <section className="w-full py-24 md:py-40 lg:py-48 text-center">
                    <div className="container px-4 md:px-6">
                         <motion.h1
                            className="font-headline text-5xl md:text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                         >
                            The Future of Internships.
                        </motion.h1>

                        <motion.p
                            className="max-w-[700px] mx-auto mt-6 text-muted-foreground md:text-xl"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                        >
                            AI that applies while you grow.
                        </motion.p>
                        
                        <motion.div
                            className="mt-10"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                        >
                            <GlowingButton asChild href="/signup">
                                Get Started <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </GlowingButton>
                        </motion.div>
                    </div>
                </section>

                {/* Vision Section */}
                <section className="w-full py-20 md:py-32">
                    <div className="container grid md:grid-cols-2 gap-12 items-center">
                         <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                            viewport={{ once: true, amount: 0.5 }}
                         >
                             <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">Internship search is broken.</h2>
                            <p className="mt-4 text-muted-foreground md:text-lg">Too many tabs. Endless forms. We fix that.</p>
                        </motion.div>
                        <motion.div 
                            className="relative h-64 md:h-full flex items-center justify-center"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7 }}
                            viewport={{ once: true, amount: 0.5 }}
                        >
                           <Image src="https://picsum.photos/600/400" data-ai-hint="resume transformation" alt="Holographic Resume" width={600} height={400} className="rounded-lg opacity-50" />
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background"></div>
                            <p className="relative z-10 font-mono text-primary animate-pulse">Scanning for opportunities...</p>
                        </motion.div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="w-full py-20 md:py-32">
                    <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center space-y-4 text-center mb-12">
                            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">An Unfair Advantage</h2>
                            <p className="max-w-[700px] text-muted-foreground md:text-xl">
                                Our platform is packed with AI-powered features designed to get you hired, faster.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <FeatureCard icon={<Bot size={32}/>} title="AI Resume Parsing" description="Our AI instantly understands your resume and builds your profile."/>
                            <FeatureCard icon={<Target size={32}/>} title="One-Click Apply" description="Apply to hundreds of curated jobs with a single click."/>
                            <FeatureCard icon={<BarChart size={32}/>} title="Real-time Tracking" description="Monitor your application status from a single, unified dashboard."/>
                            <FeatureCard icon={<SlidersHorizontal size={32}/>} title="Smart Preferences" description="Fine-tune your job search to match your exact career goals."/>
                            <FeatureCard icon={<Sparkles size={32}/>} title="AI-Generated Cover Letters" description="Create tailored cover letters for each application in seconds."/>
                            <FeatureCard icon={<Briefcase size={32}/>} title="Curated Job Board" description="Access exclusive internships from top companies and startups."/>
                        </div>
                    </div>
                </section>

                {/* Showcase Section */}
                <section className="w-full py-20 md:py-32">
                    <div className="container flex flex-col items-center">
                        <motion.div 
                            className="relative w-full max-w-5xl"
                            initial={{ opacity: 0, scale: 0.9, y: 50 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            <div className="absolute -inset-8 rounded-full bg-primary/10 opacity-50 blur-3xl"></div>
                            <GlassmorphicCard className="p-2">
                                <Image src="https://picsum.photos/1200/675" data-ai-hint="dashboard job application" alt="HiraJobs Dashboard" width={1200} height={675} className="rounded-lg shadow-2xl shadow-primary/20" />
                            </GlassmorphicCard>
                             <GlassmorphicCard className="absolute -bottom-8 -left-8 w-48 p-4">
                                <p className="text-sm text-muted-foreground">Applications Sent</p>
                                <p className="text-3xl font-bold font-headline text-primary">1,204</p>
                            </GlassmorphicCard>
                             <GlassmorphicCard className="absolute -top-8 -right-8 w-48 p-4 text-right">
                                <p className="text-sm text-muted-foreground">Hours Saved</p>
                                <p className="text-3xl font-bold font-headline text-primary">96</p>
                            </GlassmorphicCard>
                        </motion.div>
                    </div>
                </section>
                
                {/* Testimonials */}
                <section className="w-full py-20 md:py-32">
                    <div className="container px-4 md:px-6">
                        <h2 className="font-headline text-center text-4xl font-bold tracking-tighter sm:text-5xl mb-12">Loved by Students</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                             <GlassmorphicCard>
                                <div className="flex items-center mb-4">
                                    <Image src="https://picsum.photos/100" data-ai-hint="student avatar" width={48} height={48} alt="Student Avatar" className="rounded-full mr-4 border-2 border-primary/50" />
                                    <div>
                                        <p className="font-semibold">Sarah L.</p>
                                        <p className="text-sm text-muted-foreground">CS @ Stanford</p>
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground italic">&quot;HiraJobs saved me countless hours. I landed my dream internship at a FAANG company in just 2 weeks!&quot;</p>
                            </GlassmorphicCard>
                             <GlassmorphicCard>
                                <div className="flex items-center mb-4">
                                    <Image src="https://picsum.photos/100" data-ai-hint="student avatar" width={48} height={48} alt="Student Avatar" className="rounded-full mr-4 border-2 border-primary/50" />
                                    <div>
                                        <p className="font-semibold">Mike C.</p>
                                        <p className="text-sm text-muted-foreground">Finance @ NYU</p>
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground italic">&quot;The AI matching is incredibly accurate. It found roles I would have never discovered on my own.&quot;</p>
                            </GlassmorphicCard>
                            <GlassmorphicCard>
                                <div className="flex items-center mb-4">
                                    <Image src="https://picsum.photos/100" data-ai-hint="student avatar" width={48} height={48} alt="Student Avatar" className="rounded-full mr-4 border-2 border-primary/50" />
                                    <div>
                                        <p className="font-semibold">Jennifer A.</p>
                                        <p className="text-sm text-muted-foreground">Design @ RISD</p>
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground italic">&quot;Finally, a platform that understands the hustle. The interface is beautiful and the process is seamless.&quot;</p>
                            </GlassmorphicCard>
                        </div>
                    </div>
                </section>

                {/* Final CTA */}
                <section className="w-full py-20 md:py-32">
                     <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center space-y-6 text-center">
                            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">Step Into the Future of Internships.</h2>
                             <motion.div
                                className="mt-8"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            >
                                <GlowingButton asChild href="/signup">
                                    Start Using Now <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                                </GlowingButton>
                            </motion.div>
                        </div>
                    </div>
                </section>

            </main>

            <footer className="relative z-10 flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t border-white/10">
                <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} HiraJobs. All rights reserved.</p>
                <nav className="sm:ml-auto flex gap-4 sm:gap-6">
                    <Link href="#" className="text-xs hover:underline underline-offset-4 text-muted-foreground" prefetch={false}>
                        Terms of Service
                    </Link>
                    <Link href="#" className="text-xs hover:underline underline-offset-4 text-muted-foreground" prefetch={false}>
                        Privacy
                    </Link>
                </nav>
            </footer>
        </div>
    );
}
