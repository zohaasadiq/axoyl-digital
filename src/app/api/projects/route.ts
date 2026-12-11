import { NextResponse } from "next/server";
import { listProjects } from "@/lib/db/queries";
import { CLIENT_CASE_STUDIES } from "@/lib/data";

export async function GET() {
  try {
    const data = await listProjects();
    if (data.length === 0) return NextResponse.json(CLIENT_CASE_STUDIES);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(CLIENT_CASE_STUDIES);
  }
}
