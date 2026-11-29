import type { FunnelInspectResponse } from '../../../api/types';
import type { GlossaryKey } from '../../../i18n/glossary';
import { useTranslation } from '../../../i18n/I18nContext';
import { GlossaryTerm } from '../../../shared/components/GlossaryTerm';
import { formatMs } from '../../../shared/formatters';

export interface FunnelPipelineBarProps {
  funnel: FunnelInspectResponse;
}

export function FunnelPipelineBar({ funnel }: FunnelPipelineBarProps) {
  const { t } = useTranslation();
  const { timings_ms: timings } = funnel;

  const stages: Array<{
    label: string;
    glossary?: GlossaryKey;
    ms: number;
    meta: string;
  }> = [
    {
      label: t('playground.stageLookup'),
      glossary: 'redisCache',
      ms: timings.user_lookup_ms,
      meta: timings.cache_hit ? t('playground.cacheHit') : t('playground.cacheMiss'),
    },
    {
      label: t('playground.stageUserTower'),
      glossary: 'twoTower',
      ms: timings.user_tower_ms,
      meta: '32-dim vector',
    },
    {
      label: t('playground.stageFaiss'),
      glossary: 'faiss',
      ms: timings.faiss_search_ms,
      meta: t('playground.candidatesCount', { count: funnel.stage1_candidates.length }),
    },
    {
      label: t('playground.stageEnrichment'),
      ms: timings.enrichment_ms,
      meta: t('playground.filteredOutCount', { count: funnel.filtered_out_count }),
    },
    {
      label: t('playground.stageRanking'),
      glossary: 'stage2Mlp',
      ms: timings.ranking_ms,
      meta: t('playground.finalTopKCount', { count: funnel.stage2_ranked.length }),
    },
  ];

  const totalSafe = Math.max(timings.total_ms, 0.01);

  return (
    <section className="overflow-hidden rounded-md border border-neutral-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-5 py-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-600">
          {t('playground.pipelineTitle')}
        </h3>

        <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
          <span
            className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-medium ${
              timings.cache_hit
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-amber-200 bg-amber-50 text-amber-800'
            }`}
          >
            <GlossaryTerm term="redisCache">
              {timings.cache_hit ? t('playground.cacheHit') : t('playground.cacheMiss')}
            </GlossaryTerm>
          </span>
          <span className="font-semibold text-neutral-900">
            {t('playground.totalLatency', { ms: formatMs(timings.total_ms) })}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 divide-y divide-neutral-200 md:grid-cols-5 md:divide-x md:divide-y-0">
        {stages.map((stage) => {
          const widthPct = Math.min(100, Math.max(4, (stage.ms / totalSafe) * 100));
          return (
            <div key={stage.label} className="flex flex-col justify-between p-4">
              <div>
                <p className="text-xs font-medium text-neutral-600">
                  {stage.glossary ? (
                    <GlossaryTerm term={stage.glossary}>{stage.label}</GlossaryTerm>
                  ) : (
                    stage.label
                  )}
                </p>
                <p className="mt-1.5 font-mono text-lg font-semibold text-neutral-950 tabular-nums">
                  {formatMs(stage.ms)}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-neutral-500">{stage.meta}</p>
              </div>
              <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-neutral-100">
                <div className="h-full bg-blue-700" style={{ width: `${widthPct}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
