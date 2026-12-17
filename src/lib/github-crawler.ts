import { PORTFOLIO_DATA, type RepoItem } from "@/data/portfolio";

export interface CrawledGithubPayload {
  source: "github-live" | "fallback";
  fetchedAt: string;
  username: string;
  bio: string;
  featuredRepoNames: string[];
  repos: RepoItem[];
}

interface PinnedParsed {
  fullName: string;
  name: string;
  description: string;
  language: string | null;
  stars: number;
}

const REQUEST_HEADERS = {
  "User-Agent": "fatargz-portfolio-crawler/1.0 (+https://fatargz.my.id)",
  Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
};

function decodeHtml(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;|&#x27;/g, "'")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchWithTimeout(url: string, init: RequestInit = {}, timeoutMs = 8000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal, cache: "no-store" });
  } finally {
    clearTimeout(timer);
  }
}

function parseProfileAndPinned(html: string): { bio: string; pinned: PinnedParsed[] } {
  const bioMatch =
    html.match(/data-bio-text="([^"]*)"/) ||
    html.match(/class="p-note user-profile-bio[^"]*"[^>]*>([\s\S]*?)<\/div>/);
  const bio = bioMatch ? decodeHtml(bioMatch[1]) : "";

  const blocks = html.split("pinned-item-list-item");
  const pinned: PinnedParsed[] = [];
  for (let i = 1; i < blocks.length; i += 1) {
    const b = blocks[i];
    const hrefMatch = b.match(/href="\/([^"\s]+\/[^"\s?#]+)"/);
    if (!hrefMatch) continue;
    const fullName = hrefMatch[1].trim();
    const name = fullName.split("/")[1];
    if (!name) continue;
    const descMatch = b.match(/pinned-item-desc[^>]*>([\s\S]*?)<\/p>/);
    const langMatch = b.match(/itemprop="programmingLanguage">([^<]+)<\/span>/);
    const starMatch = b.match(/stargazers"[^>]*>([\s\S]*?)<\/a>/);
    const stars = starMatch ? parseInt(decodeHtml(starMatch[1]).replace(/[^0-9]/g, "") || "0", 10) : 0;
    pinned.push({
      fullName,
      name,
      description: descMatch ? decodeHtml(descMatch[1]) : "",
      language: langMatch ? decodeHtml(langMatch[1]) : null,
      stars: Number.isFinite(stars) ? stars : 0,
    });
  }
  return { bio, pinned };
}

function parseRepoTabPage(html: string, username: string): { repos: RepoItem[]; hasNext: boolean } {
  const blocks = html.split('<li class="col-12 d-flex');
  const repos: RepoItem[] = [];
  for (let i = 1; i < blocks.length; i += 1) {
    const b = blocks[i];
    if (/Forked from/i.test(b)) continue;
    const nameMatch =
      b.match(/itemprop="name codeRepository"[^>]*>\s*([^<\s]+)/) ||
      b.match(new RegExp(`href="/${username}/([^"/?#]+)"`, "i"));
    const name = nameMatch ? nameMatch[1].trim() : null;
    if (!name) continue;

    const descM = b.match(/itemprop="description"[^>]*>([\s\S]*?)<\/p>/);
    const langM = b.match(/itemprop="programmingLanguage">([^<]+)<\/span>/);
    const starM = b.match(/href="\/[^"]+\/stargazers"[^>]*>([\s\S]*?)<\/a>/);
    const timeM = b.match(/<relative-time[^>]*datetime="([^"]+)"/);
    const stars = starM ? parseInt(decodeHtml(starMatchText(starM[1])) || "0", 10) : 0;

    repos.push({
      name,
      description: descM ? decodeHtml(descM[1]) : null,
      language: langM ? decodeHtml(langM[1]) : null,
      stargazers_count: Number.isFinite(stars) ? stars : 0,
      updated_at: timeM ? timeM[1] : "",
      html_url: `https://github.com/${username}/${name}`,
      homepage: null,
      fork: false,
    });
  }
  const hasNext = /class="next_page"/.test(html) || />Next<\/a>/.test(html);
  return { repos, hasNext };
}

function starMatchText(raw: string): string {
  return raw.replace(/[^0-9]/g, "");
}

async function fetchRepoFullDescription(fullName: string): Promise<string | null> {
  try {
    const res = await fetchWithTimeout(`https://github.com/${fullName}`, { headers: REQUEST_HEADERS }, 5000);
    if (!res.ok) return null;
    const html = await res.text();
    const metaDesc = html.match(/<meta name="description" content="([^"]+)"/);
    if (!metaDesc) return null;
    const decoded = decodeHtml(metaDesc[1]);
    if (decoded.startsWith(`Contribute to ${fullName}`)) return "";
    const suffix = ` - ${fullName}`;
    return decoded.endsWith(suffix) ? decoded.slice(0, -suffix.length).trim() : decoded;
  } catch {
    return null;
  }
}

