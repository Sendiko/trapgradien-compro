import { cacheLife } from "next/cache";

const GITHUB_OWNER = "Sendiko";
const GITHUB_REPO = "TrapGradienMobile";
const LATEST_RELEASE_URL = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest`;

interface GitHubReleaseAsset {
  name: string;
  size: number;
  digest?: string | null;
  browser_download_url: string;
}

interface GitHubReleaseResponse {
  tag_name: string;
  name: string | null;
  published_at: string | null;
  html_url: string;
  body: string | null;
  assets: GitHubReleaseAsset[];
}

export interface ReleaseInfo {
  version: string;
  tag: string;
  apkName: string;
  apkSize: string;
  publishedAt: string;
  releaseUrl: string;
  downloadUrl: string;
  sha256: string | null;
  body: string | null;
}

export const FALLBACK_RELEASE: ReleaseInfo = {
  version: "v1.0.0",
  tag: "1.0.0",
  apkName: "trapgradien-mobile.apk",
  apkSize: "22.1 MB",
  publishedAt: "Nov 29, 2026",
  releaseUrl: `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/releases/tag/1.0.0`,
  downloadUrl: `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/releases/download/1.0.0/trapgradien-mobile.apk`,
  sha256: "30888cf7b51d5bc7dc99c28274d5011f93a48ae3d868839c5209c24643362423",
  body: "First release of TrapGradien Mobile! Monitor IoT Devices and data right on your hands!",
};

function formatVersion(tagName: string): string {
  const trimmed = tagName.trim();
  return trimmed.startsWith("v") ? trimmed : `v${trimmed}`;
}

function formatMegabytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return FALLBACK_RELEASE.apkSize;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatReleaseDate(isoDate: string | null): string {
  if (!isoDate) {
    return FALLBACK_RELEASE.publishedAt;
  }
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return FALLBACK_RELEASE.publishedAt;
  }
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

/**
 * Fetches and caches the latest TrapGradien Android release metadata from GitHub Releases.
 * Falls back to the last known release metadata if GitHub is unreachable or rate-limited.
 */
export async function getLatestRelease(): Promise<ReleaseInfo> {
  "use cache";
  cacheLife("hours");

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "trapgradien-compro",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const response = await fetch(LATEST_RELEASE_URL, { headers });
    if (!response.ok) {
      return FALLBACK_RELEASE;
    }

    const data = (await response.json()) as GitHubReleaseResponse;
    if (!data.tag_name || !data.html_url) {
      return FALLBACK_RELEASE;
    }

    const version = formatVersion(data.tag_name);
    const apkAsset =
      data.assets.find((asset) => asset.name.toLowerCase().endsWith(".apk")) ??
      data.assets[0];

    const sha256 = apkAsset?.digest
      ? apkAsset.digest.replace(/^sha256:/i, "")
      : null;

    return {
      version,
      tag: data.tag_name,
      apkName: apkAsset?.name ?? `trapgradien-${version}.apk`,
      apkSize: apkAsset ? formatMegabytes(apkAsset.size) : FALLBACK_RELEASE.apkSize,
      publishedAt: formatReleaseDate(data.published_at),
      releaseUrl: data.html_url,
      downloadUrl: apkAsset?.browser_download_url ?? data.html_url,
      sha256,
      body: data.body?.trim() || null,
    };
  } catch {
    return FALLBACK_RELEASE;
  }
}
