import { auth } from "@/lib/auth";
import db from "@/lib/db";

/**
 * Helper to identify the user from either a session OR an API key
 * Used in API routes to support both dashboard and IDE access
 */
export async function getUserIdFromRequest(request: Request): Promise<string | null> {
  // 1. Try session (standard dashboard access)
  const session = await auth();
  if (session?.user?.id) {
    return session.user.id;
  }

  // 2. Try API Key (IDE extension access)
  const authHeader = request.headers.get("Authorization");
  if (authHeader?.toLowerCase().startsWith("bearer pc_")) {
    const apiKey = authHeader.substring(7).trim(); // Remove "Bearer " and whitespace
    
    if (!apiKey) return null;

    const user = await db.user.findUnique({
      where: { apiKey },
      select: { id: true },
    });

    return user?.id || null;
  }

  return null;
}
