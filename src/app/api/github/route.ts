import { NextRequest, NextResponse } from "next/server";
import { crawlShikiGithub, type CrawledGithubPayload } from "@/lib/github-crawler";

const SERVER_CACHE_TTL_MS = 60 * 60 * 1000;

let cachedPayload: CrawledGithubPayload | null = null;
let cachedAt = 0;

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const forceRefresh = request.nextUrl.searchParams.get("refresh") === "1";
  const now = Date.now();

  if (!forceRefresh && cachedPayload && now - cachedAt < SERVER_CACHE_TTL_MS) {
    return NextResponse.json(cachedPayload, {
      headers: {
        "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
        "X-Github-Cache": "HIT",
      },
    });
  }

  const fresh = await crawlShikiGithub();
  if (fresh.source === "github-live" || !cachedPayload) {
    cachedPayload = fresh;
    cachedAt = now;
  }

  return NextResponse.json(cachedPayload, {
    headers: {
      "Cache-Control": forceRefresh
        ? "no-store, max-age=0"
        : "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
      "X-Github-Cache": forceRefresh ? "REFRESHED" : "MISS",
    },
  });
}
