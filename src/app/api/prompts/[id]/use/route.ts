import { NextResponse } from "next/server";
import db from "@/lib/db";
import { auth } from "@/lib/auth";

// POST /api/prompts/[id]/use - Increment usage count
export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;

    const prompt = await db.prompt.update({
      where: { 
        id,
        userId: session.user.id, // Security: Ensure it's the owner
      },
      data: {
        usageCount: {
          increment: 1,
        },
      },
    });

    return NextResponse.json({ success: true, usageCount: prompt.usageCount });
  } catch (error) {
    console.error("Error incrementing prompt usage:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
