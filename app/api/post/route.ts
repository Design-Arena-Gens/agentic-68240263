import { NextRequest } from "next/server";
import { generateDailyCaption, composeCaption } from "@/lib/caption";
import { baseUrl, createMediaContainer, publishContainer } from "@/lib/instagram";

export const dynamic = "force-dynamic";

function todayId(): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  return `${y}${m}${d}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const id: string = body?.id || todayId();
    const { caption, hashtags } = generateDailyCaption(id);
    const composed = composeCaption(caption, hashtags);
    const imageUrl: string =
      body?.imageUrl || `${baseUrl()}/api/image/${encodeURIComponent(id)}`;

    const container = await createMediaContainer({ imageUrl, caption: composed });
    const publish = await publishContainer(container.id);
    return Response.json(
      { ok: true, id, creation_id: container.id, published: Boolean(publish.id) },
      { status: 200 }
    );
  } catch (e: any) {
    return Response.json({ error: e?.message || "Failed to post" }, { status: 500 });
  }
}

