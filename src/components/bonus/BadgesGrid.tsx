import { Award, Lock, CheckCircle2 } from 'lucide-react';
import type { BadgeItem } from '../../types/moneywise';

interface BadgesGridProps {
  badges: BadgeItem[];
}

export function BadgesGrid({ badges }: BadgesGridProps) {
  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <section
      data-testid="badges-grid"
      aria-labelledby="badges-grid-heading"
      className="zine-card min-w-0 bg-white p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#3B5BFF] text-white"
          >
            <Award className="h-4 w-4" />
          </span>
          <div>
            <h2
              id="badges-grid-heading"
              className="font-display text-lg font-extrabold text-[#18181B]"
            >
              Savings Milestones
            </h2>
            <p className="text-xs font-semibold text-[#52525B]">
              Unlock badges as your habits grow
            </p>
          </div>
        </div>

        <span className="font-mono-num tabular-nums zine-pill bg-[#FFD84D] px-2.5 py-0.5 text-xs font-extrabold text-[#18181B]">
          {unlockedCount}/{badges.length} Unlocked
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {badges.map((badge) => (
          <article
            key={badge.id}
            data-badge-id={badge.id}
            data-unlocked={badge.unlocked ? 'true' : 'false'}
            className={`flex min-w-0 items-start gap-2.5 rounded-xl border-2 p-3 transition-colors ${
              badge.unlocked
                ? 'border-[#18181B] bg-[#F4FCE8] shadow-[2px_2px_0px_#18181B]'
                : 'border-dashed border-[#18181B]/45 bg-[#FBF8F1] opacity-75'
            }`}
          >
            <span
              aria-hidden="true"
              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] ${
                badge.unlocked
                  ? 'bg-[#B8F26B] text-[#18181B]'
                  : 'bg-[#F3EFE4] text-[#52525B]'
              }`}
            >
              {badge.unlocked ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <Lock className="h-3.5 w-3.5" />
              )}
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="text-xs font-extrabold text-[#18181B]">
                  {badge.title}
                </h3>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] font-extrabold uppercase ${
                    badge.unlocked
                      ? 'bg-[#B8F26B] text-[#18181B]'
                      : 'bg-[#E4E0D3] text-[#52525B]'
                  }`}
                >
                  {badge.unlocked ? 'Unlocked' : 'Locked'}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] font-medium leading-snug text-[#52525B]">
                {badge.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