export function mergeWithFallbackMetadata(
  rawRepos: RepoItem[],
  featuredNames: string[]
): RepoItem[] {
  const fallbackByName = new Map(PORTFOLIO_DATA.fallbackProjects.map((fb) => [fb.name, fb]));
  const clean: RepoItem[] = rawRepos
    .filter((r) => !r.fork)
    .map((r) => {
      const fb = fallbackByName.get(r.name);
      return {
        ...r,
        description:
          fb?.preferFallbackDescription && fb.description
            ? fb.description
            : r.description && !r.description.endsWith("…")
              ? r.description
              : fb?.description || r.description,
        homepage: r.homepage || fb?.homepage || null,
        techTags: r.techTags || fb?.techTags,
        screenshot: r.screenshot || fb?.screenshot,
      };
    });

  const existingNames = new Set(clean.map((r) => r.name));
  PORTFOLIO_DATA.fallbackProjects.forEach((fb) => {
    if (!existingNames.has(fb.name) && featuredNames.includes(fb.name)) {
      clean.push({ ...fb, homepage: fb.homepage ?? null });
    }
  });
  return clean;
}

export async function crawlShikiGithub(
  username = PORTFOLIO_DATA.profile.githubUsername
): Promise<CrawledGithubPayload> {
  try {
    const profileRes = await fetchWithTimeout(
      `https://github.com/${encodeURIComponent(username)}`,
      { headers: REQUEST_HEADERS }
    );
    if (!profileRes.ok) {
      throw new Error(`GitHub profile HTTP ${profileRes.status}`);
    }
    const profileHtml = await profileRes.text();
    const { bio, pinned } = parseProfileAndPinned(profileHtml);

    const crawledRepos: RepoItem[] = [];
    for (let page = 1; page <= 4; page += 1) {
      const tabUrl = `https://github.com/${encodeURIComponent(username)}?tab=repositories&page=${page}`;
      const tabRes = await fetchWithTimeout(tabUrl, { headers: REQUEST_HEADERS });
      if (!tabRes.ok) break;
      const tabHtml = await tabRes.text();
      const { repos, hasNext } = parseRepoTabPage(tabHtml, username);
      crawledRepos.push(...repos);
      if (!hasNext || repos.length === 0) break;
    }

    // Best-effort REST API enrichment (optional; never breaks if rate-limited)
    const apiHeaders: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "fatargz-portfolio-crawler/1.0",
    };
    if (process.env.GITHUB_TOKEN) {
      apiHeaders.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
    const apiMap = new Map<string, RepoItem>();
    try {
      const apiRes = await fetchWithTimeout(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
        { headers: apiHeaders },
        4500
      );
      if (apiRes.ok) {
        const json = (await apiRes.json()) as RepoItem[];
        if (Array.isArray(json)) {
          json.filter((r) => !r.fork).forEach((r) => apiMap.set(r.name, r));
        }
      }
    } catch {
      // Rate-limit safe: HTML crawl still succeeds
    }

    const repoMap = new Map<string, RepoItem>();
    for (const r of crawledRepos) {
      const apiItem = apiMap.get(r.name);
      repoMap.set(r.name, {
        ...r,
        description: apiItem?.description ?? r.description,
        homepage: apiItem?.homepage ?? r.homepage,
        updated_at: apiItem?.updated_at ?? r.updated_at,
        stargazers_count: apiItem?.stargazers_count ?? r.stargazers_count,
        language: apiItem?.language ?? r.language,
      });
    }
    // Include any API non-fork repos missed by pagination
    apiMap.forEach((apiItem, name) => {
      if (!repoMap.has(name)) repoMap.set(name, { ...apiItem, fork: false });
    });

    // Ensure external pinned repos (e.g. japanese-club25/e-learning.jc) & full descriptions are present
    const featuredRepoNames = pinned.length
      ? pinned.map((p) => p.name)
      : PORTFOLIO_DATA.featuredRepoNames;

    await Promise.all(
      pinned.map(async (p) => {
        const current = repoMap.get(p.name);
        const needsFullDesc =
          !current || !current.description || current.description.endsWith("…");
        let fullDesc: string | null = current?.description || p.description || null;
        if (needsFullDesc) {
          const fetched = await fetchRepoFullDescription(p.fullName);
          if (fetched !== null && fetched !== "") {
            fullDesc = fetched;
          }
        }
        if (!current) {
          repoMap.set(p.name, {
            name: p.name,
            description: fullDesc,
            language: p.language,
            stargazers_count: p.stars,
            updated_at: "",
            html_url: `https://github.com/${p.fullName}`,
            homepage: null,
            fork: false,
          });
        } else if (fullDesc) {
          current.description = fullDesc;
        }
      })
    );

    const combined = mergeWithFallbackMetadata(Array.from(repoMap.values()), featuredRepoNames);
    if (combined.length === 0) {
      throw new Error("Zero repos parsed from GitHub");
    }

    return {
      source: "github-live",
      fetchedAt: new Date().toISOString(),
      username,
      bio: bio || PORTFOLIO_DATA.profile.description,
      featuredRepoNames,
      repos: combined,
    };
  } catch {
    return {
      source: "fallback",
      fetchedAt: new Date().toISOString(),
      username,
      bio: PORTFOLIO_DATA.profile.description,
      featuredRepoNames: PORTFOLIO_DATA.featuredRepoNames,
      repos: mergeWithFallbackMetadata(
        PORTFOLIO_DATA.fallbackProjects,
        PORTFOLIO_DATA.featuredRepoNames
      ),
    };
  }
}
