import { NextRequest, NextResponse } from "next/server";
import { simulateGeneration } from "@/lib/generator";

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    const id = Date.now().toString();
    simulateGeneration(id, prompt);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
