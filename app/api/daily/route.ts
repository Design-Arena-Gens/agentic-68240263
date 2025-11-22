import { composeCaption, generateDailyCaption } from "@/lib/caption";
import { baseUrl, createMediaContainer, publishContainer } from "@/lib/instagram";

export const dynamic = "force-dynamic";

function todayId(): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  return `${y}${m}${d}`;
}

export async function GET() {
  try {
    const id = todayId();
    const { caption, hashtags } = generateDailyCaption(id);
    const composed = composeCaption(caption, hashtags);
    const imageUrl = `${baseUrl()}/api/image/${encodeURIComponent(id)}`;
    const container = await createMediaContainer({ imageUrl, caption: composed });
    const publish = await publishContainer(container.id);
    return Response.json(
      { ok: true, id, creation_id: container.id, published: Boolean(publish.id) },
      { status: 200 }
    );
  } catch (e: any) {
    return Response.json({ error: e?.message || "Failed daily post" }, { status: 500 });
  }
}

