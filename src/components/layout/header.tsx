"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-card/80 px-6 backdrop-blur-md">
      {/* Search */}
      <div className="flex-1">
        <div className="relative max-w-md">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            🔍
          </span>
          <Input
            type="search"
            placeholder="Search prompts..."
            className="pl-10"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        {/* Theme Toggle */}
        <Button variant="ghost" size="icon" className="rounded-lg">
          <span className="text-lg">🌙</span>
        </Button>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="rounded-lg">
          <span className="text-lg">🔔</span>
        </Button>

        {/* Profile */}
        <Button variant="ghost" size="icon" className="rounded-full">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-500 text-sm text-white">
            U
          </div>
        </Button>
      </div>
    </header>
  );
}
