import { NextRequest, NextResponse } from "next/server";
import { listProjects, createProject } from "@/lib/db/queries";

export async function GET() {
  try {
    const data = await listProjects();
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    await createProject(body);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
