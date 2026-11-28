import { Lightbulb, TrendingDown, TrendingUp } from 'lucide-react';
import { useTranslation } from '../../../i18n/I18nContext';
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
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center text-sm text-slate-400">
        {t('status.loading')}
      </div>
    );
  }

  if (logqQuery.isError || !logqQuery.data) {
    return (
      <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6 text-sm text-rose-200">
        {t('status.errorGeneric')}
      </div>
    );
  }

  const data = logqQuery.data;
  const deltas = [
    { label: t('logq.recallAtK', { k: data.k }), value: data.delta_recall_at_k },
    { label: t('logq.ndcgAtK', { k: data.k }), value: data.delta_ndcg_at_k },
    { label: t('logq.catalogCoverage'), value: data.delta_coverage },
  ];

  return (
    <div className="space-y-6">
      {/* Delta KPI Row */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {deltas.map((delta) => {
          const positive = delta.value >= 0;
          return (
            <div
              key={delta.label}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4"
            >
              <span className="text-xs font-medium text-slate-400">
                {t('logq.deltaBadge')} · {delta.label}
              </span>
              <div className="mt-1.5 flex items-center gap-2">
                {positive ? (
                  <TrendingUp className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <TrendingDown className="h-5 w-5 text-amber-400" aria-hidden="true" />
                )}
                <span
                  className={`font-mono text-2xl font-bold ${
                    positive ? 'text-emerald-300' : 'text-amber-300'
                  }`}
                >
                  {formatDeltaPp(delta.value)}
                </span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Side-by-side Variants */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <LogQVariantPanel k={data.k} variant={data.with_logq} />
        <LogQVariantPanel k={data.k} variant={data.without_logq} />
      </div>

      {/* Didactic Insight Callout */}
      <section className="rounded-2xl border border-sky-500/30 bg-sky-500/10 p-5">
        <div className="flex items-start gap-3">
          <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-sky-300" aria-hidden="true" />
          <div>
            <h4 className="text-sm font-semibold text-sky-200">{t('logq.insightTitle')}</h4>
            <p className="mt-1 text-xs leading-relaxed text-sky-100/80">{t('logq.insightBody')}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
