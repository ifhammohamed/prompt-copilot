"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/copy-button";
import { 
  IconPlus, 
  IconSearch, 
  IconSettings, 
  IconPencil, 
  IconTrash, 
  IconStar, 
  IconDownload,
  IconFileText,
  IconTag,
  IconSort
} from "@/components/icons/animated-icons";
import { Input } from "@/components/ui/input";
import { AlertModal } from "@/components/modals/alert-modal";
import { toast } from "sonner";

interface Prompt {
  id: string;
  title: string;
  content: string;
  description?: string;
  isFavorite: boolean;
  usageCount: number;
  updatedAt: string;
  category?: {
    id: string;
    name: string;
    icon?: string;
    color?: string;
  };
  tags: string[];
}

interface Category {
  id: string;
  name: string;
  icon?: string;
  color?: string;
  _count?: {
    prompts: number;
  };
}

export default function PromptsPage() {
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      try {
        const [promptsRes, categoriesRes] = await Promise.all([
          fetch(`/api/prompts?search=${search}${selectedCategory ? `&categoryId=${selectedCategory}` : ""}`),
          fetch("/api/categories"),
        ]);

        if (promptsRes.ok) {
          const data = await promptsRes.json();
          setPrompts(data.prompts);
        }

        if (categoriesRes.ok) {
          const data = await categoriesRes.json();
          setCategories(data);
        }
      } catch (err) {
        console.error("Failed to fetch data", err);
      } finally {
        setIsLoading(false);
      }
    }

    const timer = setTimeout(fetchData, 300);
    return () => clearTimeout(timer);
  }, [search, selectedCategory]);

  // Delete State
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const confirmDelete = async () => {
    if (!deleteId) return;
    
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/prompts/${deleteId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success("Prompt deleted successfully");
        setPrompts(prompts.filter(p => p.id !== deleteId));
        setDeleteId(null);
      } else {
         toast.error("Failed to delete prompt");
        // const data = await response.json();
      }
    } catch (err) {
      console.error("Delete failed", err);
      toast.error("An unexpected error occurred");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
       <AlertModal 
        isOpen={!!deleteId} 
        onClose={() => setDeleteId(null)}
        onConfirm={confirmDelete}
        loading={isDeleting}
        title="Delete Prompt?"
        description="This action cannot be undone. This prompt will be permanently removed from your library."
      />

      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Prompts</h1>
          <p className="text-muted-foreground">
            Manage and organize your AI prompts
          </p>
        </div>
        <Link href="/dashboard/prompts/new">
          <Button className="gap-2">
            <IconPlus className="h-4 w-4" /> New Prompt
          </Button>
        </Link>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          {/* <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-muted-foreground">
            <IconSearch className="h-4 w-4" />
          </span> */}
          <Input
            type="search"
            placeholder="Search prompts..."
            className="pl-12 h-8 text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {selectedCategory && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setSelectedCategory(null)}
              className="text-xs h-8"
            >
              Clear Filter ✕
            </Button>
          )}
          <Button variant="outline" size="sm" className="gap-2 h-8">
            <IconTag className="h-4 w-4" /> Tags
          </Button>
          <Button variant="outline" size="sm" className="gap-2 h-8">
            <IconSort className="h-4 w-4" /> Sort
          </Button>
        </div>
      </div>

      {/* Prompts List */}
      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="h-32 bg-muted/20" />
            </Card>
          ))}
        </div>
      ) : prompts.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {prompts.map((prompt) => (
            <Card key={prompt.id} className="group overflow-hidden transition-all hover:border-primary-500/50 hover:shadow-md">
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                <CardTitle className="line-clamp-1 text-base font-semibold">
                  {prompt.title}
                </CardTitle>
                <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                  <Link href={`/dashboard/prompts/${prompt.id}/edit`}>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:bg-transparent hover:text-primary-500">
                      <IconPencil className="h-4 w-4" />
                    </Button>
                  </Link>
                   <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-muted-foreground hover:bg-transparent hover:text-red-500"
                        onClick={() => setDeleteId(prompt.id)}
                      >
                        <IconTrash className="h-4 w-4" />
                      </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">
                  {prompt.content}
                </p>
                <div className="flex flex-wrap gap-2">
                  {prompt.category && (
                    <span 
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium`}
                      style={{ 
                        backgroundColor: `${prompt.category.color}20` || "#3b82f620",
                        color: prompt.category.color || "#3b82f6"
                      }}
                    >
                      {prompt.category.icon} {prompt.category.name}
                    </span>
                  )}
                  {prompt.tags.map(tag => (
                    <span key={tag} className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                      #{tag}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between text-[10px] text-muted-foreground italic">
                  <span>Updated {new Date(prompt.updatedAt).toLocaleDateString()}</span>
                  <div className="flex items-center gap-2">
                    <span>Used {prompt.usageCount} times</span>
                    <CopyButton value={prompt.content} className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <span className="mb-4 text-6xl opacity-20"><IconFileText className="h-20 w-20" /></span>
            <h2 className="mb-2 text-xl font-semibold">
              {search || selectedCategory ? "No prompts found" : "No prompts yet"}
            </h2>
            <p className="mb-6 max-w-md text-center text-muted-foreground">
              {search || selectedCategory 
                ? "Try adjusting your search or filters to find what you're looking for."
                : "Create your first prompt to start building your prompt library."}
            </p>
            {!search && !selectedCategory && (
              <div className="flex gap-3">
                <Link href="/dashboard/prompts/new">
                  <Button className="gap-2"><IconPlus className="h-4 w-4" /> Create Prompt</Button>
                </Link>
                <Button variant="outline" className="gap-2">
                  <IconDownload className="h-4 w-4" /> Import
                </Button>
              </div>
            )}
            {(search || selectedCategory) && (
              <Button variant="outline" onClick={() => { setSearch(""); setSelectedCategory(null); }}>
                Clear All
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Prompt Categories Quick View */}
      <div>
        <h2 className="mb-4 text-lg font-semibold">Browse by Category</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Card
              key={category.id}
              onClick={() => setSelectedCategory(category.id === selectedCategory ? null : category.id)}
              className={`cursor-pointer transition-all hover:border-primary-500/50 hover:shadow-md ${selectedCategory === category.id ? "border-primary-500 ring-1 ring-primary-500" : ""}`}
            >
              <CardContent className="flex items-center gap-3 p-4">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-xl text-white"
                  style={{ 
                    backgroundColor: (category.color || "#3b82f6") + "15",
                    color: category.color || "#3b82f6",
                    border: `1px solid ${(category.color || "#3b82f6")}30`
                  }}
                >
                  {category.icon}
                </span>
                <div>
                  <p className="font-medium">{category.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {category._count?.prompts || 0} prompts
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
