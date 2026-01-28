"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface UserProfile {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  preferences: any;
  createdAt: string;
}

export default function SettingsPage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Form state
  const [name, setName] = useState("");
  const [theme, setTheme] = useState("dark");
  const [defaultAI, setDefaultAI] = useState("chatgpt");

  // API Key state
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [isRegenerating, setIsRegenerating] = useState(false);

  useEffect(() => {
    async function fetchSettings() {
      try {
        const response = await fetch("/api/user/settings");
        if (response.ok) {
          const data = await response.json();
          setProfile(data);
          setName(data.name || "");
          setTheme(data.preferences?.theme || "dark");
          setDefaultAI(data.preferences?.defaultAI || "chatgpt");
        }
      } catch (err) {
        console.error("Failed to fetch settings", err);
      } finally {
        setIsLoading(false);
      }
    }

    async function fetchApiKey() {
      try {
        const response = await fetch("/api/user/api-key");
        if (response.ok) {
          const data = await response.json();
          setApiKey(data.apiKey);
        }
      } catch (err) {
        console.error("Failed to fetch API key", err);
      }
    }

    fetchSettings();
    fetchApiKey();
  }, []);

  const handleRegenerateKey = async () => {
    if (!confirm("Are you sure? This will invalidate your current API key.")) return;
    
    setIsRegenerating(true);
    try {
      const response = await fetch("/api/user/api-key", { method: "POST" });
      if (response.ok) {
        const data = await response.json();
        setApiKey(data.apiKey);
        setMessage({ type: "success", text: "API Key regenerated!" });
      }
    } catch (err) {
      setMessage({ type: "error", text: "Failed to regenerate API key" });
    } finally {
      setIsRegenerating(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage(null);

    try {
      const response = await fetch("/api/user/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          preferences: {
            theme,
            defaultAI,
          },
        }),
      });

      if (response.ok) {
        setMessage({ type: "success", text: "Settings saved successfully!" });
      } else {
        const data = await response.json();
        throw new Error(data.error || "Failed to save settings");
      }
    } catch (err: any) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setIsSaving(false);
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
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="grid gap-6">
        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>
              Update your personal information and profile picture
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted text-2xl">
                {profile?.image ? (
                  <img src={profile.image} alt="Avatar" className="rounded-full" />
                ) : (
                  profile?.name?.[0] || profile?.email[0].toUpperCase()
                )}
              </div>
              <Button variant="outline" size="sm">Change Avatar</Button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Display Name</label>
                  <Input 
                    placeholder="Enter your name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isSaving}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <Input 
                    value={profile?.email} 
                    disabled 
                    className="bg-muted text-muted-foreground"
                  />
                  <p className="text-[10px] text-muted-foreground italic">Email cannot be changed</p>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Extension Preferences */}
        <Card>
          <CardHeader>
            <CardTitle>Extension Preferences</CardTitle>
            <CardDescription>
              Customize how the Prompt Copilot extension behaves
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Preferred AI Platform</label>
                <select
                  className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                  value={defaultAI}
                  onChange={(e) => setDefaultAI(e.target.value)}
                  disabled={isSaving}
                >
                  <option value="chatgpt">ChatGPT</option>
                  <option value="claude">Claude</option>
                  <option value="gemini">Gemini</option>
                  <option value="perplexity">Perplexity</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Theme</label>
                <select
                  className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  disabled={isSaving}
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="system">System</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* API Keys */}
        <Card>
          <CardHeader>
            <CardTitle>API Keys</CardTitle>
            <CardDescription>
              Use these keys to authenticate with Prompt Copilot from IDE extensions (VS Code, etc.)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Your API Key</label>
              {apiKey ? (
                <div className="flex gap-2">
                  <Input 
                    value={apiKey} 
                    readOnly 
                    className="font-mono text-xs bg-muted/50" 
                  />
                  <Button variant="outline" size="sm" onClick={() => copyToClipboard(apiKey)}>Copy</Button>
                  <Button variant="ghost" size="sm" className="text-xs text-muted-foreground" onClick={handleRegenerateKey} disabled={isRegenerating}>
                    {isRegenerating ? "Regenerating..." : "Regenerate"}
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col items-start gap-3">
                  <p className="text-sm text-muted-foreground bg-muted p-2 rounded-md w-full italic">
                    No active API key. Generate one to use IDE extensions.
                  </p>
                  <Button size="sm" onClick={handleRegenerateKey} disabled={isRegenerating}>
                    {isRegenerating ? "Generating..." : "Generate API Key"}
                  </Button>
                </div>
              )}
              <p className="text-[10px] text-muted-foreground italic">
                Keep your API key secret. It provides full access to your prompts.
              </p>
            </div>
          </CardContent>
        </Card>
        {/* Security & Danger Zone */}
        <Card className="border-red-500/20">
          <CardHeader>
            <CardTitle className="text-red-500">Danger Zone</CardTitle>
            <CardDescription>
              Actions that are permanent and cannot be undone
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-between py-4">
            <div>
              <p className="text-sm font-medium">Delete Account</p>
              <p className="text-xs text-muted-foreground">This will permanently delete your account and all your prompts.</p>
            </div>
            <Button variant="destructive" size="sm">Permanently Delete</Button>
          </CardContent>
        </Card>

        {/* Save Footer */}
        <div className="flex items-center justify-between rounded-lg border bg-card p-4 shadow-sm">
          <div>
            {message && (
              <p className={`text-sm ${message.type === "success" ? "text-green-500" : "text-red-500"}`}>
                {message.type === "success" ? "✅" : "❌"} {message.text}
              </p>
            )}
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm" onClick={() => window.location.reload()}>Discard</Button>
            <Button size="sm" onClick={handleSave} disabled={isSaving}>
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
