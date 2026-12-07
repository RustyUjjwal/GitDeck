import { resolveClientIp, SlidingWindowRateLimiter } from '../../server/github/rateLimit.ts';
import { fetchSyncedGitHubProfile } from '../../server/github/syncProfile.ts';
import { isOriginAllowed, parseAllowedOrigins } from '../../server/middleware/security.ts';

export interface NetlifyFunctionContext {
  ip?: string;
  params?: Record<string, string>;
}

const BASE_SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
};

export const netlifyGitHubSyncRateLimiter = new SlidingWindowRateLimiter({
  windowMs: 60_000,
  maxRequests: 20,
  maxTrackedKeys: 1000,
});

function extractUsernameFromRequest(req: Request, context?: NetlifyFunctionContext): string {
  const fromContext = context?.params?.username?.trim();
  if (fromContext) return fromContext;

  const url = new URL(req.url);
  const fromQuery = url.searchParams.get('username')?.trim();
  if (fromQuery) return fromQuery;

  const apiMatch = url.pathname.match(/^\/api\/github\/([^/]+)\/?$/);
  if (apiMatch?.[1]) {
    try {
      return decodeURIComponent(apiMatch[1]).trim();
    } catch {
      return apiMatch[1].trim();
    }
  }

  return '';
}

function buildJsonResponse(
  status: number,
  body: unknown,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...BASE_SECURITY_HEADERS,
      ...extraHeaders,
    },
  });
}

export function createNetlifyGitHubSyncHandler(
  limiter: SlidingWindowRateLimiter = netlifyGitHubSyncRateLimiter
) {
  return async (req: Request, context?: NetlifyFunctionContext): Promise<Response> => {
    const method = req.method.toUpperCase();
    const originHeader = req.headers.get('origin') || undefined;
    const requestHost = new URL(req.url).host || req.headers.get('host') || undefined;
    const extraAllowed = parseAllowedOrigins(process.env.ALLOWED_ORIGINS);

    const corsHeaders: Record<string, string> = {};
    if (originHeader) {
      if (!isOriginAllowed(originHeader, requestHost, extraAllowed)) {
        return buildJsonResponse(
          403,
          { error: 'Cross-origin request blocked.' },
          { 'Cache-Control': 'no-store' }
        );
      }
      corsHeaders['Access-Control-Allow-Origin'] = new URL(originHeader).origin;
      corsHeaders['Vary'] = 'Origin';
      corsHeaders['Access-Control-Allow-Methods'] = 'GET, OPTIONS';
      corsHeaders['Access-Control-Allow-Headers'] = 'Content-Type';
    }

    if (method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          ...BASE_SECURITY_HEADERS,
          ...corsHeaders,
        },
      });
    }

    if (method !== 'GET') {
      return buildJsonResponse(
        405,
        { error: 'Method not allowed.' },
        {
          ...corsHeaders,
          Allow: 'GET, OPTIONS',
          'Cache-Control': 'no-store',
        }
      );
    }

    // Trust only Netlify's platform-populated IP headers/context (never raw X-Forwarded-For).
    const clientIp = resolveClientIp(
      context?.ip || req.headers.get('x-nf-client-connection-ip') || undefined
    );
    const decision = limiter.check(clientIp);
    const rateLimitHeaders: Record<string, string> = {
      'X-RateLimit-Limit': String(decision.limit),
      'X-RateLimit-Remaining': String(decision.remaining),
      'X-RateLimit-Reset': String(Math.ceil(decision.resetAt / 1000)),
    };

    if (!decision.allowed) {
      return buildJsonResponse(
        429,
        {
          error: `Too many sync requests. Please wait ${decision.retryAfterSeconds}s and try again.`,
        },
        {
          ...corsHeaders,
          ...rateLimitHeaders,
          'Retry-After': String(decision.retryAfterSeconds),
          'Cache-Control': 'no-store',
        }
      );
    }

    const username = extractUsernameFromRequest(req, context);
    const result = await fetchSyncedGitHubProfile(username, process.env.GITHUB_TOKEN);

    const responseHeaders: Record<string, string> = {
      ...corsHeaders,
      ...rateLimitHeaders,
      'X-Cache': result.cached ? 'HIT' : 'MISS',
      'Cache-Control':
        result.status === 200 ? 'public, max-age=60, s-maxage=300' : 'no-store',
    };

    if (result.status === 200) {
      responseHeaders['Netlify-CDN-Cache-Control'] =
        'public, s-maxage=300, stale-while-revalidate=60';
    }
    if (result.retryAfterSeconds) {
      responseHeaders['Retry-After'] = String(result.retryAfterSeconds);
    }

    return buildJsonResponse(result.status, result.body, responseHeaders);
  };
}

export default createNetlifyGitHubSyncHandler(netlifyGitHubSyncRateLimiter);
