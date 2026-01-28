"use client";

import { 
  FileText, 
  Search, 
  Settings, 
  Trash2, 
  Plus, 
  Star, 
  Folder, 
  ChartNoAxesColumn, 
  Download, 
  Upload, 
  Pencil,
  Laptop,
  Library,
  Bug,
  FlaskConical,
  Zap,
  Rocket,
  Palette,
  Brain,
  Briefcase,
  Flame,
  Check,
  X,
  Loader2,
  ArrowRight,
  Tag,
  ArrowUpDown,
  Lightbulb,
  ArrowLeft
} from "lucide-react";
import { motion, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

// Generic Animated Icon Wrapper
interface IconProps {
  className?: string;
}

const bounceVariants: Variants = {
  initial: { scale: 1 },
  hover: { scale: 1.2, transition: { type: "spring", stiffness: 400, damping: 10 } },
  tap: { scale: 0.9 }
};

const rotateVariants: Variants = {
  initial: { rotate: 0 },
  hover: { rotate: 90, transition: { type: "spring", stiffness: 200, damping: 10 } },
  tap: { rotate: 0 }
};

const wiggleVariants: Variants = {
  initial: { rotate: 0 },
  hover: { rotate: [0, -10, 10, -10, 10, 0], transition: { duration: 0.5 } },
};

export function IconFileText({ className }: IconProps) {
  return (
    <motion.div variants={bounceVariants} initial="initial" whileHover="hover" whileTap="tap">
      <FileText className={cn("h-6 w-6", className)} />
    </motion.div>
  );
}

export function IconFolder({ className }: IconProps) {
  return (
    <motion.div variants={bounceVariants} initial="initial" whileHover="hover" whileTap="tap">
      <Folder className={cn("h-6 w-6", className)} />
    </motion.div>
  );
}

export function IconSearch({ className }: IconProps) {
  return (
    <motion.div variants={bounceVariants} initial="initial" whileHover="hover" whileTap="tap">
      <Search className={cn("h-6 w-6", className)} />
    </motion.div>
  );
}

export function IconSettings({ className }: IconProps) {
  return (
    <motion.div variants={rotateVariants} initial="initial" whileHover="hover" whileTap="tap">
      <Settings className={cn("h-6 w-6", className)} />
    </motion.div>
  );
}

export function IconPlus({ className }: IconProps) {
  return (
    <motion.div variants={rotateVariants} initial="initial" whileHover="hover" whileTap="tap">
      <Plus className={cn("h-6 w-6", className)} />
    </motion.div>
  );
}

export function IconStar({ className }: IconProps) {
  return (
    <motion.div 
      initial={{ scale: 1, rotate: 0 }}
      whileHover={{ scale: 1.2, rotate: 144, color: "#eab308" }} // Yellow
      whileTap={{ scale: 0.9 }}
    >
      <Star className={cn("h-6 w-6", className)} />
    </motion.div>
  );
}

export function IconTrash({ className }: IconProps) {
  return (
    <motion.div 
      initial={{ rotate: 0 }}
      whileHover={{ 
        rotate: [0, -10, 10, -10, 10, 0],
        color: "#ef4444", // Red
        transition: { duration: 0.4 } 
      }}
    >
      <Trash2 className={cn("h-6 w-6", className)} />
    </motion.div>
  );
}

export function IconPencil({ className }: IconProps) {
  return (
    <motion.div variants={bounceVariants} initial="initial" whileHover="hover" whileTap="tap">
      <Pencil className={cn("h-6 w-6", className)} />
    </motion.div>
  );
}

// Stats / Chart
export function IconChart({ className }: IconProps) {
  return (
    <motion.div 
      initial={{ scaleY: 1 }}
      whileHover={{ scaleY: 1.1 }}
    >
      <ChartNoAxesColumn className={cn("h-6 w-6", className)} />
    </motion.div>
  );
}

// IO
export function IconDownload({ className }: IconProps) {
  return (
    <motion.div 
      initial={{ y: 0 }}
      whileHover={{ y: 2 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Download className={cn("h-6 w-6", className)} />
    </motion.div>
  );
}

export function IconUpload({ className }: IconProps) {
  return (
    <motion.div 
      initial={{ y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Upload className={cn("h-6 w-6", className)} />
    </motion.div>
  );
}

// Categories
export function IconLaptop({ className }: IconProps) { return <motion.div whileHover={{ scale: 1.1 }}><Laptop className={cn("h-6 w-6", className)} /></motion.div>; }
export function IconLibrary({ className }: IconProps) { return <motion.div whileHover={{ scale: 1.1 }}><Library className={cn("h-6 w-6", className)} /></motion.div>; }
export function IconBug({ className }: IconProps) { return <motion.div whileHover={{ rotate: [0, 5, -5, 5, -5, 0] }}><Bug className={cn("h-6 w-6", className)} /></motion.div>; }
export function IconFlask({ className }: IconProps) { return <motion.div whileHover={{ rotate: 15 }}><FlaskConical className={cn("h-6 w-6", className)} /></motion.div>; }
export function IconZap({ className }: IconProps) { return <motion.div whileHover={{ scale: 1.2 }}><Zap className={cn("h-6 w-6", className)} /></motion.div>; }
export function IconRocket({ className }: IconProps) { return <motion.div whileHover={{ x: 2, y: -2 }}><Rocket className={cn("h-6 w-6", className)} /></motion.div>; }
export function IconPalette({ className }: IconProps) { return <motion.div whileHover={{ rotate: 90 }}><Palette className={cn("h-6 w-6", className)} /></motion.div>; }
export function IconBrain({ className }: IconProps) { return <motion.div whileHover={{ scale: 1.1 }}><Brain className={cn("h-6 w-6", className)} /></motion.div>; }
export function IconBriefcase({ className }: IconProps) { return <motion.div whileHover={{ y: -2 }}><Briefcase className={cn("h-6 w-6", className)} /></motion.div>; }
export function IconFlame({ className }: IconProps) { return <motion.div whileHover={{ scale: 1.2, color: "#f97316" }}><Flame className={cn("h-6 w-6", className)} /></motion.div>; }

// Utilities
export function IconCheck({ className }: IconProps) { return <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}><Check className={cn("h-6 w-6", className)} /></motion.div>; }
export function IconX({ className }: IconProps) { return <motion.div whileHover={{ rotate: 90 }}><X className={cn("h-6 w-6", className)} /></motion.div>; }
export function IconLoader({ className }: IconProps) { return <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}><Loader2 className={cn("h-6 w-6", className)} /></motion.div>; }
export function IconArrowRight({ className }: IconProps) { return <motion.div whileHover={{ x: 4 }}><ArrowRight className={cn("h-6 w-6", className)} /></motion.div>; }

export function IconTag({ className }: IconProps) { 
  return (
    <motion.div whileHover={{ scale: 1.1, rotate: -10 }}>
      <Tag className={cn("h-6 w-6", className)} />
    </motion.div>
  ); 
}

export function IconSort({ className }: IconProps) { 
  return (
    <motion.div whileHover={{ scaleY: 1.2 }}>
      <ArrowUpDown className={cn("h-6 w-6", className)} />
    </motion.div>
  ); 
}

export function IconLightbulb({ className }: IconProps) { return <motion.div whileHover={{ scale: 1.2, color: "#eab308" }}><Lightbulb className={cn("h-6 w-6", className)} /></motion.div>; }
export function IconArrowLeft({ className }: IconProps) { return <motion.div whileHover={{ x: -4 }}><ArrowLeft className={cn("h-6 w-6", className)} /></motion.div>; }

