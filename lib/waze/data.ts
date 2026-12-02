import { cacheLife, cacheTag } from "next/cache";
import { mapIrregularity, mapJam } from "@/lib/waze/map";
import type {
  FeedResult,
  WazeIrregularitiesResponse,
} from "@/lib/waze/types";

const FEED_TIMEOUT_MS = 15_000;

export async function getIrregularities(): Promise<FeedResult> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 120, expire: 600 });
  cacheTag("waze-irregularities");

  const feedUrl = process.env.IRREGULARITIES;

  if (!feedUrl) {
    return {
      ok: false,
      message: "A fonte de dados não está configurada no servidor.",
    };
  }

  try {
    const response = await fetch(feedUrl, {
      cache: "no-store",
      signal: AbortSignal.timeout(FEED_TIMEOUT_MS),
    });

    if (!response.ok) {
      return {
        ok: false,
        message: `A fonte do Waze respondeu com o status ${response.status}.`,
      };
    }

    const data = (await response.json()) as WazeIrregularitiesResponse;
    const irregularities = Array.isArray(data.irregularities)
      ? data.irregularities
      : [];
    const mapped =
      irregularities.length > 0
        ? irregularities.map(mapIrregularity)
        : (data.jams ?? []).map(mapJam);
    const items = mapped.filter((item) => item.severity >= 2);

    const updatedAt = Number(data.endTimeMillis);

    return {
      ok: true,
      items,
      updatedAt: Number.isFinite(updatedAt) ? updatedAt : Date.now(),
    };
  } catch (error) {
    console.error("[waze] falha ao buscar irregularidades", error);

    return {
      ok: false,
      message: "Não foi possível falar com a fonte de dados do Waze.",
    };
  }
}
