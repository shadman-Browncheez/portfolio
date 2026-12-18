import { cacheLife, cacheTag } from "next/cache";
import { profile } from "@/content/profile";
import snapshot from "@/content/github-snapshot.json";

/**
 * GitHub data for the portfolio.
 *
 * Runs on the server only. Results are cached for a few hours with
 * `use cache`, so the page stays static and fast while the numbers refresh.
 * GITHUB_TOKEN is optional: without it the public REST API is used
 * (60 requests an hour per IP) and the contribution calendar comes from a
 * public mirror. If anything fails, a snapshot captured on the date in
 * github-snapshot.json is shown instead, and the UI says so.
 */

export type Repo = {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  url: string;
  homepage: string | null;
  pushedAt: string | null;
  fork: boolean;
};

export type ContributionDay = { date: string; count: number; level: number };

export type GitHubData = {
  source: "live" | "snapshot";
  asOf: string;
  user: {
    login: string;
    publicRepos: number;
    followers: number;
    createdAt: string;
  };
  repos: Repo[];
  contributions: { total: number; days: ContributionDay[] } | null;
};

const API = "https://api.github.com";
const TIMEOUT_MS = 8000;

function apiHeaders(): HeadersInit {
  const token = process.env.GITHUB_TOKEN;
  return {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "portfolio-site",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function getJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: { ...apiHeaders(), ...(init?.headers ?? {}) },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) {
    throw new Error(`GitHub request failed: ${res.status} ${url}`);
  }
  return (await res.json()) as T;
}

type ApiUser = {
  login: string;
  public_repos: number;
  followers: number;
  created_at: string;
};

type ApiRepo = {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  homepage: string | null;
  pushed_at: string | null;
  fork: boolean;
  private: boolean;
};

function levelFor(count: number): number {
  if (count === 0) return 0;
  if (count < 3) return 1;
  if (count < 6) return 2;
  if (count < 10) return 3;
  return 4;
}

async function fetchContributions(
  login: string,
): Promise<GitHubData["contributions"]> {
  const token = process.env.GITHUB_TOKEN;

  if (token) {
    type GraphQLResponse = {
      data?: {
        user: {
          contributionsCollection: {
            contributionCalendar: {
              totalContributions: number;
              weeks: {
                contributionDays: { date: string; contributionCount: number }[];
              }[];
            };
          };
        } | null;
      };
    };
    const body = JSON.stringify({
      query: `query($login: String!) { user(login: $login) { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } } } } }`,
      variables: { login },
    });
    const json = await getJson<GraphQLResponse>(`${API}/graphql`, {
      method: "POST",
      body,
    });
    const calendar = json.data?.user?.contributionsCollection.contributionCalendar;
    if (!calendar) throw new Error("Contribution calendar missing");
    return {
      total: calendar.totalContributions,
      days: calendar.weeks.flatMap((w) =>
        w.contributionDays.map((d) => ({
          date: d.date,
          count: d.contributionCount,
          level: levelFor(d.contributionCount),
        })),
      ),
    };
  }

  // Public mirror of the contribution calendar (no token needed).
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(login)}?y=last`,
    { signal: AbortSignal.timeout(TIMEOUT_MS) },
  );
  if (!res.ok) throw new Error(`Contributions request failed: ${res.status}`);
  const json = (await res.json()) as {
    total: { lastYear: number };
    contributions: ContributionDay[];
  };
  return { total: json.total.lastYear, days: json.contributions };
}

function snapshotData(): GitHubData {
  return {
    source: "snapshot",
    asOf: snapshot.capturedAt,
    user: snapshot.user,
    repos: snapshot.repos,
    contributions: snapshot.contributions,
  };
}

export async function getGitHubData(): Promise<GitHubData> {
  "use cache";
  cacheLife("hours");
  cacheTag("github");

  const login = profile.githubUser;

  try {
    const [user, repos] = await Promise.all([
      getJson<ApiUser>(`${API}/users/${login}`),
      getJson<ApiRepo[]>(
        `${API}/users/${login}/repos?per_page=100&sort=pushed&type=owner`,
      ),
    ]);

    let contributions: GitHubData["contributions"];
    try {
      contributions = await fetchContributions(login);
    } catch (error) {
      console.warn("[github] contributions unavailable, using snapshot", error);
      contributions = snapshot.contributions;
    }

    return {
      source: "live",
      asOf: new Date().toISOString(),
      user: {
        login: user.login,
        publicRepos: user.public_repos,
        followers: user.followers,
        createdAt: user.created_at,
      },
      repos: repos
        .filter((r) => !r.private)
        .map((r) => ({
          name: r.name,
          description: r.description,
          language: r.language,
          stars: r.stargazers_count,
          forks: r.forks_count,
          url: r.html_url,
          homepage: r.homepage || null,
          pushedAt: r.pushed_at,
          fork: r.fork,
        })),
      contributions,
    };
  } catch (error) {
    console.warn("[github] live data unavailable, using snapshot", error);
    return snapshotData();
  }
}

/** Repo stats keyed by lower-cased repository name. */
export function indexRepos(repos: Repo[]): Map<string, Repo> {
  return new Map(repos.map((r) => [r.name.toLowerCase(), r]));
}

/** Count of repositories per primary language, largest first. */
export function languageBreakdown(repos: Repo[]) {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (!repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }
  const total = [...counts.values()].reduce((a, b) => a + b, 0);
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count, share: total ? count / total : 0 }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
