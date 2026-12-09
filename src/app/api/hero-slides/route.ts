import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

const SLIDES_DIR = path.join(process.cwd(), "public", "images", "hero-carousel");
const IMAGE_EXTENSIONS = /\.(png|jpe?g|webp|avif|gif)$/i;
const VIDEO_EXTENSIONS = /\.(mp4|mov|webm)$/i;

// A few known abbreviations/brand names that don't title-case cleanly on their own.
const CAPTION_OVERRIDES: Record<string, string> = {
  nsg: "NSG",
  er: "ER Organics",
};

function captionFromFilename(filename: string): string {
  const base = filename.replace(/\.[^.]+$/, "");
  // Drop a trailing numeric suffix like "-1", "_02", " (1)".
  const withoutSuffix = base
    .replace(/\s*\(\d+\)\s*$/, "")
    .replace(/[-_]\d+$/, "")
    .trim();

  const key = withoutSuffix.toLowerCase();
  if (CAPTION_OVERRIDES[key]) return CAPTION_OVERRIDES[key];

  return withoutSuffix
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export async function GET() {
  if (!fs.existsSync(SLIDES_DIR)) {
    return NextResponse.json([]);
  }

  const files = fs
    .readdirSync(SLIDES_DIR)
    .filter((f) => IMAGE_EXTENSIONS.test(f) || VIDEO_EXTENSIONS.test(f))
    .sort();

  const slides = files.map((file) => ({
    type: VIDEO_EXTENSIONS.test(file) ? ("video" as const) : ("image" as const),
    src: `/images/hero-carousel/${file}`,
    caption: captionFromFilename(file),
  }));

  return NextResponse.json(slides);
}
