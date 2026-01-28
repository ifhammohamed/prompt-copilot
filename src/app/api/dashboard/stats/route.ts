import { NextResponse } from "next/server";
import db from "@/lib/db";
import { auth } from "@/lib/auth";

export async function GET() {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    // Fetch counts in parallel
    const [totalPrompts, totalCategories, totalFavorites, recentPrompts] = await Promise.all([
      db.prompt.count({ where: { userId, deletedAt: null } }),
      db.category.count({ where: { userId } }),
      db.prompt.count({ where: { userId, isFavorite: true, deletedAt: null } }),
      db.prompt.findMany({
        where: { userId, deletedAt: null },
        orderBy: { updatedAt: "desc" },
        take: 5,
        include: {
          category: {
            select: { name: true, icon: true, color: true },
          },
        },
      }),
    ]);

    // Calculate weekly usage (rough estimate for now based on updatedAt within 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const usageThisWeek = await db.prompt.aggregate({
      where: {
        userId,
        updatedAt: { gte: sevenDaysAgo },
        deletedAt: null,
      },
      _sum: {
        usageCount: true,
      },
    });

    return NextResponse.json({
      stats: {
        totalPrompts,
        totalCategories,
        totalFavorites,
        usageThisWeek: usageThisWeek._sum.usageCount || 0,
      },
      recentPrompts,
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
