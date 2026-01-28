"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  IconFolder, IconLaptop, IconLibrary, IconBug, IconFlask, 
  IconZap, IconRocket, IconChart, IconPalette, IconBrain, 
  IconBriefcase, IconFlame, IconTrash 
} from "@/components/icons/animated-icons";
import { AlertModal } from "@/components/modals/alert-modal";
import { toast } from "sonner";

interface Category {
  id: string;
  name: string;
  icon?: string;
  color?: string;
  description?: string;
  _count?: {
    prompts: number;
  };
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // New Category Form State
  const [newName, setNewName] = useState("");
  const [newIcon, setNewIcon] = useState("📁");
  const [newColor, setNewColor] = useState("#3b82f6");

  const getCategoryIcon = (icon: string) => {
    switch(icon) {
      case "📁": return <IconFolder className="h-6 w-6" />;
      case "💻": return <IconLaptop className="h-6 w-6" />;
      case "📚": return <IconLibrary className="h-6 w-6" />;
      case "🐛": return <IconBug className="h-6 w-6" />;
      case "🧪": return <IconFlask className="h-6 w-6" />;
      case "⚡": return <IconZap className="h-6 w-6" />;
      case "🚀": return <IconRocket className="h-6 w-6" />;
      case "📊": return <IconChart className="h-6 w-6" />;
      case "🎨": return <IconPalette className="h-6 w-6" />;
      case "🧠": return <IconBrain className="h-6 w-6" />;
      case "💼": return <IconBriefcase className="h-6 w-6" />;
      case "🔥": return <IconFlame className="h-6 w-6" />;
      default: return <IconFolder className="h-6 w-6" />;
    }
  };



  useEffect(() => {
    fetchCategories();
  }, []);

  async function fetchCategories() {
    setIsLoading(true);
    try {
      const response = await fetch("/api/categories");
      if (response.ok) {
        const data = await response.json();
        setCategories(data);
      }
    } catch (err) {
      console.error("Failed to fetch categories", err);
    } finally {
      setIsLoading(false);
    }
  }

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    setIsSaving(true);
    setError(null);

    try {
      const response = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newName,
          icon: newIcon,
          color: newColor,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to create category");
      }

      toast.success("Category created successfully");
      setNewName("");
      setNewIcon("📁");
      setNewColor("#3b82f6");
      fetchCategories();
    } catch (err: any) {
      toast.error(err.message || "Failed to create category");
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  // Delete State
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const confirmDelete = async () => {
    if (!deleteId) return;
    
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/categories/${deleteId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success("Category deleted successfully");
        setCategories(categories.filter(c => c.id !== deleteId));
        setDeleteId(null);
      } else {
        const data = await response.json();
        const msg = data.error || "Failed to delete category";
        toast.error(msg);
        setError(msg);
      }
    } catch (err) {
      console.error("Delete failed", err);
      toast.error("An unexpected error occurred");
      setError("An unexpected error occurred");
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
        title="Delete Category?"
        description="Every prompt in this category will be moved to 'Uncategorized'. This action cannot be undone."
      />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Categories</h1>
          <p className="text-muted-foreground">
            Organize your prompts by topics or projects
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Category List */}
        <div className="lg:col-span-2 space-y-4">
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <Card key={i} className="animate-pulse h-20" />
              ))}
            </div>
          ) : categories.length > 0 ? (
            categories.map((category) => (
              <Card key={category.id} className="group overflow-hidden transition-all hover:border-primary-500/50 hover:shadow-md">
                <CardContent className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-4">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl transition-transform group-hover:scale-110 duration-300"
                      style={{ 
                        backgroundColor: (category.color || "#3b82f6") + "15", // ~8% opacity for subtle look
                        color: category.color || "#3b82f6",
                        border: `1px solid ${(category.color || "#3b82f6")}30`
                      }}
                    >
                      {getCategoryIcon(category.icon || "📁")}
                    </span>
                    <div>
                      <h3 className="font-semibold">{category.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        {category._count?.prompts || 0} prompts
                      </p>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-muted-foreground hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => setDeleteId(category.id)}
                  >
                    <IconTrash className="h-5 w-5" />
                  </Button>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <span className="mb-2 text-4xl opacity-50"><IconFolder className="h-12 w-12" /></span>
                <p className="text-muted-foreground">No categories yet</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Add Category Form */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Create New Category</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddCategory} className="space-y-4">
                {error && (
                  <div className="rounded-md bg-red-500/10 p-2 text-xs text-red-500 border border-red-500/20">
                    {error}
                  </div>
                )}
                
                <div className="space-y-2">
                  <label className="text-xs font-medium uppercase text-muted-foreground">Name</label>
                  <Input 
                    placeholder="e.g. Work Prompts" 
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    required
                    disabled={isSaving}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-medium uppercase text-muted-foreground">Icon</label>
                    <select
                      className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                      value={newIcon}
                      onChange={(e) => setNewIcon(e.target.value)}
                      disabled={isSaving}
                    >
                      {["📁", "💻", "📚", "🐛", "🧪", "⚡", "🚀", "📊", "🎨", "🧠", "💼", "🔥"].map(icon => (
                        <option key={icon} value={icon}>{icon}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-medium uppercase text-muted-foreground">Color</label>
                    <Input 
                      type="color" 
                      className="h-10 p-1"
                      value={newColor}
                      onChange={(e) => setNewColor(e.target.value)}
                      disabled={isSaving}
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full" disabled={isSaving}>
                  {isSaving ? "Creating..." : "Create Category"}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="bg-muted/50 border-none">
            <CardContent className="p-4 text-xs text-muted-foreground">
              <p>Categories help you find prompts faster in the browser extension and dashboard.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
