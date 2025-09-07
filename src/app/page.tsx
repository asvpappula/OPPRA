
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Bot, Target, BarChart, SlidersHorizontal, Sparkles, Briefcase, Zap } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { LOGOS } from '@/components/landing/logos';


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

const featureList = [
    {
        icon: Bot,
        title: "AI Resume Parsing",
        description: "Instantly understands your resume.",
    },
    {
        icon: Target,
        title: "One-Click Apply",
        description: "Hundreds of curated roles, one tap.",
    },
    {
        icon: BarChart,
        title: "Real-Time Tracking",
        description: "Every status, one dashboard.",
    },
    {
        icon: SlidersHorizontal,
        title: "Smart Preferences",
        description: "Dial in role, stack, location.",
    },
    {
        icon: Sparkles,
        title: "AI Cover Letters",
        description: "Tailored drafts in seconds.",
    },
    {
        icon: Briefcase,
        title: "Curated Board",
        description: "Top internships, updated daily.",
    },
];

const GlowingButton = ({ children, asChild, href, className }: { children: React.ReactNode, asChild?: boolean, href?: string, className?: string }) => {
    const Comp = asChild && href ? Link : 'button';
    const props = asChild && href ? { href } : {};
    
    return (
        <Button
            size="lg"
            className={cn(
                "group relative overflow-hidden bg-black/30 text-white hover:bg-black/40 transition-all duration-300 font-semibold text-lg",
                "border-2 border-primary/50 hover:border-primary/80",
                "shadow-[0_0_15px_hsl(var(--primary)/0.3),inset_0_0_10px_hsl(var(--primary)/0.2)]",
                "hover:shadow-[0_0_25px_hsl(var(--primary)/0.5),inset_0_0_14px_hsl(var(--primary)/0.3)]",
                "text-white font-bold py-3 px-6 rounded-full",
                "bg-opacity-20 backdrop-blur-md",
                "transition-all duration-300",
                className
            )}
            asChild={asChild}
        >
            <Comp {...props}>
                <span className="relative z-10 flex items-center">
                    {children}
                </span>
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/30 to-transparent"
                    initial={{ x: "-100%" }}
                    animate={{ x: "100%" }}
                    transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                />
            </Comp>
        </Button>
    );
};

