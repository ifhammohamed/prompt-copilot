import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prompt Copilot",
  description:
    "A comprehensive prompt management system for developers. Organize, search, and deploy AI prompts across browsers, IDEs, and web platforms.",
  keywords: [
    "prompt management",
    "AI prompts",
    "ChatGPT",
    "Claude",
    "developer tools",
  ],
  authors: [{ name: "Prompt Copilot Team" }],
  openGraph: {
    title: "Prompt Copilot",
    description:
      "Organize, search, and deploy AI prompts across browsers, IDEs, and web platforms.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}

