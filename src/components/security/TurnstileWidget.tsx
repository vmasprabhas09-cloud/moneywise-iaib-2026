import { useEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { TURNSTILE_SITEKEY } from '../../lib/security';
import { playSfx } from '../../lib/sound';

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      theme?: 'light' | 'dark' | 'auto';
      callback: (token: string) => void;
      'error-callback'?: (errorCode?: string) => boolean | void;
      'expired-callback'?: () => void;
      'timeout-callback'?: () => void;
      'unsupported-callback'?: () => void;
    }
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
const SLOW_HINT_DELAY_MS = 12_000;
let scriptLoadPromise: Promise<void> | null = null;

function loadTurnstileScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.turnstile) return Promise.resolve();

  if (!scriptLoadPromise) {
    scriptLoadPromise = new Promise<void>((resolve, reject) => {
      const existing = document.querySelector<HTMLScriptElement>(
        `script[src="${SCRIPT_SRC}"]`
      );
      if (existing) {
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener(
          'error',
          () => {
            scriptLoadPromise = null;
            reject(new Error('turnstile_load_failed'));
          },
          { once: true }
        );
        return;
      }

      const script = document.createElement('script');
      script.src = SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => {
        scriptLoadPromise = null;
        reject(new Error('turnstile_load_failed'));
      };
      document.head.appendChild(script);
    });
  }

  return scriptLoadPromise;
}

interface TurnstileWidgetProps {
  action: 'verify_human' | 'auth_gate';
  resetNonce: number;
  onToken: (token: string | null) => void;
  onError?: (message: string) => void;
}

export function TurnstileWidget({
  action,
  resetNonce,
  onToken,
  onError,
}: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);
  const slowTimerRef = useRef<number | null>(null);

  const [loadFailed, setLoadFailed] = useState(false);
  const [challengeError, setChallengeError] = useState<string | null>(null);
  const [showSlowHint, setShowSlowHint] = useState(false);
  const [remountNonce, setRemountNonce] = useState(0);

  const onTokenRef = useRef(onToken);
  onTokenRef.current = onToken;
  const onErrorRef = useRef(onError);
  onErrorRef.current = onError;

  const clearSlowTimer = () => {
    if (slowTimerRef.current !== null) {
      window.clearTimeout(slowTimerRef.current);
      slowTimerRef.current = null;
    }
  };

  const startSlowTimer = () => {
    clearSlowTimer();
    setShowSlowHint(false);
    slowTimerRef.current = window.setTimeout(() => {
      setShowSlowHint(true);
    }, SLOW_HINT_DELAY_MS);
  };

  useEffect(() => {
    let active = true;
    setLoadFailed(false);
    setChallengeError(null);
    startSlowTimer();

    loadTurnstileScript()
      .then(() => {
        if (!active || !containerRef.current || !window.turnstile) return;
        if (widgetIdRef.current) {
          try {
            window.turnstile.remove(widgetIdRef.current);
          } catch {
            // Ignore teardown errors
          }
          widgetIdRef.current = null;
        }
        containerRef.current.innerHTML = '';

        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: TURNSTILE_SITEKEY,
          action,
          theme: 'light',
          callback: (token) => {
            clearSlowTimer();
            setShowSlowHint(false);
            setChallengeError(null);
            onTokenRef.current(token);
          },
          'expired-callback': () => {
            onTokenRef.current(null);
            setChallengeError('Challenge expired. Click Retry Check to get a fresh one.');
            startSlowTimer();
          },
          'timeout-callback': () => {
            clearSlowTimer();
            onTokenRef.current(null);
            const msg = 'Verification timed out. Click Retry Check to try again.';
            setChallengeError(msg);
            onErrorRef.current?.(msg);
          },
          'unsupported-callback': () => {
            clearSlowTimer();
            onTokenRef.current(null);
            const msg =
              'This browser or embedded WebView is unsupported by Turnstile. Open the app in Chrome, Edge, Firefox, or Safari.';
            setChallengeError(msg);
            onErrorRef.current?.(msg);
          },
          'error-callback': (errorCode) => {
            clearSlowTimer();
            onTokenRef.current(null);
            const msg = errorCode
              ? `Cloudflare Turnstile error (${errorCode}). Click Retry Check or open in a standard browser tab.`
              : 'Verification challenge encountered an error. Click Retry Check.';
            setChallengeError(msg);
            onErrorRef.current?.(msg);
            return true;
          },
        });
      })
      .catch(() => {
        if (!active) return;
        clearSlowTimer();
        setLoadFailed(true);
        onTokenRef.current(null);
        onErrorRef.current?.(
          'Unable to load Cloudflare Turnstile script (check connection or blocker).'
        );
      });

    return () => {
      active = false;
      clearSlowTimer();
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore teardown errors
        }
        widgetIdRef.current = null;
      }
    };
  }, [action, remountNonce]);

  // Reset single-use Turnstile token cleanly after every verification attempt
  useEffect(() => {
    if (resetNonce === 0) return;
    setChallengeError(null);
    startSlowTimer();
    if (widgetIdRef.current && window.turnstile) {
      try {
        window.turnstile.reset(widgetIdRef.current);
      } catch {
        setRemountNonce((n) => n + 1);
      }
    } else {
      setRemountNonce((n) => n + 1);
    }
    onTokenRef.current(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetNonce]);

  const handleManualRetry = () => {
    playSfx('click');
    setChallengeError(null);
    setLoadFailed(false);
    onTokenRef.current(null);
    startSlowTimer();
    if (widgetIdRef.current && window.turnstile) {
      try {
        window.turnstile.reset(widgetIdRef.current);
        return;
      } catch {
        // Fall back to full remount
      }
    }
    setRemountNonce((n) => n + 1);
  };

  return (
    <div className="min-h-[68px] min-w-0 space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <div ref={containerRef} data-testid="turnstile-widget-container" />
        <button
          type="button"
          data-testid="turnstile-retry-btn"
          onClick={handleManualRetry}
          className="inline-flex items-center gap-1 rounded-lg border-2 border-[#18181B] bg-white px-2.5 py-1.5 text-[11px] font-extrabold text-[#18181B] shadow-[2px_2px_0px_#18181B] hover:bg-[#FFD84D]"
        >
          <RefreshCw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Retry Check</span>
        </button>
      </div>

      {(loadFailed || challengeError) && (
        <p className="rounded-lg border-2 border-[#18181B] bg-[#FFF1EE] px-2.5 py-1.5 text-xs font-bold text-[#C82A0E]">
          {challengeError ||
            'Could not load Cloudflare Turnstile challenge. Check your internet connection or ad blocker.'}
        </p>
      )}

      {showSlowHint && !loadFailed && !challengeError && (
        <p
          role="status"
          data-testid="turnstile-slow-hint"
          className="rounded-lg border-2 border-[#18181B] bg-[#FFFBEA] px-2.5 py-2 text-xs font-semibold leading-snug text-[#18181B]"
        >
          Still verifying? Embedded / in-app browsers, ad blockers, VPNs, or an off-sync system clock can stall Cloudflare Turnstile. Try{' '}
          <strong>Retry Check</strong>, pause content blockers, or open this page in a regular Chrome, Edge, or Safari tab.
        </p>
      )}
    </div>
  );
}
