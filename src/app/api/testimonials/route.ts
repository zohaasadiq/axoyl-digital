import { NextResponse } from "next/server";
import { listTestimonials } from "@/lib/db/queries";
import { EXACT_TESTIMONIALS } from "@/lib/data";

export async function GET() {
  try {
    const data = await listTestimonials();
    if (data.length === 0) return NextResponse.json(EXACT_TESTIMONIALS);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(EXACT_TESTIMONIALS);
  }
}
