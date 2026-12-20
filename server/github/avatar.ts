const AVATAR_TIMEOUT_MS = 6000;
const MAX_AVATAR_BYTES = 2 * 1024 * 1024;
const ALLOWED_AVATAR_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/gif',
  'image/webp',
]);

function isAllowedAvatarHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  return (
    lower === 'github.com' ||
    lower === 'githubusercontent.com' ||
    lower.endsWith('.githubusercontent.com')
  );
}

export async function fetchAvatarAsDataUri(avatarUrl: string, username?: string): Promise<string> {
  const candidates: string[] = [];

  if (avatarUrl) {
    try {
      const url = new URL(avatarUrl);
      if (url.protocol === 'https:' && isAllowedAvatarHost(url.hostname)) {
        url.searchParams.set('s', '200');
        candidates.push(url.toString());
      }
    } catch {
      // Ignore malformed avatar URL
    }
  }

  if (username) {
    candidates.push(`https://github.com/${encodeURIComponent(username)}.png?size=200`);
  }

  for (const candidate of candidates) {
    try {
      const res = await fetch(candidate, {
        redirect: 'follow',
        headers: { 'User-Agent': 'gitdeck' },
        signal: AbortSignal.timeout(AVATAR_TIMEOUT_MS),
      });
      if (!res.ok) continue;

      const finalUrl = res.url ? new URL(res.url) : null;
      if (finalUrl && (finalUrl.protocol !== 'https:' || !isAllowedAvatarHost(finalUrl.hostname))) {
        continue;
      }

      const contentType = (res.headers.get('content-type') || 'image/jpeg')
        .split(';')[0]
        .trim()
        .toLowerCase();
      if (!ALLOWED_AVATAR_MIME_TYPES.has(contentType)) continue;

      const declaredLength = Number(res.headers.get('content-length') || 0);
      if (declaredLength > MAX_AVATAR_BYTES) continue;

      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length > 0 && buf.length <= MAX_AVATAR_BYTES) {
        return `data:${contentType};base64,${buf.toString('base64')}`;
      }
    } catch {
      // Try next avatar source
    }
  }

  return '';
}
