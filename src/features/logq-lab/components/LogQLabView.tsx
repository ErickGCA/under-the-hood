import type { GlossaryKey } from '../../../i18n/glossary';
import { useTranslation } from '../../../i18n/I18nContext';
import { GlossaryTerm } from '../../../shared/components/GlossaryTerm';
import { Panel } from '../../../shared/components/Panel';
import { StatusNotice } from '../../../shared/components/StatusNotice';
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
    return <StatusNotice variant="loading">{t('status.loading')}</StatusNotice>;
  }

  if (logqQuery.isError || !logqQuery.data) {
    return <StatusNotice variant="error">{t('status.errorGeneric')}</StatusNotice>;
  }

  const data = logqQuery.data;
  // The corrected model leaning on popular items looks backwards next to the word "bias",
  // so explain it whenever the measured results show it.
  const correctionFavorsPopular =
    data.with_logq.avg_recommended_popularity > data.without_logq.avg_recommended_popularity;
  const deltas: Array<{ label: string; value: number; glossary: GlossaryKey }> = [
    {
      label: t('logq.recallAtK', { k: data.k }),
      value: data.delta_recall_at_k,
      glossary: 'recallAtK',
    },
    {
      label: t('logq.ndcgAtK', { k: data.k }),
      value: data.delta_ndcg_at_k,
      glossary: 'ndcgAtK',
    },
    { label: t('logq.catalogCoverage'), value: data.delta_coverage, glossary: 'catalogCoverage' },
  ];

  return (
    <div className="space-y-5">
      <Panel padded={false}>
        <div className="grid grid-cols-1 divide-y divide-neutral-200 md:grid-cols-3 md:divide-x md:divide-y-0">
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
        </div>
      </Panel>

      {correctionFavorsPopular && (
        <Panel title={t('logq.popularityNoteTitle')}>
          <p className="max-w-4xl text-sm leading-relaxed text-neutral-700">
            {t('logq.popularityNoteBody', { k: data.k })}
          </p>
        </Panel>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <LogQVariantPanel k={data.k} variant={data.with_logq} />
        <LogQVariantPanel k={data.k} variant={data.without_logq} />
      </div>

      <Panel title={<GlossaryTerm term="logq">{t('logq.insightTitle')}</GlossaryTerm>}>
        <p className="max-w-4xl text-xs leading-relaxed text-neutral-600">
          {t('logq.insightBody')}
        </p>
      </Panel>
    </div>
  );
}
