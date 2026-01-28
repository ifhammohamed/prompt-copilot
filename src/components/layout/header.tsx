"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { IconSearch, IconFileText } from "@/components/icons/animated-icons";
import { Bell, Moon, Sun, User } from "lucide-react"; 
import { useTheme } from "next-themes";
import { IconSettings } from "@/components/icons/animated-icons";

import { Menu } from "lucide-react";
import { useSidebar } from "@/components/layout/sidebar-provider";
import { motion } from "framer-motion";
import { UserNav } from "@/components/layout/user-nav";

export function Header() {
  const { theme, setTheme } = useTheme();
  const { toggleSidebar } = useSidebar();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border/40 bg-background/80 px-4 lg:px-8 backdrop-blur-md transition-all">
      {/* Mobile Sidebar Toggle */}
      <Button 
        variant="ghost" 
        size="icon" 
        className="lg:hidden shrink-0"
        onClick={toggleSidebar}
      >
        <Menu className="h-5 w-5" />
      </Button>

      {/* Search */}
      <div className="flex-1">
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="relative max-w-md group gap-2"
        >
          {/* <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
            <IconSearch className="h-4 w-4" />
          </span> */}
          <Input
            type="search"
            placeholder="Search prompts..."
            className="pl-12 h-8 bg-muted/50 border-transparent focus:bg-background focus:border-primary/20 transition-all rounded-lg text-sm placeholder:text-muted-foreground/70"
          />
        </motion.div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <motion.div
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.3, staggerChildren: 0.1 }}
           className="flex items-center gap-2"
        >
          {/* Theme Toggle */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="rounded-full hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          <div className="w-px h-6 bg-border/50 mx-1" />

          {/* User Profile */}
          <UserNav />
        </motion.div>
      </div>
    </header>
  );
}
