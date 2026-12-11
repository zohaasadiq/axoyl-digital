import { NextResponse } from "next/server";
import { listSocialLinks } from "@/lib/db/queries";
import { SOCIAL_LINKS_FALLBACK } from "@/lib/data";

export async function GET() {
  try {
    const data = await listSocialLinks();
    if (data.length === 0) return NextResponse.json(SOCIAL_LINKS_FALLBACK);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(SOCIAL_LINKS_FALLBACK);
  }
}
