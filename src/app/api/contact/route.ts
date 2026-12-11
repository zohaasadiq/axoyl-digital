import { NextResponse } from "next/server";
import { getContactInfo } from "@/lib/db/queries";
import { CONTACT_INFO_FALLBACK } from "@/lib/data";

export async function GET() {
  try {
    const data = await getContactInfo();
    return NextResponse.json(data ?? CONTACT_INFO_FALLBACK);
  } catch {
    return NextResponse.json(CONTACT_INFO_FALLBACK);
  }
}
