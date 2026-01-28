import { NextResponse } from "next/server";
import db from "@/lib/db";
import { auth } from "@/lib/auth";
import { getUserIdFromRequest } from "@/lib/api-auth";
import { z } from "zod";

// Validation schemas
const createPromptSchema = z.object({
  title: z.string().min(1, "Title is required").max(255),
  content: z.string().min(1, "Content is required"),
  description: z.string().optional(),
  categoryId: z.string().optional().nullable(),
  tags: z.array(z.string()).optional().default([]),
  variables: z.array(z.object({
    name: z.string(),
    description: z.string().optional(),
    defaultValue: z.string().optional(),
  })).optional().default([]),
});

// GET /api/prompts - List all prompts for the current user
export async function GET(request: Request) {
  try {
    const userId = await getUserIdFromRequest(request);
    
    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const search = searchParams.get("search") || "";
    const categoryId = searchParams.get("categoryId");
    const favorite = searchParams.get("favorite") === "true";

    // Build where clause
    const where: Record<string, unknown> = {
      userId,
      deletedAt: null,
    };

    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { content: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    if (categoryId) {
      where.categoryId = categoryId;
    }

    if (favorite) {
      where.isFavorite = true;
    }

    // Get prompts with pagination
    const [prompts, total] = await Promise.all([
      db.prompt.findMany({
        where,
        include: {
          category: {
            select: { id: true, name: true, icon: true, color: true },
          },
        },
        orderBy: { updatedAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      db.prompt.count({ where }),
    ]);

    return NextResponse.json({
      prompts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching prompts:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST /api/prompts - Create a new prompt
export async function POST(request: Request) {
  try {
    const userId = await getUserIdFromRequest(request);
    
    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    
    // Validate input
    const validation = createPromptSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.errors[0].message },
        { status: 400 }
      );
    }

    const { title, content, description, categoryId, tags, variables } = validation.data;

    // Create prompt
    const prompt = await db.prompt.create({
      data: {
        userId,
        title,
        content,
        description,
        categoryId,
        tags,
        variables: JSON.stringify(variables),
      },
      include: {
        category: {
          select: { id: true, name: true, icon: true, color: true },
        },
      },
    });

    // Create initial version
    await db.version.create({
      data: {
        promptId: prompt.id,
        versionNumber: 1,
        content,
        changesSummary: "Initial version",
        createdById: userId,
      },
    });

    return NextResponse.json(prompt, { status: 201 });
  } catch (error) {
    console.error("Error creating prompt:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
