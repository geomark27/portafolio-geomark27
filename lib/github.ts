import type { Locale } from './i18n';
import { packages, type PackageView } from './packages';
import type { GitHubRepo } from './types';

const GITHUB_API_BASE = 'https://api.github.com';
const REVALIDATE_SECONDS = 3600;

async function githubGet<T>(path: string): Promise<T | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const headers: HeadersInit = { Accept: 'application/vnd.github+json' };
    const token = process.env.GITHUB_TOKEN;
    if (token) headers.Authorization = `Bearer ${token}`;

    const response = await fetch(`${GITHUB_API_BASE}${path}`, {
      headers,
      next: { revalidate: REVALIDATE_SECONDS },
      signal: controller.signal,
    });
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch (error) {
    console.error(`GitHub request failed: ${path}`, error);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

/** Public repositories of a user or organization, keyed by `owner/name` (lower case). */
async function fetchStarsByOwner(owner: string): Promise<Map<string, number>> {
  const repos = await githubGet<GitHubRepo[]>(`/users/${owner}/repos?per_page=100`);
  const stars = new Map<string, number>();
  for (const repo of repos ?? []) {
    stars.set(repo.full_name.toLowerCase(), repo.stargazers_count);
  }
  return stars;
}

async function fetchLatestReleaseTag(repo: string): Promise<string | null> {
  const release = await githubGet<{ tag_name?: string }>(`/repos/${repo}/releases/latest`);
  return release?.tag_name ?? null;
}

/**
 * Builds the project list for the page. Live data (stars, latest release) is
 * best effort: if GitHub is unreachable the curated fallbacks are used.
 */
export async function getPackages(locale: Locale = 'en'): Promise<PackageView[]> {
  const publicPackages = packages.filter((pkg) => !pkg.isPrivate);
  const owners = [...new Set(publicPackages.map((pkg) => pkg.repo.split('/')[0]))];
  const releaseRepos = publicPackages.filter((pkg) => pkg.showRelease).map((pkg) => pkg.repo);

  const [starMaps, releaseTags] = await Promise.all([
    Promise.all(owners.map(fetchStarsByOwner)),
    Promise.all(releaseRepos.map(fetchLatestReleaseTag)),
  ]);

  const stars = new Map<string, number>();
  starMaps.forEach((map) => map.forEach((value, key) => stars.set(key, value)));
  const releases = new Map(releaseRepos.map((repo, index) => [repo, releaseTags[index]]));

  return packages.map((pkg) => {
    const es = locale === 'es' ? pkg.es : undefined;
    const liveStars = stars.get(pkg.repo.toLowerCase());
    const tag = pkg.showRelease ? releases.get(pkg.repo) : null;
    const fixedStatus = es?.status ?? pkg.status;

    let status = fixedStatus ?? '';
    if (tag) status = `${tag}${es?.releaseSuffix ?? pkg.showRelease?.suffix ?? ''}`;
    else if (!fixedStatus) status = `★ ${liveStars ?? pkg.stars ?? 0}`;

    return {
      id: pkg.id,
      name: pkg.name,
      lang: pkg.lang,
      status,
      summary: es?.summary ?? pkg.summary,
      cmdLabel: es?.cmdLabel ?? pkg.cmdLabel,
      cmd: es?.cmd ?? pkg.cmd,
      tags: es?.tags ?? pkg.tags,
      url: pkg.isPrivate ? null : `https://github.com/${pkg.repo}`,
      meta: pkg.repo,
    };
  });
}
