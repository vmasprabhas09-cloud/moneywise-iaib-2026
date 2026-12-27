import { useState } from 'react';
import {
  CheckCircle2,
  Lock,
  LogOut,
  ShieldCheck,
  UserCircle2,
} from 'lucide-react';
import {
  AuthUserProfile,
  isGoogleAuthConfigured,
  signInWithGooglePopup,
  signOutFromGoogle,
} from '../../lib/firebaseAuth';
import { EntryMode, HumanVerificationPass } from '../../lib/security';
import { playSfx } from '../../lib/sound';

interface SecurityPanelProps {
  entryMode: EntryMode;
  user: AuthUserProfile | null;
  humanPass: HumanVerificationPass | null;
  onUserSignedIn: (user: AuthUserProfile) => void;
  onLockAndLogout: () => void;
}

export function SecurityPanel({
  entryMode,
  user,
  humanPass,
  onUserSignedIn,
  onLockAndLogout,
}: SecurityPanelProps) {
  const [signingIn, setSigningIn] = useState(false);
  const [feedback, setFeedback] = useState<{
    tone: 'ok' | 'error' | 'info';
    text: string;
  } | null>(null);

  const authConfigured = isGoogleAuthConfigured();
  const isVerified = Boolean(humanPass && humanPass.expiresAt > Date.now());

  const handleUpgradeToGoogle = async () => {
    setSigningIn(true);
    setFeedback(null);
    const res = await signInWithGooglePopup();
    setSigningIn(false);

    if (!res.ok) {
      playSfx('error');
      setFeedback({ tone: 'error', text: res.error });
      return;
    }

    playSfx('celebrate');
    onUserSignedIn(res.user);
    setFeedback({
      tone: 'ok',
      text: `Signed in with Google as ${res.user.email}.`,
    });
  };

  const handleLock = async () => {
    playSfx('click');
    await signOutFromGoogle();
    onLockAndLogout();
  };

  return (
    <div
      id="security-account-panel"
      data-testid="security-account-panel"
      className="mt-4 rounded-2xl border-2 border-[#18181B] bg-white p-4 shadow-[4px_4px_0px_#18181B]"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Session Verification Status */}
        <div className="rounded-xl border-2 border-[#18181B] bg-[#F4FCE8] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#B8F26B]"
              >
                <ShieldCheck className="h-4 w-4 text-[#18181B]" />
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-[#18181B]">
                  Bot Protection Verified
                </h3>
                <p className="text-[11px] font-semibold text-[#52525B]">
                  Cloudflare Turnstile + Worker HMAC session pass
                </p>
              </div>
            </div>
            <span className="zine-pill bg-[#B8F26B] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#18181B]">
              {isVerified ? 'Active' : 'Expired'}
            </span>
          </div>

          {humanPass && (
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              Verified on {humanPass.hostname} until{' '}
              {new Date(humanPass.expiresAt).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          )}
          <p className="mt-2 text-[11px] font-semibold text-[#52525B]">
            Active protections: Mandatory Turnstile Gate • Origin-locked CORS • Honeypot • Rate limiting • Strict CSP • CSV formula guard • Safe JSON parser
          </p>
        </div>

        {/* Account & Lock Controls */}
        <div className="flex flex-col justify-between gap-3 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              {user?.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName}
                  className="h-9 w-9 shrink-0 rounded-full border-2 border-[#18181B] object-cover"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#18181B] bg-[#3B5BFF] text-white"
                >
                  <UserCircle2 className="h-5 w-5" />
                </span>
              )}
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold text-[#18181B]">
                  {user ? user.displayName : 'Guest Session'}
                </p>
                <p className="truncate text-xs font-semibold text-[#52525B]">
                  {user
                    ? user.email
                    : entryMode === 'guest'
                      ? 'Local browser storage only'
                      : 'Signed in'}
                </p>
              </div>
            </div>

            <span className="zine-pill bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#18181B]">
              {user ? 'Google' : 'Guest'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!user && authConfigured && (
              <button
                type="button"
                data-testid="google-signin-btn"
                disabled={signingIn}
                onClick={handleUpgradeToGoogle}
                className="zine-btn inline-flex items-center gap-2 rounded-xl bg-[#3B5BFF] px-3 py-2 text-xs font-extrabold text-white hover:bg-[#2E4AE6] disabled:cursor-not-allowed disabled:opacity-55"
              >
                <span
                  aria-hidden="true"
                  className="flex h-4 w-4 items-center justify-center rounded-full border border-[#18181B] bg-white text-[10px] font-extrabold text-[#3B5BFF]"
                >
                  G
                </span>
                <span>{signingIn ? 'Opening Google...' : 'Switch to Google Login'}</span>
              </button>
            )}

            <button
              type="button"
              data-testid="lock-logout-btn"
              onClick={handleLock}
              className="zine-btn inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#FFF1EE] hover:text-[#C82A0E]"
            >
              {user ? (
                <>
                  <LogOut className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Sign Out &amp; Lock</span>
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Exit / Return to Login</span>
                </>
              )}
            </button>
          </div>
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
