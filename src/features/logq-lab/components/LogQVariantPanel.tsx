import type { LogQVariantDTO } from '../../../api/types';
import { useTranslation } from '../../../i18n/I18nContext';
import { getCuisineColor } from '../../../shared/colors';
import { formatPercent } from '../../../shared/formatters';

export interface LogQVariantPanelProps {
  k: number;
  variant: LogQVariantDTO;
}

export function LogQVariantPanel({ k, variant }: LogQVariantPanelProps) {
  const { t } = useTranslation();
  const accentBorder = variant.use_logq ? 'border-emerald-500/30' : 'border-amber-500/30';
  const accentText = variant.use_logq ? 'text-emerald-300' : 'text-amber-300';
  const accentBar = variant.use_logq ? 'bg-emerald-400' : 'bg-amber-400';

  const metrics = [
    { label: t('logq.recallAtK', { k }), value: formatPercent(variant.recall_at_k) },
    { label: t('logq.ndcgAtK', { k }), value: formatPercent(variant.ndcg_at_k) },
    { label: t('logq.catalogCoverage'), value: formatPercent(variant.catalog_coverage) },
    {
      label: t('logq.avgPopularity'),
      value: formatPercent(variant.avg_recommended_popularity),
    },
  ];

  return (
    <section className={`rounded-2xl border ${accentBorder} bg-slate-900/70 p-5`}>
      <h3 className={`text-base font-semibold ${accentText}`}>
        {variant.use_logq ? t('logq.withLogqTitle') : t('logq.withoutLogqTitle')}
      </h3>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-slate-800 bg-slate-950/80 p-3"
          >
            <span className="block text-xs text-slate-400">{metric.label}</span>
            <span className="mt-1 block font-mono text-xl font-bold text-white">
              {metric.value}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5">
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          {t('logq.topItemsTitle')}
        </h4>
        <div className="space-y-3">
          {variant.top_items.map((item) => {
            const color = getCuisineColor(item.cuisine);
            const barWidth = Math.min(100, Math.max(2, item.recommended_pct));
            return (
              <div key={item.restaurant_id} className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                    <span className="truncate font-medium text-slate-200">{item.name}</span>
                    <span className="hidden text-[11px] text-slate-500 sm:inline">
                      ({item.cuisine})
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-slate-300">
                    {t('logq.shareLabel', { pct: item.recommended_pct.toFixed(1) })}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full rounded-full ${accentBar}`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
