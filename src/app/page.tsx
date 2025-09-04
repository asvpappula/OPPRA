
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Rocket } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-dvh bg-background overflow-hidden">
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
        {/* Animated Background */}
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

      <main className="flex-1 flex items-center justify-center relative z-10">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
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
      </main>

      <footer className="relative z-10 flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t border-white/10">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} HiraJobs. All rights reserved.</p>
      </footer>
    </div>
  );
}
