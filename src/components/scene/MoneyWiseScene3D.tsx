import { useEffect, useRef, useState } from 'react';
import type { MoneyWiseScene3DProps } from '../../types/moneywise';
import { playSfx } from '../../lib/sound';
import { buildMoneyWiseScene, type MoneyWiseSceneController } from './sceneBuilder';

function round2(value: number): number {
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  return Object.is(rounded, -0) ? 0 : rounded;
}

function formatInrDisplay(amount: number): string {
  const normalized = round2(Number.isFinite(amount) ? amount : 0);
  const formatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: Number.isInteger(normalized) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(normalized));
  return normalized < 0 ? `-₹${formatted}` : `₹${formatted}`;
}

const BUDGET_BADGE_MAP: Record<
  MoneyWiseScene3DProps['budgetStatus'],
  { label: string; dotClass: string }
> = {
  unset: {
    label: 'Ready',
    dotClass: 'bg-[#3B5BFF]',
  },
  'on-track': {
    label: 'On Track',
    dotClass: 'bg-[#B8F26B]',
  },
  caution: {
    label: 'Caution',
    dotClass: 'bg-[#FFD84D]',
  },
  over: {
    label: 'Over Budget',
    dotClass: 'bg-[#FF6B4A]',
  },
};

export function MoneyWiseScene3D({
  progressPercent,
  currentBalance,
  goalTarget,
  goalTitle,
  streakDays,
  budgetStatus,
  lastImpulse,
}: MoneyWiseScene3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const controllerRef = useRef<MoneyWiseSceneController | null>(null);
  const lastHandledImpulseRef = useRef<string | null>(null);

  const safeProgress = Math.max(
    0,
    Math.min(100, Number.isFinite(progressPercent) ? round2(progressPercent) : 0)
  );
  const safeStreak = Math.max(0, Number.isFinite(streakDays) ? Math.floor(streakDays) : 0);

  const latestPropsRef = useRef<MoneyWiseScene3DProps>({
    progressPercent: safeProgress,
    currentBalance,
    goalTarget,
    goalTitle,
    streakDays: safeStreak,
    budgetStatus,
    lastImpulse,
  });
  latestPropsRef.current = {
    progressPercent: safeProgress,
    currentBalance,
    goalTarget,
    goalTitle,
    streakDays: safeStreak,
    budgetStatus,
    lastImpulse,
  };

  const [webglStatus, setWebglStatus] = useState<'active' | 'fallback'>('active');
  const [isHovered, setIsHovered] = useState(false);
  const [fallbackPulse, setFallbackPulse] = useState(false);
  const [impulseBanner, setImpulseBanner] = useState<'in' | 'out' | null>(null);

  const pulseTimerRef = useRef<number | null>(null);

  const triggerPulseBadge = () => {
    setFallbackPulse(true);
    if (pulseTimerRef.current !== null) {
      window.clearTimeout(pulseTimerRef.current);
    }
    pulseTimerRef.current = window.setTimeout(() => {
      setFallbackPulse(false);
      pulseTimerRef.current = null;
    }, 420);
  };

  // Initialize WebGL scene & ResizeObserver
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let controller: MoneyWiseSceneController | null = null;

    try {
      // Pre-check context silently to prevent Three.js internal console.error on unsupported hosts
      const contextAttrs: WebGLContextAttributes = {
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      };
      const gl =
        canvas.getContext('webgl2', contextAttrs) ??
        canvas.getContext('webgl', contextAttrs);
      if (!gl) {
        setWebglStatus('fallback');
        return;
      }

      controller = buildMoneyWiseScene(canvas, {
        onHoverChange: (hovering) => setIsHovered(hovering),
        onVaultClick: () => {
          playSfx('jar');
          triggerPulseBadge();
        },
      });
      controllerRef.current = controller;
      controller.updateState(latestPropsRef.current);

      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        controller.resize(rect.width, rect.height);
      }
      setWebglStatus('active');
    } catch {
      controllerRef.current = null;
      setWebglStatus('fallback');
      return;
    }

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver((entries) => {
            const entry = entries[0];
            if (!entry || !controllerRef.current) return;
            const { width, height } = entry.contentRect;
            if (width > 0 && height > 0) {
              controllerRef.current.resize(width, height);
            }
          })
        : null;

    observer?.observe(container);

    return () => {
      observer?.disconnect();
      controller?.dispose();
      controllerRef.current = null;
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
        pulseTimerRef.current = null;
      }
    };
  }, []);

  // Sync scene props on every update
  useEffect(() => {
    controllerRef.current?.updateState({
      progressPercent: safeProgress,
      currentBalance,
      goalTarget,
      goalTitle,
      streakDays: safeStreak,
      budgetStatus,
      lastImpulse,
    });
  }, [safeProgress, currentBalance, goalTarget, goalTitle, safeStreak, budgetStatus, lastImpulse]);

  // Trigger immediate visual impulse when a new transaction occurs
  useEffect(() => {
    if (!lastImpulse) return;
    const impulseKey = `${lastImpulse.id}:${lastImpulse.timestamp}`;
    if (lastHandledImpulseRef.current === impulseKey) return;
    lastHandledImpulseRef.current = impulseKey;

    controllerRef.current?.triggerImpulse(lastImpulse.type);
    setImpulseBanner(lastImpulse.type);
    const timer = window.setTimeout(() => {
      setImpulseBanner(null);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [lastImpulse]);

  const handleResetView = () => {
    playSfx('click');
    controllerRef.current?.resetView();
  };

  const handleSpinJar = () => {
    playSfx('jar');
    controllerRef.current?.triggerSpin();
    triggerPulseBadge();
  };

  const formattedBalance = formatInrDisplay(currentBalance);
  const displayTitle = goalTitle.trim() ? goalTitle : 'Your Vault';
  const formattedTarget = goalTarget !== null ? formatInrDisplay(goalTarget) : 'No goal set';
  const budgetMeta = BUDGET_BADGE_MAP[budgetStatus] ?? BUDGET_BADGE_MAP.unset;
  const coinCount =
    safeProgress <= 0 ? 0 : Math.min(16, Math.max(1, Math.round((safeProgress / 100) * 16)));

  const ariaLabel = `Interactive 3D savings vault for ${displayTitle}: ${safeProgress}% complete, current balance ${formattedBalance}, target ${formattedTarget}, ${safeStreak} day no-spend streak, budget status ${budgetMeta.label}.`;

  return (
    <section
      ref={containerRef}
      data-testid="scene-3d-container"
      data-webgl-status={webglStatus}
      data-progress={safeProgress}
      aria-label={ariaLabel}
      className="relative h-[280px] w-full overflow-hidden rounded-2xl border-2 border-[#18181B] bg-gradient-to-br from-[#FBF8F1] via-[#F7F1E3] to-[#EFE6D2] shadow-[4px_4px_0px_#18181B] sm:h-[360px]"
    >
      {/* Subtle editorial grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(#18181B 0.75px, transparent 0.75px)',
          backgroundSize: '18px 18px',
        }}
      />

      {webglStatus === 'active' ? (
        <canvas
          ref={canvasRef}
          data-testid="scene-3d-canvas"
          className="relative z-10 block h-full w-full touch-none"
        />
      ) : (
        <div
          role="img"
          aria-label={`Savings vault illustration: ${safeProgress}% filled toward ${displayTitle}`}
          className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 text-center"
        >
          <div
            className={`flex flex-col items-center rounded-2xl border-2 border-[#18181B] bg-white px-5 py-4 shadow-[4px_4px_0px_#18181B] transition-transform duration-300 ${
              fallbackPulse ? '-translate-y-2 scale-105' : ''
            }`}
          >
            <svg
              width="72"
              height="84"
              viewBox="0 0 72 84"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect x="16" y="6" width="40" height="10" rx="4" fill="#FFD84D" stroke="#18181B" strokeWidth="2.5" />
              <rect x="12" y="16" width="48" height="58" rx="12" fill="#E8F4FF" stroke="#18181B" strokeWidth="2.5" />
              <rect
                x="15"
                y={Math.max(20, 70 - Math.round((safeProgress / 100) * 48))}
                width="42"
                height={Math.max(4, Math.round((safeProgress / 100) * 48))}
                rx="6"
                fill="#FFD84D"
              />
              <ellipse cx="36" cy="77" rx="26" ry="3" fill="#18181B" />
            </svg>
            <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#52525B]">
              Editorial Vault Preview ({coinCount}/16 coins)
            </p>
            <p className="mt-0.5 text-sm font-extrabold text-[#18181B]">
              {displayTitle} · {safeProgress}%
            </p>
          </div>
        </div>
      )}

      {/* Top-left Live HUD Pill */}
      <div className="pointer-events-none absolute left-3 top-3 z-20 flex max-w-[calc(100%-24px)] flex-wrap items-center gap-1.5 sm:left-4 sm:top-4 sm:gap-2">
        <div className="flex items-center gap-2 rounded-xl border-2 border-[#18181B] bg-white/95 px-2.5 py-1.5 shadow-[2px_2px_0px_#18181B] backdrop-blur-sm sm:px-3">
          <span
            aria-hidden="true"
            className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-[#18181B] ${budgetMeta.dotClass}`}
          />
          <span className="max-w-[110px] truncate text-xs font-extrabold text-[#18181B] sm:max-w-[160px] sm:text-sm">
            {displayTitle}
          </span>
          <span className="rounded-md border border-[#18181B] bg-[#FFD84D] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#18181B]">
            {goalTarget !== null ? `${safeProgress}%` : 'Setup'}
          </span>
        </div>

        <div className="flex items-center gap-2 rounded-xl border-2 border-[#18181B] bg-white/95 px-2.5 py-1.5 font-mono text-[11px] font-bold text-[#18181B] shadow-[2px_2px_0px_#18181B] backdrop-blur-sm sm:text-xs">
          <span>{formattedBalance}</span>
          <span className="text-[#52525B]" aria-hidden="true">
            •
          </span>
          <span className="font-sans font-bold text-[#18181B]">
            {safeStreak}d streak
          </span>
        </div>

        {safeProgress >= 100 && (
          <div className="rounded-xl border-2 border-[#18181B] bg-[#B8F26B] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#18181B] shadow-[2px_2px_0px_#18181B]">
            Goal Unlocked!
          </div>
        )}

        {impulseBanner && (
          <div
            className={`rounded-xl border-2 border-[#18181B] px-2.5 py-1 text-[11px] font-extrabold shadow-[2px_2px_0px_#18181B] ${
              impulseBanner === 'in' ? 'bg-[#B8F26B] text-[#18181B]' : 'bg-[#FF6B4A] text-white'
            }`}
          >
            {impulseBanner === 'in' ? '+ Coin Added' : 'Spend Logged'}
          </div>
        )}
      </div>

      {/* Bottom-left subtle interactive hint */}
      <div className="pointer-events-none absolute bottom-3 left-3 z-20 hidden sm:block">
        <span className="inline-block rounded-lg border border-[#18181B]/30 bg-white/80 px-2 py-1 text-[11px] font-semibold text-[#52525B] backdrop-blur-sm">
          {isHovered ? 'Click jar to bounce & spin!' : 'Drag to orbit • Click jar'}
        </span>
      </div>

      {/* Bottom-right accessible scene controls */}
      <div className="absolute bottom-3 right-3 z-20 flex items-center gap-2 sm:bottom-4 sm:right-4">
        <button
          type="button"
          data-testid="scene-reset-view-btn"
          onClick={handleResetView}
          className="rounded-xl border-2 border-[#18181B] bg-white px-2.5 py-1.5 text-xs font-bold text-[#18181B] shadow-[2px_2px_0px_#18181B] transition-transform hover:-translate-y-0.5 active:translate-y-0"
        >
          Reset View
        </button>
        <button
          type="button"
          data-testid="scene-spin-btn"
          aria-label="Spin Jar"
          onClick={handleSpinJar}
          className="rounded-xl border-2 border-[#18181B] bg-[#FFD84D] px-2.5 py-1.5 text-xs font-extrabold text-[#18181B] shadow-[2px_2px_0px_#18181B] transition-transform hover:-translate-y-0.5 active:translate-y-0"
        >
          Spin Jar
        </button>
      </div>
    </section>
  );
}

export default MoneyWiseScene3D;
