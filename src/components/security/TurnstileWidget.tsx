import { useEffect, useRef, useState } from 'react';
import { TURNSTILE_SITEKEY } from '../../lib/security';

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      theme?: 'light' | 'dark' | 'auto';
      callback: (token: string) => void;
      'error-callback'?: () => void;
      'expired-callback'?: () => void;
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
        existing.addEventListener('error', () => reject(new Error('turnstile_load_failed')), {
          once: true,
        });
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
  const [loadFailed, setLoadFailed] = useState(false);

  const onTokenRef = useRef(onToken);
  onTokenRef.current = onToken;
  const onErrorRef = useRef(onError);
  onErrorRef.current = onError;

  useEffect(() => {
    let active = true;
    setLoadFailed(false);

    loadTurnstileScript()
      .then(() => {
        if (!active || !containerRef.current || !window.turnstile) return;
        if (widgetIdRef.current) {
          window.turnstile.remove(widgetIdRef.current);
          widgetIdRef.current = null;
        }
        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: TURNSTILE_SITEKEY,
          action,
          theme: 'light',
          callback: (token) => {
            onTokenRef.current(token);
          },
          'expired-callback': () => {
            onTokenRef.current(null);
          },
          'error-callback': () => {
            onTokenRef.current(null);
            onErrorRef.current?.('Verification challenge encountered an error. Please retry.');
          },
        });
      })
      .catch(() => {
        if (!active) return;
        setLoadFailed(true);
        onTokenRef.current(null);
        onErrorRef.current?.('Unable to load Cloudflare Turnstile script (check connection or blocker).');
      });

    return () => {
      active = false;
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore teardown errors
        }
        widgetIdRef.current = null;
      }
    };
  }, [action]);

  // Reset single-use Turnstile token cleanly after every verification attempt
  useEffect(() => {
    if (resetNonce === 0) return;
    if (widgetIdRef.current && window.turnstile) {
      try {
        window.turnstile.reset(widgetIdRef.current);
      } catch {
        // Ignore reset errors
      }
    }
    onTokenRef.current(null);
  }, [resetNonce]);

  return (
    <div className="min-h-[68px] min-w-0">
      <div ref={containerRef} data-testid="turnstile-widget-container" />
      {loadFailed && (
        <p className="rounded-lg border-2 border-[#18181B] bg-[#FFF1EE] px-2.5 py-1.5 text-xs font-bold text-[#C82A0E]">
          Could not load Cloudflare Turnstile challenge. Check your internet connection or ad blocker.
        </p>
      )}
    </div>
  );
}
