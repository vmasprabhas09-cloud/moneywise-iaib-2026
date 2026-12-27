import { AlertTriangle, BellRing, CheckCircle2, Info, ShieldAlert } from 'lucide-react';
import type { AlertSeverity, SmartAlert } from '../../types/moneywise';

interface SmartAlertsPanelProps {
  alerts: SmartAlert[];
}

const SEVERITY_STYLES: Record<
  AlertSeverity,
  { card: string; badge: string; label: string; Icon: typeof Info }
> = {
  info: {
    card: 'bg-white',
    badge: 'bg-[#3B5BFF] text-white',
    label: 'Insight',
    Icon: Info,
  },
  success: {
    card: 'bg-[#F4FCE8]',
    badge: 'bg-[#B8F26B] text-[#18181B]',
    label: 'On Track',
    Icon: CheckCircle2,
  },
  warning: {
    card: 'bg-[#FFFBEA]',
    badge: 'bg-[#FFD84D] text-[#18181B]',
    label: 'Watch',
    Icon: AlertTriangle,
  },
  danger: {
    card: 'bg-[#FFF1EE]',
    badge: 'bg-[#FF6B4A] text-white',
    label: 'Alert',
    Icon: ShieldAlert,
  },
};

export function SmartAlertsPanel({ alerts }: SmartAlertsPanelProps) {
  return (
    <section aria-labelledby="smart-alerts-heading" className="min-w-0">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#FFD84D]"
          >
            <BellRing className="h-4 w-4 text-[#18181B]" />
          </span>
          <h2
            id="smart-alerts-heading"
            className="font-display text-xl font-extrabold text-[#18181B]"
          >
            Smart Alerts
          </h2>
        </div>
        <span className="zine-pill bg-[#F3EFE4] px-2.5 py-0.5 text-xs font-bold text-[#52525B]">
          Live recalculation • Last 7 days = This week
        </span>
      </div>

      <div
        data-testid="smart-alerts-list"
        className="grid grid-cols-1 gap-3 md:grid-cols-3"
      >
        {alerts.map((alert) => {
          const style = SEVERITY_STYLES[alert.severity] ?? SEVERITY_STYLES.info;
          const { Icon } = style;
          return (
            <article
              key={alert.id}
              data-testid="smart-alert-item"
              className={`zine-card flex min-w-0 flex-col justify-between gap-2 p-4 ${style.card}`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold text-[#18181B]">
                  {alert.title}
                </h3>
                <span
                  className={`zine-pill inline-flex shrink-0 items-center gap-1 px-2 py-0.5 text-[11px] font-extrabold ${style.badge}`}
                >
                  <Icon className="h-3 w-3" aria-hidden="true" />
                  {style.label}
                </span>
              </div>
              <p className="text-sm font-medium leading-snug text-[#18181B]">
                {alert.message}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
