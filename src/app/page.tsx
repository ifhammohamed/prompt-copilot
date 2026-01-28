import Link from "next/link";
import { IconFileText } from "@/components/icons/animated-icons";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-background via-background to-primary-950/20">
      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16 text-center animate-fade-in">
        {/* Logo/Icon */}
        <div className="mb-8 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 text-4xl shadow-lg glow-primary">
            <IconFileText className="h-10 w-10 text-white" />
          </div>
        </div>

        {/* Title */}
        <h1 className="mb-4 text-5xl font-bold tracking-tight text-foreground md:text-6xl">
          Prompt{" "}
          <span className="bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
            Copilot
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
          A comprehensive prompt management system for developers. Organize,
          search, and deploy AI prompts across browsers, IDEs, and web
          platforms.
        </p>

        {/* Feature Tags */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {[
            "Web Dashboard",
            "Browser Extension",
            "IDE Extensions",
            "Cloud Sync",
            "AI Integration",
          ].map((feature) => (
            <span
              key={feature}
              className="rounded-full border border-border bg-card/50 px-4 py-2 text-sm font-medium text-muted-foreground backdrop-blur-sm"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/dashboard"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-gradient-to-r from-primary-500 to-primary-600 px-8 text-base font-semibold text-white shadow-lg transition-all hover:from-primary-600 hover:to-primary-700 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          >
            Get Started
          </Link>
          <Link
            href="/auth/login"
            className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-card/50 px-8 text-base font-semibold text-foreground backdrop-blur-sm transition-all hover:bg-card hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          >
            Sign In
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            { label: "Prompts Managed", value: "∞" },
            { label: "Platforms Supported", value: "5+" },
            { label: "Cloud Sync", value: "Real-time" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-card/30 p-6 backdrop-blur-sm"
            >
              <div className="text-3xl font-bold text-primary-500">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-border py-6 text-center text-sm text-muted-foreground">
        <p>
          Prompt Copilot v1.0 • Built with Next.js 15, React 19, and TypeScript
        </p>
      </footer>
    </div>
  );
}
