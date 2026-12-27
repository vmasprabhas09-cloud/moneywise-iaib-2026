import { useCallback, useRef, useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  Lock,
  Shield,
  ShieldCheck,
  UserRound,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  AuthUserProfile,
  isGoogleAuthConfigured,
  signInWithGooglePopup,
} from '../../lib/firebaseAuth';
import {
  HumanVerificationPass,
  clearStoredHumanPass,
  verifyTurnstileOnServer,
} from '../../lib/security';
import { playSfx } from '../../lib/sound';
import { TurnstileWidget } from './TurnstileWidget';

interface AuthEntryGateProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  existingPass: HumanVerificationPass | null;
  onEnterAsGuest: (pass: HumanVerificationPass) => void;
  onEnterWithGoogle: (pass: HumanVerificationPass, user: AuthUserProfile) => void;
}

export function AuthEntryGate({
  soundEnabled,
  onToggleSound,
  existingPass,
  onEnterAsGuest,
  onEnterWithGoogle,
}: AuthEntryGateProps) {
  const [verifiedPass, setVerifiedPass] = useState<HumanVerificationPass | null>(
    existingPass && existingPass.expiresAt > Date.now() ? existingPass : null
  );
  const [verifyingServer, setVerifyingServer] = useState(false);
  const [signingInGoogle, setSigningInGoogle] = useState(false);
  const [resetNonce, setResetNonce] = useState(0);
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<{
    tone: 'ok' | 'error' | 'info';
    text: string;
  } | null>(null);

  const authConfigured = isGoogleAuthConfigured();
  const isHumanVerified = Boolean(
    verifiedPass && verifiedPass.expiresAt > Date.now()
  );

  // Guard against double auto-verification on the same single-use Turnstile token
  const lastVerifiedRawTokenRef = useRef<string | null>(null);

  const handleTurnstileToken = useCallback(
    async (rawToken: string | null) => {
      if (!rawToken) return;
      if (lastVerifiedRawTokenRef.current === rawToken) return;
      lastVerifiedRawTokenRef.current = rawToken;

      setVerifyingServer(true);
      setStatus({ tone: 'info', text: 'Verifying human check with server...' });

      const result = await verifyTurnstileOnServer({
        token: rawToken,
        action: 'auth_gate',
        websiteHoneypot: honeypot,
      });

      setVerifyingServer(false);

      if (!result.ok) {
        lastVerifiedRawTokenRef.current = null;
        setResetNonce((n) => n + 1);
        setVerifiedPass(null);
        playSfx('error');
        setStatus({ tone: 'error', text: result.error });
        return;
      }

      playSfx('edit');
      setVerifiedPass(result.pass);
      setStatus({
        tone: 'ok',
        text: 'Human check verified! Choose how you want to enter MoneyWise.',
      });
    },
    [honeypot]
  );

  const handleContinueGuest = () => {
    if (!verifiedPass || verifiedPass.expiresAt <= Date.now()) {
      setVerifiedPass(null);
      playSfx('error');
      setStatus({
        tone: 'error',
        text: 'Please complete the CAPTCHA verification first.',
      });
      return;
    }

    playSfx('toggle');
    onEnterAsGuest(verifiedPass);
  };

  const handleContinueGoogle = async () => {
    if (!verifiedPass || verifiedPass.expiresAt <= Date.now()) {
      setVerifiedPass(null);
      playSfx('error');
      setStatus({
        tone: 'error',
        text: 'Please complete the CAPTCHA verification first.',
      });
      return;
    }

    setSigningInGoogle(true);
    setStatus(null);
    const res = await signInWithGooglePopup();
    setSigningInGoogle(false);

    if (!res.ok) {
      playSfx('error');
      setStatus({ tone: 'error', text: res.error });
      return;
    }

    playSfx('celebrate');
    onEnterWithGoogle(verifiedPass, res.user);
  };

  const handleReverify = () => {
    playSfx('click');
    clearStoredHumanPass();
    lastVerifiedRawTokenRef.current = null;
    setVerifiedPass(null);
    setResetNonce((n) => n + 1);
    setStatus(null);
  };

  return (
    <div
      data-testid="auth-entry-gate"
      className="flex min-h-screen w-full flex-col justify-between overflow-x-hidden bg-[#FBF8F1] text-[#18181B]"
    >
      {/* Top minimal masthead */}
      <header className="w-full border-b-2 border-[#18181B] bg-[#FBF8F1]/95 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#B8F26B] font-display text-xl font-extrabold text-[#18181B] shadow-[2px_2px_0px_#18181B]"
            >
              ₹
            </span>
            <div>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#18181B]">
                MoneyWise
              </h1>
              <p className="text-xs font-semibold text-[#52525B]">
                Protected Student Pocket Ledger
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="sound-toggle-btn"
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            onClick={onToggleSound}
            className={`zine-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold ${
              soundEnabled
                ? 'bg-[#FFD84D] text-[#18181B]'
                : 'bg-[#F3EFE4] text-[#52525B]'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{soundEnabled ? 'Sound On' : 'Muted'}</span>
          </button>
        </div>
      </header>

      {/* Main Entry Gate Card */}
      <main className="mx-auto flex w-full max-w-xl flex-1 items-center px-4 py-8 sm:px-6">
        <section
          aria-labelledby="entry-gate-heading"
          className="zine-card w-full bg-white p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="zine-pill inline-flex items-center gap-1.5 bg-[#FFD84D] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#18181B]">
              <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
              Security Gate
            </span>
            <span
              className={`zine-pill inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${
                isHumanVerified
                  ? 'bg-[#B8F26B] text-[#18181B]'
                  : 'bg-[#F3EFE4] text-[#52525B]'
              }`}
            >
              {isHumanVerified ? (
                <>
                  <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
                  Verified
                </>
              ) : (
                <>
                  <Shield className="h-3 w-3 shrink-0" aria-hidden="true" />
                  Required
                </>
              )}
            </span>
          </div>

          <h2
            id="entry-gate-heading"
            className="font-display mt-3 text-2xl font-extrabold leading-tight text-[#18181B] sm:text-3xl"
          >
            Verify &amp; sign in to enter
          </h2>
          <p className="mt-1.5 text-sm font-medium text-[#52525B]">
            Complete the quick bot check below first, then choose to continue as a Guest or sign in with your Google account.
          </p>

          {/* Visually hidden honeypot trap */}
          <div aria-hidden="true" className="hidden">
            <label htmlFor="gate-website-trap">Leave blank</label>
            <input
              id="gate-website-trap"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          {/* Step 1: Mandatory Cloudflare Turnstile */}
          <div className="mt-5 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-4">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wide text-[#18181B]">
                Step 1 — Mandatory Human Check
              </span>
              {isHumanVerified && (
                <button
                  type="button"
                  onClick={handleReverify}
                  className="rounded-md border border-[#18181B] bg-white px-2 py-0.5 text-[11px] font-bold text-[#18181B] hover:bg-[#FFD84D]"
                >
                  Re-verify
                </button>
              )}
            </div>

            {isHumanVerified && verifiedPass ? (
              <div
                data-testid="gate-human-verified"
                className="flex items-center gap-2 rounded-xl border-2 border-[#18181B] bg-[#F4FCE8] px-3 py-2.5 text-xs font-extrabold text-[#15803D]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  Verified via Cloudflare Turnstile ({verifiedPass.hostname})
                </span>
              </div>
            ) : (
              <div className="space-y-2">
                <TurnstileWidget
                  action="auth_gate"
                  resetNonce={resetNonce}
                  onToken={handleTurnstileToken}
                  onError={(msg) => setStatus({ tone: 'error', text: msg })}
                />
                {verifyingServer && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3B5BFF]">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    Confirming verification with Cloudflare Worker...
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Step 2: Two Mandatory Entry Choices */}
          <div className="mt-4">
            <span className="mb-2 block text-xs font-extrabold uppercase tracking-wide text-[#18181B]">
              Step 2 — Choose How to Enter
            </span>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                data-testid="enter-guest-btn"
                disabled={!isHumanVerified || verifyingServer || signingInGoogle}
                onClick={handleContinueGuest}
                className="zine-btn flex items-center justify-center gap-2 rounded-xl bg-[#B8F26B] px-4 py-3 text-sm font-extrabold text-[#18181B] hover:bg-[#A6EB4F] disabled:cursor-not-allowed disabled:bg-[#E4E0D3] disabled:text-[#52525B]"
              >
                <UserRound className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Login as Guest</span>
              </button>

              <button
                type="button"
                data-testid="enter-google-btn"
                disabled={
                  !isHumanVerified ||
                  verifyingServer ||
                  signingInGoogle ||
                  !authConfigured
                }
                onClick={handleContinueGoogle}
                className="zine-btn flex items-center justify-center gap-2 rounded-xl bg-[#3B5BFF] px-4 py-3 text-sm font-extrabold text-white hover:bg-[#2E4AE6] disabled:cursor-not-allowed disabled:bg-[#E4E0D3] disabled:text-[#52525B]"
              >
                <span
                  aria-hidden="true"
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#18181B] bg-white text-[11px] font-extrabold text-[#3B5BFF]"
                >
                  G
                </span>
                <span>
                  {signingInGoogle
                    ? 'Opening Google...'
                    : authConfigured
                      ? 'Login with Google'
                      : 'Google Unavailable'}
                </span>
              </button>
            </div>
          </div>

          {status && (
            <p
              role={status.tone === 'error' ? 'alert' : 'status'}
              data-testid="gate-status-message"
              className={`mt-4 rounded-xl border-2 border-[#18181B] px-3 py-2 text-xs font-bold ${
                status.tone === 'error'
                  ? 'bg-[#FFF1EE] text-[#C82A0E]'
                  : status.tone === 'ok'
                    ? 'bg-[#F4FCE8] text-[#15803D]'
                    : 'bg-[#F3EFE4] text-[#18181B]'
              }`}
            >
              {status.text}
            </p>
          )}
        </section>
      </main>

      <footer className="border-t-2 border-[#18181B] bg-[#F3EFE4] px-4 py-3 text-center text-[11px] font-semibold text-[#52525B]">
        Protected by Cloudflare Turnstile • Origin-Locked Worker • Strict CSP • Honeypot &amp; Rate Limiting
      </footer>
    </div>
  );
}
