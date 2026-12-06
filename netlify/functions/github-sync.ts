import { fetchSyncedGitHubProfile } from '../../server/github/syncProfile.ts';

function extractUsernameFromRequest(req: Request): string {
  const url = new URL(req.url);
  const queryUsername = url.searchParams.get('username');
  if (queryUsername) {
    return queryUsername;
  }

  const pathMatch = url.pathname.match(/\/(?:api\/github|\.netlify\/functions\/github-sync)\/([^/?#]+)/);
  if (pathMatch?.[1]) {
    try {
      return decodeURIComponent(pathMatch[1]);
    } catch {
      return pathMatch[1];
    }
  }

  return '';
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'GET') {
    return Response.json({ error: 'Method not allowed.' }, { status: 405 });
  }

  const username = extractUsernameFromRequest(req);
  const result = await fetchSyncedGitHubProfile(username, process.env.GITHUB_TOKEN);

  return Response.json(result.body, {
    status: result.status,
    headers: {
      'Cache-Control': result.status === 200 ? 'public, max-age=60' : 'no-store',
    },
  });
}
