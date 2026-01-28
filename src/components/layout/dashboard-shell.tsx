"use client";

import { motion } from "framer-motion";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header"; // You might want to update Header to be nicer too, but let's keep it for now.
import { useSidebar } from "@/components/layout/sidebar-provider";
import { cn } from "@/lib/utils";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const { isCollapsed, isMobile } = useSidebar();

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      
      {/* 
         Main Content Wrapper 
         - On Desktop: Uses explicit margin transition matching sidebar width
         - On Mobile: No margin (sidebar is drawer)
      */}
      <motion.div
        initial={false}
        animate={{
          marginLeft: isMobile ? 0 : (isCollapsed ? "5rem" : "16rem")
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={cn(
          "flex min-h-screen flex-col transition-all duration-300 ease-in-out",
          // Fallback for no-js or initial load
           isMobile ? "ml-0" : (isCollapsed ? "lg:ml-20" : "lg:ml-64")
        )}
      >
        <Header />
        <main className="flex-1 p-6 lg:p-8 overflow-x-hidden">
          <div className="mx-auto max-w-7xl animate-fade-in space-y-8">
            {children}
          </div>
        </main>
      </motion.div>
    </div>
  );
}
