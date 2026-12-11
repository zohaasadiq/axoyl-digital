import { NextResponse } from "next/server";
import { listTeamMembers } from "@/lib/db/queries";
import { EXACT_TEAM } from "@/lib/data";

export async function GET() {
  try {
    const data = await listTeamMembers();
    if (data.length === 0) return NextResponse.json(EXACT_TEAM);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(EXACT_TEAM);
  }
}
