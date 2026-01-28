import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import db from "@/lib/db";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate input
    const validation = registerSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.errors[0].message },
        { status: 400 }
      );
    }

    const { name, email, password } = validation.data;

    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 409 }
      );
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12);

    // Create user
    const user = await db.user.create({
      data: {
        email,
        displayName: name,
        passwordHash,
      },
    });

    // Create default categories for the user
    const defaultCategories = [
      { name: "Coding & Development", icon: "💻", color: "#3b82f6" },
      { name: "Bug Fixing", icon: "🐛", color: "#ef4444" },
      { name: "Documentation", icon: "📚", color: "#22c55e" },
      { name: "Testing", icon: "🧪", color: "#a855f7" },
      { name: "Performance", icon: "⚡", color: "#eab308" },
      { name: "Code Review", icon: "👀", color: "#ec4899" },
      { name: "DevOps & CI/CD", icon: "🚀", color: "#06b6d4" },
      { name: "Data & SQL", icon: "📊", color: "#f97316" },
    ];

    await db.category.createMany({
      data: defaultCategories.map((cat, index) => ({
        userId: user.id,
        name: cat.name,
        icon: cat.icon,
        color: cat.color,
        sortOrder: index,
      })),
    });

    return NextResponse.json(
      { message: "User created successfully", userId: user.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
