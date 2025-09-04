
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Rocket, Zap, UserCheck, Briefcase } from 'lucide-react';

const featureCards = [
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "AI-Powered Matching",
      description: "Our advanced AI matches your profile to the perfect internship, saving you time and effort.",
    },
    {
      icon: <UserCheck className="h-8 w-8 text-primary" />,
      title: "Profile Optimization",
      description: "Get assistance in building a standout profile that catches the eye of top recruiters.",
    },
    {
      icon: <Briefcase className="h-8 w-8 text-primary" />,
      title: "Streamlined Applications",
      description: "Apply to multiple internships with a single click using your completed HiraJobs profile.",
    },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-dvh bg-background overflow-x-hidden">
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
          <Rocket className="h-6 w-6 text-primary" />
          <span className="font-headline text-lg font-bold">HiraJobs</span>
        </Link>
        <nav className="ml-auto flex gap-2 sm:gap-4">
          <Button asChild variant="ghost" className="hover:bg-primary/10 hover:text-primary">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild variant="outline" className="border-primary/50 text-primary hover:bg-primary/10">
            <Link href="/signup">Sign Up</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center relative z-10">
        <section className="w-full py-20 md:py-32 lg:py-40">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="flex flex-col items-center space-y-6 text-center"
            >
              <div className="space-y-4">
                <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                  Launch Your Tech Career
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  Your journey to a dream internship starts here. HiraJobs connects you with top-tier opportunities, tailored just for you.
                </p>
              </div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_hsl(var(--primary)/0.5)]">
                  <Link href="/signup">
                    Get Started
                    <Rocket className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section id="features" className="w-full py-20 md:py-32 bg-background/50 backdrop-blur-sm">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center space-y-4 text-center">
                    <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Why Choose HiraJobs?</h2>
                    <p className="max-w-[700px] text-muted-foreground">The ultimate toolkit for landing your dream internship.</p>
                </div>
                <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
                   {featureCards.map((feature, i) => (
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

      </main>

      <footer className="relative z-10 flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t border-white/10">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} HiraJobs. All rights reserved.</p>
      </footer>
    </div>
  );
}
