"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      closeButton={true}
      richColors={false} // We provide custom premium styling
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background/90 group-[.toaster]:backdrop-blur-xl group-[.toaster]:text-foreground group-[.toaster]:border-border/50 group-[.toaster]:shadow-2xl group-[.toaster]:cursor-pointer transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.98] font-sans data-[type=success]:border-success-500/50 data-[type=success]:bg-success-500/10 data-[type=success]:text-success-600 dark:data-[type=success]:text-success-400 data-[type=error]:border-destructive-500/50 data-[type=error]:bg-destructive-500/10 data-[type=error]:text-destructive-600 dark:data-[type=error]:text-destructive-400 data-[type=info]:border-primary-500/50 data-[type=info]:bg-primary-500/10 data-[type=info]:text-primary-600 dark:data-[type=info]:text-primary-400",
          description: "group-[.toast]:text-muted-foreground font-normal",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground font-medium rounded-lg",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground font-medium rounded-lg",
          closeButton: 
            "group-[.toast]:bg-background/50 group-[.toast]:border-border/50 group-[.toast]:text-muted-foreground hover:group-[.toast]:bg-destructive hover:group-[.toast]:text-destructive-foreground hover:group-[.toast]:border-destructive/50 transition-colors duration-200",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
