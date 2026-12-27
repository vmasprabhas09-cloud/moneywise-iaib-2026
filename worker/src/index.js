/**
 * MoneyWise Security Verification Worker
 * - Canonical server-side Cloudflare Turnstile siteverify proxy
 * - Strict Origin/CORS allowlist + hostname-to-origin binding (prevents cross-domain replay)
 * - Per-IP sliding-window rate limiting (429 + Retry-After)
 * - Honeypot field check & max body-size guard
 * - Short-lived HMAC-SHA256 signed verification passes (15 min TTL)
 * - Zero secrets committed; TURNSTILE_SECRET and SESSION_SIGNING_SECRET live in Worker secrets
 */

const MAX_BODY_BYTES = 4096;
const MAX_TOKEN_LENGTH = 2048;
const PASS_TTL_MS = 15 * 60 * 1000;
const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

const encoder = new TextEncoder();
const decoder = new TextDecoder();

// Best-effort isolate-scoped sliding-window rate limiter (pairs with Turnstile & edge WAF)
const ipBuckets = new Map();

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Cache-Control': 'no-store',
};

function parseCsvSet(value, fallback = '') {
  return new Set(
    String(value || fallback)
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
  );
}

function corsHeaders(origin, allowedOrigins) {
  if (!origin || !allowedOrigins.has(origin)) {
    return {};
  }
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '600',
    Vary: 'Origin',
  };
}

function jsonResponse(body, status, origin, allowedOrigins, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...SECURITY_HEADERS,
      ...corsHeaders(origin, allowedOrigins),
      ...extraHeaders,
    },
  });
}

