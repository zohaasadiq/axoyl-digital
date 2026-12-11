import { NextRequest, NextResponse } from "next/server";
import { getContactInfo, upsertContactInfo } from "@/lib/db/queries";
import { CONTACT_INFO_FALLBACK } from "@/lib/data";

export async function GET() {
  try {
    const data = await getContactInfo();
    return NextResponse.json(data ?? CONTACT_INFO_FALLBACK);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    await upsertContactInfo(body);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
