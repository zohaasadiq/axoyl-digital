import { NextResponse } from "next/server";
import { listClientLogos } from "@/lib/db/queries";
import { CLIENT_LOGOS_FALLBACK } from "@/lib/data";

export async function GET() {
  try {
    const data = await listClientLogos();
    if (data.length === 0) return NextResponse.json(CLIENT_LOGOS_FALLBACK);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(CLIENT_LOGOS_FALLBACK);
  }
}
