export async function fetchAvatarAsDataUri(avatarUrl: string, username?: string): Promise<string> {
  const candidates: string[] = [];

  if (avatarUrl) {
    try {
      const url = new URL(avatarUrl);
      if (url.hostname.endsWith('githubusercontent.com') || url.hostname === 'github.com') {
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
        headers: { 'User-Agent': 'mixtape-readme-studio' },
      });
      if (!res.ok) continue;
      const contentType = (res.headers.get('content-type') || 'image/jpeg').split(';')[0];
      if (!contentType.startsWith('image/')) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length > 0) {
        return `data:${contentType};base64,${buf.toString('base64')}`;
      }
    } catch {
      // Try next avatar source
    }
  }

  return '';
}
