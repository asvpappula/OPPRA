
'use client';
import type { ReactNode } from "react";
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import AppSidebar from "@/components/layout/app-sidebar";
import Header from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

export default function AppLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  // In a real app, you would add logic here to protect this route group
  // and redirect to /login if the user is not authenticated.
  return (
    <SidebarProvider>
      <div className="flex min-h-dvh bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
             <AnimatePresence mode="wait">
                 <motion.div
                    key={pathname}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                >
                    <div className="container mx-auto">
                        {children}
                    </div>
                </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
