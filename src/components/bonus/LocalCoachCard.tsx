import { useState } from 'react';
import { Bot, MessageCircleQuestion, Sparkles } from 'lucide-react';
import type { LocalCoachReport } from '../../types/moneywise';
import { playSfx } from '../../lib/sound';

interface LocalCoachCardProps {
  report: LocalCoachReport;
}

const TONE_BADGES = {
  positive: 'bg-[#B8F26B] text-[#18181B]',
  caution: 'bg-[#FF6B4A] text-white',
  neutral: 'bg-[#F3EFE4] text-[#18181B]',
} as const;

export function LocalCoachCard({ report }: LocalCoachCardProps) {
  const [selectedQaId, setSelectedQaId] = useState<string>(
    report.qaItems[0]?.id ?? ''
  );

  const activeQa =
    report.qaItems.find((item) => item.id === selectedQaId) ?? report.qaItems[0];

  return (
    <section
      data-testid="local-coach-card"
      aria-labelledby="local-coach-heading"
      className="zine-card-muted min-w-0 p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#3B5BFF] text-white"
          >
            <Bot className="h-4 w-4" />
          </span>
          <div>
            <h2
              id="local-coach-heading"
              className="font-display text-lg font-extrabold text-[#18181B]"
            >
              Local Money Coach
            </h2>
            <p className="text-xs font-semibold text-[#52525B]">
              100% client-side analysis • Zero external APIs
            </p>
          </div>
        </div>

        <span className="zine-pill inline-flex items-center gap-1 bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#18181B]">
          <Sparkles className="h-3 w-3 text-[#3B5BFF]" aria-hidden="true" />
          On-Device Insights
        </span>
      </div>

      {/* Coach Headline */}
      <div className="mt-3 rounded-xl border-2 border-[#18181B] bg-white p-3.5">
        <p className="text-sm font-extrabold text-[#18181B]">
          {report.coachHeadline}
        </p>
        <p className="mt-1 text-xs font-semibold text-[#52525B]">
          {report.weeklyComparison.summary}
        </p>
      </div>

      {/* Insights & Top Leak Simulation */}
      <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-3">
        {report.insights.map((insight) => (
          <article
            key={insight.id}
            className="flex min-w-0 flex-col gap-1.5 rounded-xl border-2 border-[#18181B] bg-white p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-extrabold text-[#18181B]">
                {insight.title}
              </h3>
              <span
                className={`rounded-md border border-[#18181B] px-1.5 py-0.5 text-[10px] font-extrabold uppercase ${
                  TONE_BADGES[insight.tone]
                }`}
              >
                {insight.tone}
              </span>
            </div>
            <p className="text-xs font-medium leading-snug text-[#52525B]">
              {insight.detail}
            </p>
          </article>
        ))}
      </div>

      {/* Interactive Quick-Question Chips */}
      <div className="mt-4 rounded-xl border-2 border-[#18181B] bg-white p-3.5">
        <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#52525B]">
          <MessageCircleQuestion className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Ask your local coach</span>
        </div>

        <div className="mt-2 flex flex-wrap gap-2">
          {report.qaItems.map((qa) => {
            const isSelected = activeQa?.id === qa.id;
            return (
              <button
                key={qa.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  playSfx('click');
                  setSelectedQaId(qa.id);
                }}
                className={`zine-btn rounded-xl px-3 py-1.5 text-xs font-extrabold ${
                  isSelected
                    ? 'bg-[#FFD84D] text-[#18181B]'
                    : 'bg-[#FBF8F1] text-[#18181B] hover:bg-[#F3EFE4]'
                }`}
              >
                {qa.question}
              </button>
            );
          })}
        </div>

        {activeQa && (
          <div className="mt-3 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3">
            <p className="text-xs font-extrabold text-[#3B5BFF]">
              {activeQa.question}
            </p>
            <p className="mt-1 text-sm font-semibold leading-snug text-[#18181B]">
              {activeQa.answer}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
