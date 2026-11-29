import type { GlossaryKey } from '../../../i18n/glossary';
import { useTranslation } from '../../../i18n/I18nContext';
import { GlossaryTerm } from '../../../shared/components/GlossaryTerm';
import { useLogQQuery } from '../hooks/useLogQQuery';
import { LogQVariantPanel } from './LogQVariantPanel';

function formatDeltaPp(delta: number): string {
  const pp = delta * 100;
  return `${pp >= 0 ? '+' : ''}${pp.toFixed(2)} pp`;
}

export function LogQLabView() {
  const { t } = useTranslation();
  const logqQuery = useLogQQuery();

  if (logqQuery.isLoading) {
    return (
      <div className="rounded-md border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-500">
        {t('status.loading')}
      </div>
    );
  }

  if (logqQuery.isError || !logqQuery.data) {
    return (
      <div className="rounded-md border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800">
        {t('status.errorGeneric')}
      </div>
    );
  }

  const data = logqQuery.data;
  const deltas: Array<{ label: string; value: number; glossary: GlossaryKey }> = [
    {
      label: t('logq.recallAtK', { k: data.k }),
      value: data.delta_recall_at_k,
      glossary: 'recallAtK',
    },
    { label: t('logq.ndcgAtK', { k: data.k }), value: data.delta_ndcg_at_k, glossary: 'ndcgAtK' },
    { label: t('logq.catalogCoverage'), value: data.delta_coverage, glossary: 'catalogCoverage' },
  ];

  return (
    <div className="space-y-5">
      {/* Delta KPI Strip */}
      <section className="grid grid-cols-1 divide-y divide-neutral-200 overflow-hidden rounded-md border border-neutral-200 bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
        {deltas.map((delta) => {
          const positive = delta.value >= 0;
          return (
            <div key={delta.label} className="p-4">
              <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                {t('logq.deltaBadge')} ·{' '}
                <GlossaryTerm term={delta.glossary}>{delta.label}</GlossaryTerm>
              </span>
              <p
                className={`mt-1.5 font-mono text-2xl font-semibold tabular-nums ${
                  positive ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {formatDeltaPp(delta.value)}
              </p>
            </div>
          );
        })}
      </section>

      {/* Side-by-Side Comparison */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <LogQVariantPanel k={data.k} variant={data.with_logq} />
        <LogQVariantPanel k={data.k} variant={data.without_logq} />
      </div>

      {/* Editorial Note */}
      <section className="rounded-md border border-neutral-200 bg-white p-5">
        <h4 className="text-sm font-semibold text-neutral-950">
          <GlossaryTerm term="logq">{t('logq.insightTitle')}</GlossaryTerm>
        </h4>
        <p className="mt-1.5 max-w-4xl text-xs leading-relaxed text-neutral-600">
          {t('logq.insightBody')}
        </p>
      </section>
    </div>
  );
}
