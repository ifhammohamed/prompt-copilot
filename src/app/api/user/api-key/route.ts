import { NextResponse } from "next/server";
import db from "@/lib/db";
import { auth } from "@/lib/auth";

// Function to generate a random API key
function generateApiKey() {
  return `pc_${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
}

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await db.user.findUnique({
      where: { id: session.user.id },
      select: { apiKey: true },
    });

    return NextResponse.json({ apiKey: user?.apiKey });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const newApiKey = generateApiKey();

    await db.user.update({
      where: { id: session.user.id },
      data: { apiKey: newApiKey },
    });

    return NextResponse.json({ apiKey: newApiKey });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
