/**
 * Client-side security utilities for MoneyWise:
 * - Public Cloudflare Turnstile config & server-side verification client
 * - Short-lived verification pass storage (sessionStorage only)
 * - CSV formula-injection neutralization
 * - Safe JSON parsing with prototype-pollution key rejection
 * - Lightweight client-side action throttling against scripted floods
 */

export const TURNSTILE_SITEKEY: string =
  import.meta.env.VITE_TURNSTILE_SITEKEY?.trim() || '0x4AAAAAAHEDtslpxUUp3s1p';

export const SECURITY_API_URL: string = (
  import.meta.env.VITE_SECURITY_API_URL?.trim() ||
  'https://moneywise-security-api.vmasprabhas09.workers.dev'
).replace(/\/+$/, '');

export const HUMAN_PASS_SESSION_KEY = 'moneywise:v1:human_pass';
export const ENTRY_MODE_SESSION_KEY = 'moneywise:v1:entry_mode';
export const MAX_BACKUP_FILE_BYTES = 2 * 1024 * 1024; // 2 MB
export const MAX_IMPORT_ENTRIES = 5000;

export type EntryMode = 'guest' | 'google';

export interface HumanVerificationPass {
  token: string;
  action: 'verify_human' | 'auth_gate';
  hostname: string;
  expiresAt: number;
}

const DANGEROUS_JSON_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

/**
 * Parses JSON strictly while rejecting prototype-pollution keys anywhere in the payload.
 */
export function safeJsonParse(rawJson: string): unknown {
  return JSON.parse(rawJson, (key, value) => {
    if (DANGEROUS_JSON_KEYS.has(key)) {
      throw new Error('Unsafe key detected in JSON payload.');
    }
    return value;
  });
}

/**
 * Neutralizes spreadsheet formula injection (CWE-1236) in exported text cells.
 */
export function sanitizeCsvTextCell(raw: string): string {
  if (/^[=+\-@\t\r]/.test(raw)) {
    return `'${raw}`;
  }
  return raw;
}

const lastActionAt = new Map<string, number>();

/**
 * Simple client-side burst throttle to deter rapid scripted DOM submissions.
 * Returns true if allowed, false if within cooldown window.
 */
export function allowClientAction(bucket: string, cooldownMs = 350): boolean {
  const now = Date.now();
  const prev = lastActionAt.get(bucket) ?? 0;
  if (now - prev < cooldownMs) {
    return false;
  }
  lastActionAt.set(bucket, now);
  return true;
}

export function __resetThrottlesForTests(): void {
  lastActionAt.clear();
}

export function readStoredHumanPass(): HumanVerificationPass | null {
  try {
    const raw = window.sessionStorage.getItem(HUMAN_PASS_SESSION_KEY);
    if (!raw) return null;
    const parsed = safeJsonParse(raw) as Partial<HumanVerificationPass>;
    if (
      !parsed ||
      typeof parsed.token !== 'string' ||
      typeof parsed.expiresAt !== 'number' ||
      parsed.expiresAt <= Date.now() ||
      (parsed.action !== 'verify_human' && parsed.action !== 'auth_gate') ||
      typeof parsed.hostname !== 'string'
    ) {
      window.sessionStorage.removeItem(HUMAN_PASS_SESSION_KEY);
      return null;
    }
    return parsed as HumanVerificationPass;
  } catch {
    return null;
  }
}

export function saveStoredHumanPass(pass: HumanVerificationPass): void {
  try {
    window.sessionStorage.setItem(HUMAN_PASS_SESSION_KEY, JSON.stringify(pass));
  } catch {
    // Ignore storage quota / restricted session errors
  }
}

export function clearStoredHumanPass(): void {
  try {
    window.sessionStorage.removeItem(HUMAN_PASS_SESSION_KEY);
  } catch {
    // Ignore errors
  }
}

export function readEntryMode(): EntryMode | null {
  try {
    const raw = window.sessionStorage.getItem(ENTRY_MODE_SESSION_KEY);
    if (raw === 'guest' || raw === 'google') return raw;
    return null;
  } catch {
    return null;
  }
}

export function saveEntryMode(mode: EntryMode): void {
  try {
    window.sessionStorage.setItem(ENTRY_MODE_SESSION_KEY, mode);
  } catch {
    // Ignore errors
  }
}

export function clearEntryMode(): void {
  try {
    window.sessionStorage.removeItem(ENTRY_MODE_SESSION_KEY);
  } catch {
    // Ignore errors
  }
}

/**
 * Sends a single-use Turnstile response token to the Cloudflare Worker for
 * canonical server-side siteverify validation. Never verifies in the browser.
 */
export async function verifyTurnstileOnServer(params: {
  token: string;
  action: 'verify_human' | 'auth_gate';
  websiteHoneypot?: string;
}): Promise<
  | { ok: true; pass: HumanVerificationPass }
  | { ok: false; error: string }
> {
  if (params.websiteHoneypot && params.websiteHoneypot.trim().length > 0) {
    return { ok: false, error: 'Verification rejected.' };
  }
  if (!params.token || params.token.length > 2048) {
    return { ok: false, error: 'Please complete the human verification challenge.' };
  }

  try {
    const res = await fetch(`${SECURITY_API_URL}/api/verify-turnstile`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(12_000),
      body: JSON.stringify({
        token: params.token,
        action: params.action,
        website: params.websiteHoneypot ?? '',
      }),
    });

    const data = (await res.json().catch(() => null)) as
      | {
          verified?: boolean;
          verificationToken?: string;
          action?: 'verify_human' | 'auth_gate';
          hostname?: string;
          expiresAt?: number;
          error?: string;
        }
      | null;

    if (!res.ok || !data?.verified || !data.verificationToken || !data.expiresAt) {
      return {
        ok: false,
        error:
          data?.error ||
          (res.status === 429
            ? 'Too many verification attempts. Please wait a minute.'
            : 'Bot verification failed. Please retry the challenge.'),
      };
    }

    const pass: HumanVerificationPass = {
      token: data.verificationToken,
      action: data.action ?? params.action,
      hostname: data.hostname ?? window.location.hostname,
      expiresAt: data.expiresAt,
    };
    saveStoredHumanPass(pass);
    return { ok: true, pass };
  } catch {
    return {
      ok: false,
      error: 'Could not reach the verification server. Please retry.',
    };
  }
}

export async function validatePassWithServer(
  pass: HumanVerificationPass
): Promise<boolean> {
  try {
    const res = await fetch(`${SECURITY_API_URL}/api/verify-session`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${pass.token}` },
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) return false;
    const data = (await res.json().catch(() => null)) as { valid?: boolean } | null;
    return Boolean(data?.valid);
  } catch {
    return false;
  }
}
