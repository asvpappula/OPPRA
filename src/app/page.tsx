
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Briefcase, CheckCircle, Target } from 'lucide-react';
import Image from 'next/image';

const CompanyLogo = ({ src, alt, width, height }: { src: string, alt: string, width: number, height: number }) => (
    <motion.div
        className="flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
    >
        <Image src={src} alt={alt} width={width} height={height} className="object-contain grayscale hover:grayscale-0 transition-all duration-300" />
    </motion.div>
);

const AnimatedKey = ({ children, delay }: { children: React.ReactNode, delay: number }) => (
    <motion.div
        className="h-14 w-14 sm:h-16 sm:w-16 flex items-center justify-center rounded-lg bg-primary/20 text-primary font-bold text-xl font-mono"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay }}
    >
        {children}
    </motion.div>
);


export default function LandingPage() {
    const keyboardKeys = [
        ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
        ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
        ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
    ];

    const highlightedKeys = ['H', 'I', 'R', 'A'];

  return (
    <div className="flex flex-col min-h-dvh bg-background overflow-x-hidden text-foreground">
       <motion.div
        initial="initial"
        animate="animate"
        variants={{
          initial: { opacity: 0 },
          animate: { opacity: 1 },
        }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background via-transparent to-background" />
        <motion.div
          className="absolute inset-0"
          variants={{
            initial: { scale: 1.5, opacity: 0 },
            animate: {
              scale: 1,
              opacity: 0.1,
              transition: { duration: 2, ease: 'easeOut' },
            },
          }}
          style={{
            backgroundImage: 'radial-gradient(circle, hsl(var(--primary) / 0.1) 1px, transparent 1px)',
            backgroundSize: '2rem 2rem',
          }}
        />
      </motion.div>

      <header className="relative z-10 px-4 lg:px-6 h-16 flex items-center">
        <Link href="#" className="flex items-center justify-center gap-2" prefetch={false}>
          <span className="font-headline text-lg font-bold">HIRA</span>
        </Link>
        <nav className="ml-auto flex gap-2 sm:gap-4">
          <Button asChild variant="ghost" className="hover:bg-primary/10 hover:text-primary">
            <Link href="/login">Login</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center relative z-10">
        <section className="w-full py-20 md:py-32 lg:py-40 text-center">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="flex flex-col items-center space-y-6"
            >
                <motion.h1 
                    className="font-headline text-5xl md:text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    Never apply to jobs again
                </motion.h1>
                <motion.p 
                    className="max-w-[700px] text-muted-foreground md:text-xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    We’ll find and apply to the best jobs for you. You just focus on the interviews that come to your inbox.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <Button asChild size="lg" className="group bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_hsl(var(--primary)/0.5)]">
                        <Link href="/signup">
                            Join our waitlist
                            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </Button>
                </motion.div>
                 <motion.div
                    className="w-full max-w-4xl mt-12"
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
                >
                    <div className="relative">
                        <div className="absolute -inset-2 rounded-lg bg-gradient-to-r from-primary/50 to-primary/20 opacity-25 blur-3xl"></div>
                        <Image src="https://picsum.photos/1200/600" data-ai-hint="dashboard job application" alt="HiraJobs Dashboard" width={1200} height={600} className="relative rounded-lg border-2 border-primary/20 shadow-2xl shadow-primary/20" />
                    </div>
                </motion.div>
            </motion.div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24">
            <div className="container px-4 md:px-6">
                <h2 className="mb-8 text-center text-lg font-semibold uppercase text-muted-foreground tracking-widest">
                    Where People Get Hired
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8">
                    <CompanyLogo src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" width={100} height={40}/>
                    <CompanyLogo src="https://upload.wikimedia.org/wikipedia/commons/a/ab/Meta-Logo.svg" alt="Meta" width={100} height={40}/>
                    <CompanyLogo src="https://upload.wikimedia.org/wikipedia/commons/4/4d/Dropbox_logo.svg" alt="Dropbox" width={100} height={40}/>
                    <CompanyLogo src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Gemini_logo.svg" alt="Gemini" width={80} height={40}/>
                    <CompanyLogo src="https://images.ctfassets.net/4zfc07vD42o28v1B4Gw9n1/f4c698183e896afa63c0543666f76c59/Rippling_logo.svg" alt="Rippling" width={100} height={40}/>
                    <CompanyLogo src="https://assets.vercel.com/image/upload/v1588805858/front/logo.svg" alt="Vercel" width={90} height={40}/>
                </div>
            </div>
        </section>
        
        <section id="features" className="w-full py-20 md:py-32 bg-background/50 backdrop-blur-sm">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center space-y-4 text-center">
                    <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">Simple and Scalable</h2>
                    <p className="max-w-[700px] text-muted-foreground md:text-xl">
                        Onboard once to get matched with hundreds of companies. We automate the repetitive parts so you can focus on what matters.
                    </p>
                </div>
                <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2 items-center">
                    <motion.div 
                        className="space-y-6"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true, amount: 0.5 }}
                    >
                        <div>
                            <h3 className="font-headline text-2xl font-bold">Onboard Once, Apply Everywhere</h3>
                            <p className="mt-2 text-muted-foreground">Fill out your profile once. We'll use it to match you with and apply to dozens of relevant internships, tailored to your skills and preferences.</p>
                        </div>
                        <Image src="https://picsum.photos/600/400" data-ai-hint="profile form" alt="Onboarding Form" width={600} height={400} className="rounded-lg border border-primary/20 shadow-lg shadow-primary/10" />
                    </motion.div>
                     <motion.div 
                        className="space-y-6"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true, amount: 0.5 }}
                    >
                        <div>
                            <h3 className="font-headline text-2xl font-bold">Our Curated Jobs</h3>
                            <p className="mt-2 text-muted-foreground">Gain access to a curated list of internships from top companies and high-growth startups, updated daily by our AI.</p>
                        </div>
                        <Image src="https://picsum.photos/600/400" data-ai-hint="job list" alt="Curated Jobs List" width={600} height={400} className="rounded-lg border border-primary/20 shadow-lg shadow-primary/10" />
                    </motion.div>
                </div>
            </div>
        </section>

        <section className="w-full py-20 md:py-32">
             <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center space-y-4 text-center">
                    <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">How It Works</h2>
                </div>
                <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
                    {[
                        { icon: <CheckCircle className="h-8 w-8 text-primary" />, title: "Join our Waitlist", description: "Create your profile in minutes to get started." },
                        { icon: <Target className="h-8 w-8 text-primary" />, title: "AI-Powered Matching", "description": "Our AI finds the best internships for your profile." },
                        { icon: <Briefcase className="h-8 w-8 text-primary" />, title: "Track Progress", description: "Get interview requests directly in your inbox." },
                    ].map((feature, i) => (
                     <motion.div
                        key={feature.title}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center p-6 text-center bg-card/50 border border-primary/10 rounded-lg"
                     >
                        {feature.icon}
                        <h3 className="mt-4 font-headline text-xl font-bold">{feature.title}</h3>
                        <p className="mt-2 text-muted-foreground text-sm">{feature.description}</p>
                     </motion.div>
                   ))}
                </div>
            </div>
        </section>

        <section className="w-full py-20 md:py-32">
             <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center space-y-4 text-center">
                    <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Welcome to the future of job hunting</h2>
                </div>
                <div className="mt-12 flex flex-col items-center gap-2">
                    {keyboardKeys.map((row, rowIndex) => (
                        <div key={rowIndex} className="flex gap-2">
                            {row.map((key) => (
                                <div key={key} className={`h-14 w-14 sm:h-16 sm:w-16 flex items-center justify-center rounded-lg font-mono text-xl font-bold ${highlightedKeys.includes(key) ? 'bg-primary text-primary-foreground shadow-[0_0_15px_hsl(var(--primary)/0.6)]' : 'bg-muted/50'}`}>
                                    {key}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                <div className="mt-16 flex flex-col items-center text-center">
                    <h3 className="font-headline text-2xl font-bold">Start Using Hira</h3>
                     <Button asChild size="lg" className="mt-4 group bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_hsl(var(--primary)/0.5)]">
                        <Link href="/signup">
                            Get Started Now
                            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
      </main>

      <footer className="relative z-10 flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t border-white/10">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} HIRA. All rights reserved.</p>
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
