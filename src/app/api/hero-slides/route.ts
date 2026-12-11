import { NextResponse } from "next/server";
import { listHeroSlides } from "@/lib/db/queries";
import { HERO_SLIDES_FALLBACK } from "@/lib/data";

export async function GET() {
  try {
    const data = await listHeroSlides();
    const slides = data.length > 0 ? data : HERO_SLIDES_FALLBACK;
    return NextResponse.json(slides.map((s) => ({ type: s.type, src: s.url, caption: s.caption })));
  } catch {
    return NextResponse.json(
      HERO_SLIDES_FALLBACK.map((s) => ({ type: s.type, src: s.url, caption: s.caption }))
    );
  }
}
