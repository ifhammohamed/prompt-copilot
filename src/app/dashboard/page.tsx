"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/copy-button";
import { 
  IconFileText, 
  IconFolder, 
  IconChart, 
  IconStar, 
  IconPlus, 
  IconDownload, 
  IconUpload, 
  IconSettings
} from "@/components/icons/animated-icons";

interface DashboardData {
  stats: {
    totalPrompts: number;
    totalCategories: number;
    totalFavorites: number;
    usageThisWeek: number;
  };
  recentPrompts: any[];
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const response = await fetch("/api/dashboard/stats");
        if (response.ok) {
          setData(await response.json());
        }
      } catch (err) {
        console.error("Failed to fetch dashboard stats", err);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  const stats = [
    { title: "Total Prompts", value: data?.stats.totalPrompts ?? 0, icon: <IconFileText className="h-6 w-6" />, label: "Saved Prompts" },
    { title: "Categories", value: data?.stats.totalCategories ?? 0, icon: <IconFolder className="h-6 w-6" />, label: "Organized" },
    { title: "Weekly Usage", value: data?.stats.usageThisWeek ?? 0, icon: <IconChart className="h-6 w-6" />, label: "Uses This Week" },
    { title: "Favorites", value: data?.stats.totalFavorites ?? 0, icon: <IconStar className="h-6 w-6" />, label: "Starred" },
  ];

  const quickActions = [
    { title: "New Prompt", href: "/dashboard/prompts/new", icon: <IconPlus className="h-6 w-6" /> },
    { title: "Import", href: "/dashboard/import", icon: <IconDownload className="h-6 w-6" /> },
    { title: "Export", href: "/dashboard/export", icon: <IconUpload className="h-6 w-6" /> },
    { title: "Settings", href: "/dashboard/settings", icon: <IconSettings className="h-6 w-6" /> },
  ];

  if (loading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome to Prompt Copilot. Start organizing your AI prompts.
          </p>
        </div>
        <Link href="/dashboard/prompts/new">
          <Button className="gap-2">
            <IconPlus className="h-4 w-4" /> New Prompt
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <span className="text-2xl">{stat.icon}</span>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="mb-4 text-xl font-semibold">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action) => (
            <Link key={action.title} href={action.href}>
              <Card className="cursor-pointer transition-all hover:border-primary-500/50 hover:shadow-lg">
                <CardContent className="flex items-center gap-4 p-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-500/10 text-2xl">
                    {action.icon}
                  </span>
                  <span className="font-medium">{action.title}</span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Prompts */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Recent Prompts</h2>
          <Link href="/dashboard/prompts">
            <Button variant="ghost" size="sm">
              View all →
            </Button>
          </Link>
        </div>
        
        {data?.recentPrompts && data.recentPrompts.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.recentPrompts.map((prompt) => (
              <Card key={prompt.id} className="group overflow-hidden transition-all hover:border-primary-500/50 hover:shadow-md">
                <CardHeader className="pb-2">
                  <CardTitle className="line-clamp-1 text-base font-semibold">
                    {prompt.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">
                    {prompt.content}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      {prompt.category && (
                        <span className="flex items-center gap-1">
                          {prompt.category.icon} {prompt.category.name}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span>Used {prompt.usageCount} times</span>
                      <CopyButton value={prompt.content} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <span className="mb-4 text-5xl opacity-20"><IconFileText className="h-16 w-16" /></span>
              <p className="mb-2 text-lg font-medium">No prompts yet</p>
              <p className="mb-4 text-sm text-muted-foreground">
                Create your first prompt to get started
              </p>
              <Link href="/dashboard/prompts/new">
                <Button>Create Prompt</Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Getting Started Guide */}
      <div>
        <h2 className="mb-4 text-xl font-semibold">Getting Started</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              step: "1",
              title: "Create Prompts",
              description: "Add your AI prompts with categories and tags",
              icon: "📝",
            },
            {
              step: "2",
              title: "Install Extension",
              description: "Use prompts directly in ChatGPT, Claude, and more",
              icon: "🔌",
            },
            {
              step: "3",
              title: "Sync Everywhere",
              description: "Access your prompts from any device",
              icon: "☁️",
            },
          ].map((item) => (
            <Card key={item.step}>
              <CardContent className="p-6">
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-500 text-sm font-bold text-white">
                    {item.step}
                  </span>
                  <span className="text-2xl">{item.icon}</span>
                </div>
                <h3 className="mb-1 font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
