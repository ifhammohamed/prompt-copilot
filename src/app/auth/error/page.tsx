import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const errorMessages: Record<string, { title: string; description: string }> = {
  Configuration: {
    title: "Server Configuration Error",
    description: "There is a problem with the server configuration. Please check that NEXTAUTH_SECRET is set and OAuth redirect URIs are correctly configured.",
  },
  AccessDenied: {
    title: "Access Denied",
    description: "You do not have permission to sign in.",
  },
  Verification: {
    title: "Verification Error",
    description: "The verification link may have expired or already been used.",
  },
  OAuthSignin: {
    title: "OAuth Sign-in Error",
    description: "Error starting the OAuth sign-in flow. Please try again.",
  },
  OAuthCallback: {
    title: "OAuth Callback Error",
    description: "Error during OAuth callback. The redirect URI may not be configured correctly.",
  },
  OAuthCreateAccount: {
    title: "Account Creation Error",
    description: "Could not create account with this OAuth provider.",
  },
  EmailCreateAccount: {
    title: "Account Creation Error",
    description: "Could not create account with this email.",
  },
  Callback: {
    title: "Callback Error",
    description: "Error during authentication callback.",
  },
  OAuthAccountNotLinked: {
    title: "Account Not Linked",
    description: "This email is already associated with another account. Sign in with the original provider.",
  },
  EmailSignin: {
    title: "Email Sign-in Error",
    description: "Could not send verification email. Please try again.",
  },
  CredentialsSignin: {
    title: "Sign-in Failed",
    description: "Invalid email or password. Please check your credentials.",
  },
  SessionRequired: {
    title: "Session Required",
    description: "Please sign in to access this page.",
  },
  Default: {
    title: "Authentication Error",
    description: "An error occurred during authentication. Please try again.",
  },
};

export default async function AuthErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const errorType = params.error || "Default";
  const error = errorMessages[errorType] || errorMessages.Default;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-red-950/20 px-4">
      <Card className="w-full max-w-md animate-fade-in">
        <CardHeader className="text-center">
          {/* Error Icon */}
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-red-500/20 text-3xl">
            ⚠️
          </div>
          <CardTitle className="text-2xl text-red-500">{error.title}</CardTitle>
          <CardDescription>{error.description}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {errorType === "Configuration" && (
            <div className="rounded-md bg-muted p-4 text-sm">
              <p className="font-medium mb-2">Troubleshooting Steps:</p>
              <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                <li>Check that <code className="bg-background px-1 rounded">NEXTAUTH_SECRET</code> is set in <code className="bg-background px-1 rounded">.env.local</code></li>
                <li>Verify OAuth redirect URI matches: <code className="bg-background px-1 rounded text-xs">http://localhost:3000/api/auth/callback/google</code></li>
                <li>Restart the dev server after changing env vars</li>
              </ol>
            </div>
          )}

          <div className="flex flex-col gap-3">
            <Link href="/auth/login">
              <Button className="w-full">Try Again</Button>
            </Link>
            <Link href="/">
              <Button variant="outline" className="w-full">
                Go Home
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
