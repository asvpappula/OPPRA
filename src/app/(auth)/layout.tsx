
'use client';

import { motion } from 'framer-motion';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-dvh w-full items-center justify-center p-4 bg-background overflow-hidden relative">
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
      <div className="relative z-10">
        {children}
      </div>
    </main>
  );
}
