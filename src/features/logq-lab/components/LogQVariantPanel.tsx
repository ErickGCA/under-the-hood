import type { LogQVariantDTO } from '../../../api/types';
import type { GlossaryKey } from '../../../i18n/glossary';
import { useTranslation } from '../../../i18n/I18nContext';
import { getCuisineColor } from '../../../shared/colors';
import { GlossaryTerm } from '../../../shared/components/GlossaryTerm';
import { formatPercent } from '../../../shared/formatters';

export interface LogQVariantPanelProps {
  k: number;
  variant: LogQVariantDTO;
}

export function LogQVariantPanel({ k, variant }: LogQVariantPanelProps) {
  const { t } = useTranslation();

  const metrics: Array<{ label: string; value: string; glossary?: GlossaryKey }> = [
    {
      label: t('logq.recallAtK', { k }),
      value: formatPercent(variant.recall_at_k),
      glossary: 'recallAtK',
    },
    {
      label: t('logq.ndcgAtK', { k }),
      value: formatPercent(variant.ndcg_at_k),
      glossary: 'ndcgAtK',
    },
    {
      label: t('logq.catalogCoverage'),
      value: formatPercent(variant.catalog_coverage),
      glossary: 'catalogCoverage',
    },
    {
      label: t('logq.avgPopularity'),
      value: formatPercent(variant.avg_recommended_popularity),
    },
  ];

  return (
    <section className="rounded-md border border-neutral-200 bg-white p-5">
      <div className="flex items-center justify-between gap-2 border-b border-neutral-100 pb-3">
        <h3 className="text-sm font-semibold text-neutral-950">
          {variant.use_logq ? t('logq.withLogqTitle') : t('logq.withoutLogqTitle')}
        </h3>
        <span
          className={`rounded border px-2 py-0.5 font-mono text-[11px] font-medium ${
            variant.use_logq
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-neutral-200 bg-neutral-100 text-neutral-600'
          }`}
        >
          {variant.use_logq ? 'ON' : 'OFF'}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded border border-neutral-200 bg-neutral-50/70 p-3"
          >
            <span className="block text-xs text-neutral-600">
              {metric.glossary ? (
                <GlossaryTerm term={metric.glossary}>{metric.label}</GlossaryTerm>
              ) : (
                metric.label
              )}
            </span>
            <span className="mt-1 block font-mono text-xl font-semibold text-neutral-950 tabular-nums">
              {metric.value}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5">
        <h4 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-500">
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
                    <span className="truncate font-medium text-neutral-900">{item.name}</span>
                    <span className="hidden text-[11px] text-neutral-400 sm:inline">
                      ({item.cuisine})
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-neutral-700 tabular-nums">
                    {t('logq.shareLabel', { pct: item.recommended_pct.toFixed(1) })}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
                  <div
                    className={`h-full ${variant.use_logq ? 'bg-blue-700' : 'bg-neutral-400'}`}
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