function checkRateLimit(clientIp, maxRequests, windowMs) {
  const now = Date.now();
  const key = clientIp || 'unknown';
  const cutoff = now - windowMs;
  const recent = (ipBuckets.get(key) || []).filter((ts) => ts > cutoff);

  if (recent.length >= maxRequests) {
    const oldest = recent[0];
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    ipBuckets.set(key, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  ipBuckets.set(key, recent);

  // Keep memory bounded under distributed bot traffic
  if (ipBuckets.size > 5000) {
    for (const [bucketKey, timestamps] of ipBuckets.entries()) {
      const alive = timestamps.filter((ts) => ts > cutoff);
      if (alive.length === 0) {
        ipBuckets.delete(bucketKey);
      } else {
        ipBuckets.set(bucketKey, alive);
      }
    }
  }

  return { allowed: true, retryAfterSec: 0 };
}

function toBase64Url(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(str) {
  const normalized = str.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function importHmacKey(secret) {
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

async function signPass(payload, secret) {
  const payloadB64 = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const key = await importHmacKey(secret);
  const sigBuf = await crypto.subtle.sign('HMAC', key, encoder.encode(payloadB64));
  const sigB64 = toBase64Url(new Uint8Array(sigBuf));
  return `${payloadB64}.${sigB64}`;
}

async function verifyPass(token, secret) {
  if (typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return null;

  try {
    const key = await importHmacKey(secret);
    const sigBytes = fromBase64Url(sigB64);
    const valid = await crypto.subtle.verify(
      'HMAC',
      key,
      sigBytes,
      encoder.encode(payloadB64)
    );
    if (!valid) return null;
    const payload = JSON.parse(decoder.decode(fromBase64Url(payloadB64)));
    if (!payload || typeof payload.exp !== 'number' || payload.exp <= Date.now()) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

function logEvent(event, meta = {}) {
  console.log(JSON.stringify({ ts: new Date().toISOString(), event, ...meta }));
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';
    const allowedOrigins = parseCsvSet(
      env.ALLOWED_ORIGINS,
      'https://vmasprabhas09-cloud.github.io,http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173,http://127.0.0.1:4173'
    );
    const allowedActions = parseCsvSet(env.ALLOWED_ACTIONS, 'verify_human,auth_gate');
    const rateLimitMax = Math.max(1, Number(env.RATE_LIMIT_MAX || 15));
    const rateLimitWindowMs = Math.max(1000, Number(env.RATE_LIMIT_WINDOW_MS || 60000));
    const clientIp = request.headers.get('CF-Connecting-IP') || '';

    // Strict CORS preflight
    if (request.method === 'OPTIONS') {
      if (!origin || !allowedOrigins.has(origin)) {
        return jsonResponse({ error: 'origin_forbidden' }, 403, origin, allowedOrigins);
      }
      return new Response(null, {
        status: 204,
        headers: {
          ...SECURITY_HEADERS,
          ...corsHeaders(origin, allowedOrigins),
        },
      });
    }

    if (url.pathname === '/api/health' && request.method === 'GET') {
      return jsonResponse(
        {
          ok: true,
          service: 'moneywise-security-api',
          turnstileConfigured: Boolean(env.TURNSTILE_SECRET),
          signingConfigured: Boolean(env.SESSION_SIGNING_SECRET),
        },
        200,
        origin,
        allowedOrigins
      );
    }

    if (url.pathname === '/api/verify-session' && request.method === 'GET') {
      if (origin && !allowedOrigins.has(origin)) {
        return jsonResponse({ valid: false, error: 'origin_forbidden' }, 403, origin, allowedOrigins);
      }
      const auth = request.headers.get('Authorization') || '';
      const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
      if (!token || !env.SESSION_SIGNING_SECRET) {
        return jsonResponse({ valid: false }, 401, origin, allowedOrigins);
      }
      const payload = await verifyPass(token, env.SESSION_SIGNING_SECRET);
      if (!payload) {
        return jsonResponse({ valid: false }, 401, origin, allowedOrigins);
      }
      if (origin) {
        const expectedHost = new URL(origin).hostname;
        if (payload.hostname !== expectedHost) {
          return jsonResponse({ valid: false, error: 'hostname_mismatch' }, 403, origin, allowedOrigins);
        }
      }
      return jsonResponse(
        {
          valid: true,
          action: payload.action,
          hostname: payload.hostname,
          expiresAt: payload.exp,
        },
        200,
        origin,
        allowedOrigins
      );
    }

    if (url.pathname === '/api/verify-turnstile' && request.method === 'POST') {
      // 1. Require explicit allowlisted Origin
      if (!origin || !allowedOrigins.has(origin)) {
        logEvent('verify_rejected', { reason: 'origin_forbidden' });
        return jsonResponse({ verified: false, error: 'Origin not allowed.' }, 403, origin, allowedOrigins);
      }

      const originHostname = new URL(origin).hostname;

      // 2. Per-IP rate limit
      const limit = checkRateLimit(clientIp, rateLimitMax, rateLimitWindowMs);
      if (!limit.allowed) {
        logEvent('rate_limited', { hostname: originHostname });
        return jsonResponse(
          { verified: false, error: 'Too many verification attempts. Please wait a moment.' },
          429,
          origin,
          allowedOrigins,
          { 'Retry-After': String(limit.retryAfterSec) }
        );
      }

      // 3. Require secrets bound in Worker environment (fail closed)
      if (!env.TURNSTILE_SECRET || !env.SESSION_SIGNING_SECRET) {
        logEvent('verify_misconfigured');
        return jsonResponse(
          { verified: false, error: 'Verification service not configured.' },
          503,
          origin,
          allowedOrigins
        );
      }

      // 4. Enforce JSON content type and bounded payload size
      const contentType = (request.headers.get('Content-Type') || '').toLowerCase();
      if (!contentType.includes('application/json')) {
        return jsonResponse({ verified: false, error: 'Expected JSON request.' }, 415, origin, allowedOrigins);
      }

      const contentLength = Number(request.headers.get('Content-Length') || '0');
      if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
        return jsonResponse({ verified: false, error: 'Request payload too large.' }, 413, origin, allowedOrigins);
      }

      let rawText;
      try {
        rawText = await request.text();
      } catch {
        return jsonResponse({ verified: false, error: 'Unable to read request.' }, 400, origin, allowedOrigins);
      }
      if (rawText.length > MAX_BODY_BYTES) {
        return jsonResponse({ verified: false, error: 'Request payload too large.' }, 413, origin, allowedOrigins);
      }

      let body;
      try {
        body = JSON.parse(rawText);
      } catch {
        return jsonResponse({ verified: false, error: 'Invalid JSON payload.' }, 400, origin, allowedOrigins);
      }

      // 5. Honeypot trap (bots often fill hidden "website" field)
      if (body && typeof body.website === 'string' && body.website.trim().length > 0) {
        logEvent('bot_honeypot_triggered', { hostname: originHostname });
        return jsonResponse({ verified: false, error: 'Verification failed.' }, 403, origin, allowedOrigins);
      }

      const token = body?.token;
      const action = typeof body?.action === 'string' ? body.action.trim() : 'verify_human';

      if (
        typeof token !== 'string' ||
        token.length === 0 ||
        token.length > MAX_TOKEN_LENGTH ||
        !allowedActions.has(action)
      ) {
        return jsonResponse(
          { verified: false, error: 'Invalid verification token or action.' },
          400,
          origin,
          allowedOrigins
        );
      }

      // 6. Canonical server-side Cloudflare Turnstile siteverify (fail closed)
      let verifyResult;
      try {
        const res = await fetch(SITEVERIFY_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          signal: AbortSignal.timeout(10_000),
          body: new URLSearchParams({
            secret: env.TURNSTILE_SECRET,
            response: token,
            remoteip: clientIp,
          }),
        });
        if (!res.ok) {
          throw new Error(`siteverify_http_${res.status}`);
        }
        verifyResult = await res.json();
      } catch (err) {
        logEvent('siteverify_error', {
          hostname: originHostname,
          message: err instanceof Error ? err.message : 'unknown',
        });
        return jsonResponse(
          { verified: false, error: 'Verification service unavailable. Please retry.' },
          502,
          origin,
          allowedOrigins
        );
      }

      if (
        !verifyResult?.success ||
        verifyResult.action !== action ||
        verifyResult.hostname !== originHostname
      ) {
        logEvent('siteverify_failed', {
          hostname: originHostname,
          action,
          success: Boolean(verifyResult?.success),
          codes: Array.isArray(verifyResult?.['error-codes'])
            ? verifyResult['error-codes']
            : [],
        });
        return jsonResponse(
          { verified: false, error: 'Bot verification failed. Please retry the check.' },
          403,
          origin,
          allowedOrigins
        );
      }

      const issuedAt = Date.now();
      const expiresAt = issuedAt + PASS_TTL_MS;
      const verificationToken = await signPass(
        {
          iat: issuedAt,
          exp: expiresAt,
          action,
          hostname: originHostname,
        },
        env.SESSION_SIGNING_SECRET
      );

      logEvent('verify_succeeded', { hostname: originHostname, action });
      return jsonResponse(
        {
          verified: true,
          action,
          hostname: originHostname,
          expiresAt,
          verificationToken,
        },
        200,
        origin,
        allowedOrigins
      );
    }

    return jsonResponse({ error: 'Not found' }, 404, origin, allowedOrigins);
  },
};
