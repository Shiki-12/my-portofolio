import { PORTFOLIO_DATA, type RepoItem } from "@/data/portfolio";
import { mergeWithFallbackMetadata, type CrawledGithubPayload } from "./github-crawler";

export const GITHUB_CACHE_KEY = "miku_porto_gh_cache_v7";
const GITHUB_CACHE_TTL_MS = 60 * 60 * 1000;

export interface ClientGithubState {
  source: "github-live" | "fallback";
  bio: string;
  featuredRepoNames: string[];
  repos: RepoItem[];
}

export function getFallbackGithubState(): ClientGithubState {
  const featured = PORTFOLIO_DATA.featuredRepoNames;
  return {
    source: "fallback",
    bio: PORTFOLIO_DATA.profile.description,
    featuredRepoNames: featured,
    repos: mergeWithFallbackMetadata(PORTFOLIO_DATA.fallbackProjects, featured),
  };
}

export function readClientGithubCache(): ClientGithubState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(GITHUB_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      timestamp?: number;
      source?: "github-live" | "fallback";
      bio?: string;
      featuredRepoNames?: string[];
      repos?: RepoItem[];
    };
    if (
      !parsed ||
      !Array.isArray(parsed.repos) ||
      parsed.repos.length === 0 ||
      typeof parsed.timestamp !== "number" ||
      Date.now() - parsed.timestamp >= GITHUB_CACHE_TTL_MS
    ) {
      return null;
    }
    const featured =
      Array.isArray(parsed.featuredRepoNames) && parsed.featuredRepoNames.length > 0
        ? parsed.featuredRepoNames
        : PORTFOLIO_DATA.featuredRepoNames;
    return {
      source: parsed.source || "github-live",
      bio: parsed.bio || PORTFOLIO_DATA.profile.description,
      featuredRepoNames: featured,
      repos: mergeWithFallbackMetadata(parsed.repos, featured),
    };
  } catch {
    return null;
  }
}

export async function loadClientGithubData(options?: {
  forceRefresh?: boolean;
}): Promise<ClientGithubState> {
  const forceRefresh = Boolean(options?.forceRefresh);

  if (!forceRefresh) {
    const cached = readClientGithubCache();
    if (cached) return cached;
  } else if (typeof window !== "undefined") {
    try {
      localStorage.removeItem(GITHUB_CACHE_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  try {
    const endpoint = forceRefresh ? "/api/github?refresh=1" : "/api/github";
    const res = await fetch(endpoint, {
      cache: forceRefresh ? "no-store" : "default",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = (await res.json()) as Partial<CrawledGithubPayload>;
    if (!json || !Array.isArray(json.repos) || json.repos.length === 0) {
      throw new Error("Invalid GitHub crawler payload");
    }

    const featured =
      Array.isArray(json.featuredRepoNames) && json.featuredRepoNames.length > 0
        ? json.featuredRepoNames
        : PORTFOLIO_DATA.featuredRepoNames;
    const mergedRepos = mergeWithFallbackMetadata(json.repos, featured);
    const result: ClientGithubState = {
      source: json.source === "github-live" ? "github-live" : "fallback",
      bio: json.bio || PORTFOLIO_DATA.profile.description,
      featuredRepoNames: featured,
      repos: mergedRepos,
    };

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(
          GITHUB_CACHE_KEY,
          JSON.stringify({
            timestamp: Date.now(),
            ...result,
          })
        );
      } catch {
        // Ignore storage quota errors
      }
    }

    return result;
  } catch {
    return getFallbackGithubState();
  }
}
