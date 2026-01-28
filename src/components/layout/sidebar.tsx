"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/components/layout/sidebar-provider";
import { Button } from "@/components/ui/button";
import { 
  IconFileText, 
  IconFolder, 
  IconSettings, 
  IconRocket, 
  IconLaptop,
  IconArrowLeft,
  IconBrain
} from "@/components/icons/animated-icons";
import { ChevronLeft, ChevronRight, Menu } from "lucide-react";

const sidebarItems = [
  { icon: IconFileText, label: "Prompts", href: "/dashboard/prompts" },
  { icon: IconFolder, label: "Categories", href: "/dashboard/categories" },
  // { icon: IconBrain, label: "AI Playground", href: "/dashboard/background" }, // Placeholder for future
  // { icon: IconRocket, label: "Extensions", href: "/dashboard/extensions" },
  { icon: IconSettings, label: "Settings", href: "/dashboard/settings" },
];

export function Sidebar() {
  const pathname = usePathname();
  const { isCollapsed, toggleSidebar, isMobile } = useSidebar();

  const sidebarVariants = {
    expanded: { width: "16rem", transition: { type: "spring", stiffness: 300, damping: 30 } },
    collapsed: { width: "5rem", transition: { type: "spring", stiffness: 300, damping: 30 } },
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={isCollapsed ? "collapsed" : "expanded"}
        variants={sidebarVariants}
        className={cn(
          "fixed left-0 top-0 z-40 hidden h-screen border-r bg-background/80",
          "backdrop-blur-xl transition-colors lg:block",
          "shadow-sm"
        )}
      >
        <div className="flex h-full flex-col justify-between p-4">
          {/* Header */}
          <div>
            <div className={cn("flex items-center h-16 mb-8", isCollapsed ? "justify-center" : "px-2 justify-between")}>
              <AnimatePresence mode="wait">
                {!isCollapsed && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex items-center gap-2 font-bold text-xl tracking-tight"
                  >
                    <span className="bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
                      Prompt
                    </span>
                    <span className="text-foreground">Copilot</span>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={toggleSidebar}
                className="h-8 w-8 text-muted-foreground hover:text-foreground"
              >
                 {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
              </Button>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              {sidebarItems.map((item) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link key={item.href} href={item.href} className="block">
                    <div
                      className={cn(
                        "relative flex items-center gap-4 rounded-xl px-3 py-3 transition-all duration-200 group overflow-hidden",
                        isActive 
                          ? "bg-primary-500/10 text-primary-500 font-medium shadow-sm" 
                          : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                      )}
                    >
                      {/* Active indicator pill */}
                      {isActive && (
                        <motion.div
                          layoutId="active-pill"
                          className="absolute left-0 top-0 h-full w-1 bg-primary-500 rounded-r-full"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                        />
                      )}

                      <div className={cn("relative z-10 flex items-center justify-center", isCollapsed ? "w-full" : "")}>
                         <item.icon className={cn("h-5 w-5 transition-transform group-hover:scale-110", isActive && "text-primary-500")} />
                      </div>

                      <AnimatePresence>
                        {!isCollapsed && (
                          <motion.span
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: "auto" }}
                            exit={{ opacity: 0, width: 0 }}
                            className="whitespace-nowrap overflow-hidden"
                          >
                            {item.label}
                          </motion.span>
                        )}
                      </AnimatePresence>
                      
                       {/* Hover Glow Effect */}
                       <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary-500/0 via-primary-500/5 to-primary-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  </Link>
                );
              })}
            </nav>
          </div>


        </div>
      </motion.aside>


      
      {/* Mobile Sidebar Overlay */}
      {isMobile && !isCollapsed && (
         <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSidebar}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
         />
      )}
      
       {/* Mobile Sidebar Drawer */}
       <AnimatePresence>
        {isMobile && !isCollapsed && (
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 z-50 w-72 bg-background border-r border-border shadow-2xl lg:hidden"
          >
             {/* Same Content Structure as Desktop but static width */}
              <div className="flex h-full flex-col p-6">
                <div className="flex items-center justify-between mb-8">
                   <h2 className="text-xl font-bold">Prompt Copilot</h2>
                   <Button variant="ghost" size="icon" onClick={toggleSidebar}>
                     <ChevronLeft className="h-5 w-5" />
                   </Button>
                </div>
                 <nav className="space-y-2">
                  {sidebarItems.map((item) => (
                    <Link key={item.href} href={item.href} onClick={toggleSidebar} className="block">
                       <div className={cn(
                          "flex items-center gap-4 rounded-xl px-4 py-3 transition-all",
                           pathname === item.href ? "bg-primary-500/10 text-primary-500 font-medium" : "hover:bg-muted"
                       )}>
                          <item.icon className="h-5 w-5" />
                          <span>{item.label}</span>
                       </div>
                    </Link>
                  ))}
                 </nav>
              </div>
          </motion.aside>
        )}
       </AnimatePresence>
    </>
  );
}
