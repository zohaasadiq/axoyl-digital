import { NextRequest, NextResponse } from "next/server";
import { listSocialLinks, createSocialLink } from "@/lib/db/queries";

export async function GET() {
  try {
    const data = await listSocialLinks();
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const id = await createSocialLink(body);
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
