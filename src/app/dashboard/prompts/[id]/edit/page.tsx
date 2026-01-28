"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/copy-button";
import { IconArrowLeft, IconLightbulb, IconTrash } from "@/components/icons/animated-icons";
import { Input } from "@/components/ui/input";
import { AlertModal } from "@/components/modals/alert-modal";
import { toast } from "sonner";

interface Category {
  id: string;
  name: string;
  icon?: string;
  color?: string;
}

export default function EditPromptPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [tags, setTags] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      try {
        const [promptRes, categoriesRes] = await Promise.all([
          fetch(`/api/prompts/${id}`),
          fetch("/api/categories"),
        ]);

        if (promptRes.ok) {
          const prompt = await promptRes.json();
          setTitle(prompt.title);
          setContent(prompt.content);
          setCategoryId(prompt.categoryId || "");
          setTags(prompt.tags.join(", "));
        } else {
          setError("Failed to fetch prompt");
        }

        if (categoriesRes.ok) {
          const data = await categoriesRes.json();
          setCategories(data);
        }
      } catch (err) {
        console.error("Failed to fetch data", err);
        setError("An error occurred while loading data");
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);

    const tagList = tags
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag !== "");

    try {
      const response = await fetch(`/api/prompts/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content,
          categoryId: categoryId || null,
          tags: tagList,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to update prompt");
      }

      toast.success("Prompt updated successfully");
      router.push("/dashboard/prompts");
      router.refresh();
    } catch (err: any) {
      toast.error(err.message || "Failed to update prompt");
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  // Delete State
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const confirmDelete = async () => {
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/prompts/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete prompt");
      }

      toast.success("Prompt deleted successfully");
      router.push("/dashboard/prompts");
      router.refresh();
    } catch (err: any) {
      toast.error(err.message || "Failed to delete prompt");
      setError(err.message);
      setIsDeleting(false);
      setShowDeleteDialog(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
       <AlertModal 
        isOpen={showDeleteDialog} 
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={confirmDelete}
        loading={isDeleting}
        title="Delete Prompt?"
        description="Are you sure you want to delete this prompt? This action cannot be undone."
      />

      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/prompts">
            <Button variant="ghost" size="icon">
              <IconArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Edit Prompt</h1>
            <p className="text-muted-foreground">
              Update your existing prompt template
            </p>
          </div>
        </div>
        <Button variant="destructive" size="sm" onClick={() => setShowDeleteDialog(true)} disabled={isSaving} className="gap-2">
          <IconTrash className="h-4 w-4" /> Delete
        </Button>
      </div>

      {/* Prompt Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Prompt Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Error Message */}
            {error && (
              <div className="rounded-md bg-red-500/10 p-3 text-sm text-red-500 border border-red-500/20">
                {error}
              </div>
            )}

            {/* Title */}
            <div className="space-y-2">
              <label
                htmlFor="title"
                className="text-sm font-medium leading-none"
              >
                Title <span className="text-red-500">*</span>
              </label>
              <Input
                id="title"
                placeholder="e.g., React Component Generator"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                disabled={isSaving}
              />
            </div>

            {/* Content */}
            <div className="space-y-2">
              <label
                htmlFor="content"
                className="text-sm font-medium leading-none"
              >
                Prompt Content <span className="text-red-500">*</span>
              </label>
              <textarea
                id="content"
                className="flex min-h-[200px] w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 font-mono"
                placeholder="Enter your prompt content here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                disabled={isSaving}
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label
                htmlFor="category"
                className="text-sm font-medium leading-none"
              >
                Category
              </label>
              <select
                id="category"
                className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                disabled={isSaving}
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.icon} {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Tags */}
            <div className="space-y-2">
              <label
                htmlFor="tags"
                className="text-sm font-medium leading-none"
              >
                Tags
              </label>
              <Input
                id="tags"
                placeholder="e.g., react, typescript (comma separated)"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                disabled={isSaving}
              />
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <Link href="/dashboard/prompts">
            <Button type="button" variant="outline" disabled={isSaving}>
              Cancel
            </Button>
          </Link>
          <Button type="submit" disabled={isSaving}>
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>

      {/* Tips */}
      <Card className="border-primary-500/20 bg-primary-500/5">
        <CardContent className="flex gap-4 p-4">
          <span className="text-2xl"><IconLightbulb className="h-6 w-6" /></span>
          <div>
            <h3 className="font-medium">Pro Tips</h3>
            <ul className="mt-1 text-sm text-muted-foreground">
              <li>• Be specific and clear in your prompt instructions</li>
              <li className="flex items-center gap-2">
                <span>• Use variables:</span>
                <code className="rounded bg-muted px-1 py-0.5 text-xs">{"{{name}}"}</code>
                <CopyButton value="{{name}}" className="h-4 w-4" />
              </li>
              <li>• Add relevant tags for easy searching</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
