import { NextRequest } from "next/server";
import { buildSVG, svgToPng } from "@/lib/image";
import { generateDailyCaption } from "@/lib/caption";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const { caption } = generateDailyCaption(id);
  const footer = `#${id}`;
  const svg = buildSVG(id, caption, footer);
  const png = await svgToPng(svg);
  return new Response(png, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}

