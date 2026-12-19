export const APP_VERSION = "0.2.1"
export const GITHUB_REPO = "CrimsonLabDev/ErosVault"

export function parseVersion(text: string): [number, number, number] {
  const nums = (text.match(/\d+/g) || []).slice(0, 3).map((part) => Number(part))
  while (nums.length < 3) nums.push(0)
  return [nums[0], nums[1], nums[2]]
}

export function isNewer(remote: string, local: string): boolean {
  const left = parseVersion(remote)
  const right = parseVersion(local)
  for (let i = 0; i < 3; i += 1) {
    if (left[i] !== right[i]) return left[i] > right[i]
  }
  return false
}

export function githubReleaseUrl(repo: string, url: string): boolean {
  return url.startsWith(`https://github.com/${repo}/releases/`)
}

export async function updateStatus(): Promise<
  { update: false } | { update: true; version: string; url: string }
> {
  try {
    const response = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "ErosVault",
      },
      signal: AbortSignal.timeout(4000),
    })
    if (!response.ok) return { update: false }
    const payload = (await response.json()) as { tag_name?: string; html_url?: string }
    const version = String(payload.tag_name || "")
    const url = String(payload.html_url || "")
    if (!version || !isNewer(version, APP_VERSION) || !githubReleaseUrl(GITHUB_REPO, url)) {
      return { update: false }
    }
    return { update: true, version, url }
  } catch {
    return { update: false }
  }
}
