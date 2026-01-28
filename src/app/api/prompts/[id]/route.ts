import { NextResponse } from "next/server";
import db from "@/lib/db";
import { auth } from "@/lib/auth";
import { z } from "zod";

const updatePromptSchema = z.object({
  title: z.string().min(1, "Title is required").max(255).optional(),
  content: z.string().min(1, "Content is required").optional(),
  description: z.string().optional(),
  categoryId: z.string().optional().nullable(),
  tags: z.array(z.string()).optional(),
  variables: z.array(z.object({
    name: z.string(),
    description: z.string().optional(),
    defaultValue: z.string().optional(),
  })).optional(),
});

// GET /api/prompts/[id] - Get a single prompt
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;

    const prompt = await db.prompt.findFirst({
      where: {
        id,
        userId: session.user.id,
        deletedAt: null,
      },
      include: {
        category: true,
      },
    });

    if (!prompt) {
      return NextResponse.json({ error: "Prompt not found" }, { status: 404 });
    }

    return NextResponse.json(prompt);
  } catch (error) {
    console.error("Error fetching prompt:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// PATCH /api/prompts/[id] - Update a prompt
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;
    const body = await request.json();

    // Check if prompt exists and belongs to user
    const existingPrompt = await db.prompt.findFirst({
      where: {
        id,
        userId: session.user.id,
        deletedAt: null,
      },
      select: { content: true },
    });

    if (!existingPrompt) {
      return NextResponse.json({ error: "Prompt not found" }, { status: 404 });
    }

    // Validate input
    const validation = updatePromptSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.errors[0].message },
        { status: 400 }
      );
    }

    const data = validation.data;
    const updateData: any = { ...data };
    
    // Stringify variables if provided
    if (data.variables) {
      updateData.variables = JSON.stringify(data.variables);
    }

    // Update prompt
    const prompt = await db.prompt.update({
      where: { id },
      data: updateData,
    });

    // Create a new version if content changed
    if (data.content && data.content !== existingPrompt.content) {
      const latestVersion = await db.version.findFirst({
        where: { promptId: id },
        orderBy: { versionNumber: "desc" },
        select: { versionNumber: true },
      });

      await db.version.create({
        data: {
          promptId: id,
          versionNumber: (latestVersion?.versionNumber || 0) + 1,
          content: data.content,
          changesSummary: "Updated via dashboard",
          createdById: session.user.id,
        },
      });
    }

    return NextResponse.json(prompt);
  } catch (error) {
    console.error("Error updating prompt:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// DELETE /api/prompts/[id] - Soft delete a prompt
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;

    // Check if prompt exists and belongs to user
    const existingPrompt = await db.prompt.findFirst({
      where: {
        id,
        userId: session.user.id,
        deletedAt: null,
      },
    });

    if (!existingPrompt) {
      return NextResponse.json({ error: "Prompt not found" }, { status: 404 });
    }

    // Soft delete
    await db.prompt.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return NextResponse.json({ message: "Prompt deleted successfully" });
  } catch (error) {
    console.error("Error deleting prompt:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
