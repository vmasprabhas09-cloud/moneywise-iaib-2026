import { useState } from 'react';
import {
  CheckCircle2,
  LogOut,
  Shield,
  ShieldCheck,
  UserCircle2,
} from 'lucide-react';
import {
  AuthUserProfile,
  isGoogleAuthConfigured,
  signInWithGooglePopup,
  signOutFromGoogle,
} from '../../lib/firebaseAuth';
import {
  HumanVerificationPass,
  clearStoredHumanPass,
  verifyTurnstileOnServer,
} from '../../lib/security';
import { playSfx } from '../../lib/sound';
import { TurnstileWidget } from './TurnstileWidget';

interface SecurityPanelProps {
  user: AuthUserProfile | null;
  humanPass: HumanVerificationPass | null;
  onHumanVerified: (pass: HumanVerificationPass) => void;
  onClearHumanPass: () => void;
  onUserSignedIn: (user: AuthUserProfile) => void;
  onUserSignedOut: () => void;
}

export function SecurityPanel({
  user,
  humanPass,
  onHumanVerified,
  onClearHumanPass,
  onUserSignedIn,
  onUserSignedOut,
}: SecurityPanelProps) {
  const [challengeToken, setChallengeToken] = useState<string | null>(null);
  const [resetNonce, setResetNonce] = useState(0);
  const [honeypot, setHoneypot] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [feedback, setFeedback] = useState<{
    tone: 'ok' | 'error' | 'info';
    text: string;
  } | null>(null);

  const authConfigured = isGoogleAuthConfigured();
  const isVerified = Boolean(humanPass && humanPass.expiresAt > Date.now());

  const handleVerifyHuman = async () => {
    if (!challengeToken) {
      playSfx('error');
      setFeedback({
        tone: 'error',
        text: 'Please complete the Cloudflare Turnstile check first.',
      });
      return;
    }

    setVerifying(true);
    setFeedback(null);
    const result = await verifyTurnstileOnServer({
      token: challengeToken,
      action: 'verify_human',
      websiteHoneypot: honeypot,
    });
    setVerifying(false);
    // Single-use token lifecycle: always reset Turnstile after redeeming
    setResetNonce((n) => n + 1);
    setChallengeToken(null);

    if (!result.ok) {
      playSfx('error');
      setFeedback({ tone: 'error', text: result.error });
      return;
    }

    playSfx('edit');
    onHumanVerified(result.pass);
    setFeedback({
      tone: 'ok',
      text: 'Human check verified via Cloudflare Worker (valid for 15 minutes).',
    });
  };

  const handleGoogleSignIn = async () => {
    if (!isVerified) {
      playSfx('error');
      setFeedback({
        tone: 'error',
        text: 'Complete the Cloudflare Turnstile check first to guard sign-in against bots.',
      });
      return;
    }

    setSigningIn(true);
    setFeedback(null);
    const res = await signInWithGooglePopup();
    setSigningIn(false);

    if (!res.ok) {
      playSfx('error');
      setFeedback({
        tone: authConfigured ? 'error' : 'info',
        text: res.error,
      });
      return;
    }

    playSfx('celebrate');
    onUserSignedIn(res.user);
    setFeedback({
      tone: 'ok',
      text: `Signed in as ${res.user.email}.`,
    });
  };

  const handleSignOut = async () => {
    playSfx('click');
    await signOutFromGoogle();
    onUserSignedOut();
    setFeedback({ tone: 'info', text: 'Signed out. Continuing in local guest mode.' });
  };

  const handleResetVerification = () => {
    playSfx('click');
    clearStoredHumanPass();
    onClearHumanPass();
    setResetNonce((n) => n + 1);
    setFeedback({ tone: 'info', text: 'Verification pass cleared.' });
  };

  return (
    <div
      id="security-account-panel"
      data-testid="security-account-panel"
      className="mt-4 rounded-2xl border-2 border-[#18181B] bg-white p-4 shadow-[4px_4px_0px_#18181B]"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Column 1: Cloudflare Turnstile Bot Protection */}
        <div className="rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#18181B] ${
                  isVerified ? 'bg-[#B8F26B]' : 'bg-[#FFD84D]'
                }`}
              >
                {isVerified ? (
                  <ShieldCheck className="h-4 w-4 text-[#18181B]" />
                ) : (
                  <Shield className="h-4 w-4 text-[#18181B]" />
                )}
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-[#18181B]">
                  Bot Protection (Cloudflare Turnstile)
                </h3>
                <p className="text-[11px] font-semibold text-[#52525B]">
                  Verified server-side with rate limiting &amp; origin binding
                </p>
              </div>
            </div>
            <span
              className={`zine-pill px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${
                isVerified
                  ? 'bg-[#B8F26B] text-[#18181B]'
                  : 'bg-[#F3EFE4] text-[#52525B]'
              }`}
            >
              {isVerified ? 'Verified' : 'Optional / Before Sign-In'}
            </span>
          </div>

          {/* Visually hidden honeypot trap */}
          <div aria-hidden="true" className="hidden">
            <label htmlFor="security-website-trap">Leave empty</label>
            <input
              id="security-website-trap"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          {isVerified && humanPass ? (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[#18181B] bg-[#F4FCE8] px-3 py-2 text-xs font-bold text-[#15803D]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                Verified on {humanPass.hostname} until{' '}
                {new Date(humanPass.expiresAt).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
              <button
                type="button"
                onClick={handleResetVerification}
                className="rounded-md border border-[#18181B] bg-white px-2 py-0.5 text-[11px] font-extrabold text-[#18181B] hover:bg-[#FFD84D]"
              >
                Re-verify
              </button>
            </div>
          ) : (
            <div className="mt-3 space-y-2.5">
              <TurnstileWidget
                action="verify_human"
                resetNonce={resetNonce}
                onToken={setChallengeToken}
                onError={(msg) => setFeedback({ tone: 'error', text: msg })}
              />
              <button
                type="button"
                data-testid="verify-human-btn"
                disabled={verifying || !challengeToken}
                onClick={handleVerifyHuman}
                className="zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#FFD84D] px-3.5 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#B8F26B] disabled:cursor-not-allowed disabled:opacity-55"
              >
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{verifying ? 'Verifying...' : 'Confirm I Am Human'}</span>
              </button>
            </div>
          )}
        </div>

        {/* Column 2: Optional Google Sign-In (Firebase Auth) */}
        <div className="flex flex-col justify-between rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3.5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#3B5BFF] text-white"
                >
                  <UserCircle2 className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-[#18181B]">
                    Optional Google Sign-In
                  </h3>
                  <p className="text-[11px] font-semibold text-[#52525B]">
                    Guest mode stays open • Sign-in guarded by Turnstile
                  </p>
                </div>
              </div>
              <span className="zine-pill bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#18181B]">
                {user ? 'Signed In' : authConfigured ? 'Ready' : 'Setup Pending'}
              </span>
            </div>

            {user ? (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-[#18181B] bg-white p-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName}
                      className="h-9 w-9 shrink-0 rounded-full border-2 border-[#18181B] object-cover"
                    />
                  ) : (
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#18181B] bg-[#B8F26B] text-sm font-extrabold text-[#18181B]">
                      {user.displayName.slice(0, 1).toUpperCase()}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-extrabold text-[#18181B]">
                      {user.displayName}
                    </p>
                    <p className="truncate text-xs font-semibold text-[#52525B]">
                      {user.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  data-testid="google-signout-btn"
                  onClick={handleSignOut}
                  className="zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3 py-1.5 text-xs font-extrabold text-[#18181B] hover:bg-[#FFF1EE]"
                >
                  <LogOut className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="mt-3 space-y-2.5">
                <p className="text-xs font-medium leading-relaxed text-[#52525B]">
                  {authConfigured
                    ? 'Complete the Turnstile check on the left, then sign in with your Google account.'
                    : 'Guest mode is active with zero login required. Link a Firebase project (VITE_FIREBASE_*) to enable live Google Sign-In.'}
                </p>
                <button
                  type="button"
                  data-testid="google-signin-btn"
                  disabled={signingIn}
                  onClick={handleGoogleSignIn}
                  className="zine-btn inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#F3EFE4] disabled:cursor-not-allowed disabled:opacity-55"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-4 w-4 items-center justify-center rounded-full border border-[#18181B] bg-[#3B5BFF] text-[10px] font-extrabold text-white"
                  >
                    G
                  </span>
                  <span>
                    {signingIn
                      ? 'Opening Google...'
                      : authConfigured
                        ? 'Sign in with Google'
                        : 'Google Sign-In (Awaiting Firebase Setup)'}
                  </span>
                </button>
              </div>
            )}
          </div>

          <p className="mt-3 text-[11px] font-semibold text-[#52525B]">
            Active protections: Strict CSP • Origin-locked CORS • Honeypot trap • Rate limiting • CSV formula guard • Safe JSON parser
          </p>
        </div>
      </div>

      {feedback && (
        <p
          role={feedback.tone === 'error' ? 'alert' : 'status'}
          data-testid="security-panel-status"
          className={`mt-3 rounded-xl border-2 border-[#18181B] px-3 py-2 text-xs font-bold ${
            feedback.tone === 'error'
              ? 'bg-[#FFF1EE] text-[#C82A0E]'
              : feedback.tone === 'ok'
                ? 'bg-[#F4FCE8] text-[#15803D]'
                : 'bg-[#F3EFE4] text-[#18181B]'
          }`}
        >
          {feedback.text}
        </p>
      )}
    </div>
  );
}