export default function LandingPage() {
    const isMobile = useIsMobile();
    const headlineText = "The Future of Internships.";
    const words = headlineText.split(" ");

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.2 * i },
        }),
    };

    const childVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: 'spring',
                damping: 12,
                stiffness: 100,
            },
        },
    };

    return (
        <div className="flex flex-col min-h-dvh bg-background overflow-x-hidden text-foreground">
            {/* Animated Background */}
             <div className="fixed inset-0 z-0 overflow-hidden">
                <div className="absolute inset-0 bg-[#00040E]" />
                <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-blue-900/50"
                    animate={{
                        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeInOut",
                    }}
                    style={{
                         backgroundSize: '400% 400%',
                    }}
                />
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.12'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm-4-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />
                 <div className="absolute inset-0 opacity-[0.02] bg-[url('/noise.png')]" />
            </div>

            <header className="fixed top-0 left-0 right-0 z-50 p-4 sm:p-6 flex justify-between items-center bg-transparent">
                <Link href="#" className="flex items-center gap-2" prefetch={false}>
                    <Zap className="w-7 h-7 text-primary" />
                    <span className="font-headline text-xl font-bold">OPPRA</span>
                </Link>
                <nav className="flex gap-2 sm:gap-4 items-center">
                     <Button asChild variant="ghost" className="hover:bg-primary/10 hover:text-primary transition-colors">
                        <Link href="/login">Login</Link>
                    </Button>
                    <GlowingButton asChild href="/signup">
                        Get Started
                    </GlowingButton>
                </nav>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center relative z-10">

                {/* Hero Section */}
                <section className="relative w-full py-24 md:py-40 lg:py-48 text-center overflow-hidden">
                    <div className="container relative z-10 px-4 md:px-6">
                         <motion.h1
                            className="font-headline text-5xl md:text-7xl font-bold tracking-tighter text-white"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                         >
                            {words.map((word, index) => (
                                <motion.span key={index} variants={childVariants} className="inline-block mr-4 text-glow">
                                    {word}
                                </motion.span>
                            ))}
                        </motion.h1>

                        <motion.p
                            className="max-w-[700px] mx-auto mt-6 text-muted-foreground md:text-xl"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.8 }}
                        >
                            AI that applies while you grow.
                        </motion.p>
                        
                        <motion.div
                            className="mt-10"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 1 }}
                        >
                            <GlowingButton asChild href="/signup">
                                Get Started <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </GlowingButton>
                        </motion.div>
                    </div>
                </section>
                
                <section className="w-full max-w-4xl mx-auto px-4">
                    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl shadow-lg p-6">
                        <div className="grid grid-cols-4 md:grid-cols-7 gap-y-8 gap-x-4 items-center justify-items-center">
                            {LOGOS.map((logo, index) => (
                                <div key={index} className="grayscale hover:grayscale-0 transition-all duration-300 transform hover:scale-110" style={{ filter: 'brightness(1.5) saturate(0)', transition: 'filter 300ms' }}
                                    onMouseEnter={(e) => e.currentTarget.style.filter = 'brightness(1) saturate(1)'}
                                    onMouseLeave={(e) => e.currentTarget.style.filter = 'brightness(1.5) saturate(0)'}
                                >
                                    {logo}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>


                <div className="py-12 md:py-16" />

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

                <div className="py-12 md:py-16" />

                {/* Features Section */}
                <section className="relative w-full py-20 md:py-32">
                     <div className="absolute inset-0 z-0">
                        <motion.div 
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-6xl h-[500px] bg-primary/10 rounded-full blur-3xl"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: isMobile ? 0.2 : 0.3, scale: 1 }}
                            transition={{ duration: 1.5, ease: 'easeOut' }}
                             viewport={{ once: true, amount: 0.3 }}
                        />
                    </div>
                    <div className="container px-4 md:px-6 relative z-10">
                        <div className="flex flex-col items-center space-y-4 text-center mb-16">
                            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">An Unfair Advantage</h2>
                            <p className="max-w-[700px] text-muted-foreground md:text-xl">
                                Our platform is packed with AI-powered features designed to get you hired, faster.
                            </p>
                        </div>
                        
                        <div className="relative flex items-center justify-center min-h-[500px]">
                            {/* Central Core */}
                            <motion.div 
                                className="relative z-10 flex flex-col items-center justify-center w-56 h-56 p-4 bg-black/30 border border-primary/30 rounded-full shadow-[0_0_30px_hsl(var(--primary)/0.2)]"
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8, ease: 'easeOut' }}
                                viewport={{ once: true, amount: 0.5 }}
                            >
                                <h3 className="text-xl font-bold text-center text-white font-headline">Automate Your Internship Search</h3>
                            </motion.div>

                            {/* Orbiting Features */}
                            {featureList.map((feature, index) => {
                                const angle = (index / featureList.length) * 2 * Math.PI;
                                const radius = isMobile ? 180 : 250;
                                const x = Math.cos(angle) * radius;
                                const y = Math.sin(angle) * radius;
                                const Icon = feature.icon;

                                return (
                                    <motion.div
                                        key={feature.title}
                                        className="absolute group"
                                        initial={{ x: 0, y: 0, opacity: 0 }}
                                        whileInView={{ x, y, opacity: 1 }}
                                        transition={{ 
                                            type: "spring", 
                                            stiffness: 50, 
                                            damping: 10,
                                            delay: 0.2 + index * 0.1
                                        }}
                                        viewport={{ once: true, amount: 0.3 }}
                                    >
                                        <div className="relative flex flex-col items-center text-center">
                                            <motion.div 
                                                className="flex items-center justify-center w-20 h-20 bg-black/50 border border-primary/30 rounded-full cursor-pointer shadow-[0_0_15px_hsl(var(--primary)/0.15)] transition-all duration-300 group-hover:shadow-[0_0_25px_hsl(var(--primary)/0.3)] group-hover:border-primary/70"
                                                whileHover={{ scale: 1.1, y: -5 }}
                                            >
                                                <Icon className="w-8 h-8 text-primary transition-colors duration-300 group-hover:text-white" />
                                            </motion.div>
                                            <div className="absolute top-24 w-40 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 backdrop-blur-sm border border-white/10 rounded-lg z-20">
                                                <h4 className="font-bold text-white font-headline">{feature.title}</h4>
                                                <p className="text-xs text-muted-foreground">{feature.description}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                <div className="py-12 md:py-16" />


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
                            <GlassmorphicCard className="p-2 group">
                                <Image src="https://picsum.photos/1200/675" data-ai-hint="dashboard job application" alt="OPPRA Dashboard" width={1200} height={675} className="rounded-lg shadow-2xl shadow-primary/20 transition-transform duration-500 group-hover:scale-105" />
                            </GlassmorphicCard>
                             <GlassmorphicCard className="absolute -bottom-8 -left-8 w-48 p-4 transition-all duration-300 hover:shadow-primary/20 hover:-translate-y-1">
                                <p className="text-sm text-muted-foreground">Applications Sent</p>
                                <p className="text-3xl font-bold font-headline text-primary">1,204</p>
                            </GlassmorphicCard>
                             <GlassmorphicCard className="absolute -top-8 -right-8 w-48 p-4 text-right transition-all duration-300 hover:shadow-primary/20 hover:-translate-y-1">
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
                             <GlassmorphicCard className="transition-transform duration-300 hover:-translate-y-2">
                                <div className="flex items-center mb-4">
                                    <Image src="https://picsum.photos/100/100" data-ai-hint="student avatar" width={48} height={48} alt="Student Avatar" className="rounded-full mr-4 border-2 border-primary/50" />
                                    <div>
                                        <p className="font-semibold">Sarah L.</p>
                                        <p className="text-sm text-muted-foreground">CS @ Stanford</p>
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground italic">"OPPRA saved me countless hours. I landed my dream internship at a FAANG company in just 2 weeks!"</p>
                            </GlassmorphicCard>
                             <GlassmorphicCard className="transition-transform duration-300 hover:-translate-y-2">
                                <div className="flex items-center mb-4">
                                    <Image src="https://picsum.photos/100/100?random=1" data-ai-hint="student avatar" width={48} height={48} alt="Student Avatar" className="rounded-full mr-4 border-2 border-primary/50" />
                                    <div>
                                        <p className="font-semibold">Mike C.</p>
                                        <p className="text-sm text-muted-foreground">Finance @ NYU</p>
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground italic">"The AI matching is incredibly accurate. It found roles I would have never discovered on my own."</p>
                            </GlassmorphicCard>
                            <GlassmorphicCard className="transition-transform duration-300 hover:-translate-y-2">
                                <div className="flex items-center mb-4">
                                    <Image src="https://picsum.photos/100/100?random=2" data-ai-hint="student avatar" width={48} height={48} alt="Student Avatar" className="rounded-full mr-4 border-2 border-primary/50" />
                                    <div>
                                        <p className="font-semibold">Jennifer A.</p>
                                        <p className="text-sm text-muted-foreground">Design @ RISD</p>
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground italic">"Finally, a platform that understands the hustle. The interface is beautiful and the process is seamless."</p>
                             </GlassmorphicCard>
                        </div>
                    </div>
                </section>

                {/* Final CTA */}
                <section className="relative w-full py-20 md:py-32">
                     <div className="absolute inset-0 z-0">
                        <motion.div 
                            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[300px] bg-primary/10 rounded-full blur-3xl"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: isMobile ? 0.3 : 0.4, y: 0 }}
                            transition={{ duration: 1.5, ease: 'easeOut' }}
                             viewport={{ once: true, amount: 0.3 }}
                        />
                    </div>
                     <div className="container px-4 md:px-6 relative z-10">
                        <div className="flex flex-col items-center space-y-6 text-center">
                            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl relative">
                                Step Into the Future of Internships.
                                <motion.div 
                                    className="absolute bottom-0 left-0 w-full h-1 bg-primary"
                                    initial={{ width: 0 }}
                                    whileInView={{ width: '100%' }}
                                    transition={{ duration: 0.8, ease: 'easeOut' }}
                                    viewport={{ once: true, amount: 0.5 }}
                                />
                            </h2>
                             <motion.div
                                className="mt-8"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                viewport={{ once: true }}
                            >
                                <GlowingButton asChild href="/signup">
                                    Start Using Now <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                                </GlowingButton>
                            </motion.div>
                        </div>
                    </div>
                </section>

            </main>

            <footer className="relative z-10 flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t border-white/10 bg-background/50">
                <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} OPPRA. All rights reserved.</p>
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
