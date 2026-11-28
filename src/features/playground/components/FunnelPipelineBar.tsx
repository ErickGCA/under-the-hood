import { ArrowRight, Database, Zap } from 'lucide-react';
import type { FunnelInspectResponse } from '../../../api/types';
import { useTranslation } from '../../../i18n/I18nContext';
import { formatMs } from '../../../shared/formatters';

export interface FunnelPipelineBarProps {
  funnel: FunnelInspectResponse;
}

export function FunnelPipelineBar({ funnel }: FunnelPipelineBarProps) {
  const { t } = useTranslation();
  const { timings_ms: timings } = funnel;

  const stages = [
    {
      label: t('playground.stageLookup'),
      ms: timings.user_lookup_ms,
      meta: timings.cache_hit ? t('playground.cacheHit') : t('playground.cacheMiss'),
      barClass: timings.cache_hit ? 'bg-emerald-400' : 'bg-amber-400',
    },
    {
      label: t('playground.stageUserTower'),
      ms: timings.user_tower_ms,
      meta: 'PyTorch MLP',
      barClass: 'bg-sky-400',
    },
    {
      label: t('playground.stageFaiss'),
      ms: timings.faiss_search_ms,
      meta: t('playground.candidatesCount', { count: funnel.stage1_candidates.length }),
      barClass: 'bg-violet-400',
    },
    {
      label: t('playground.stageEnrichment'),
      ms: timings.enrichment_ms,
      meta: t('playground.filteredOutCount', { count: funnel.filtered_out_count }),
      barClass: 'bg-cyan-400',
    },
    {
      label: t('playground.stageRanking'),
      ms: timings.ranking_ms,
      meta: t('playground.finalTopKCount', { count: funnel.stage2_ranked.length }),
      barClass: 'bg-emerald-400',
    },
  ];

  const totalSafe = Math.max(timings.total_ms, 0.01);

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Database className="h-4 w-4 text-sky-400" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-white">{t('playground.pipelineTitle')}</h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${
              timings.cache_hit
                ? 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30'
                : 'bg-amber-500/15 text-amber-300 ring-amber-500/30'
            }`}
          >
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            {timings.cache_hit ? t('playground.cacheHit') : t('playground.cacheMiss')}
          </span>
          <span className="rounded-full bg-slate-800 px-3 py-1 font-mono text-xs text-slate-200 ring-1 ring-slate-700">
            {t('playground.totalLatency', { ms: formatMs(timings.total_ms) })}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
        {stages.map((stage, idx) => {
          const widthPct = Math.min(100, Math.max(6, (stage.ms / totalSafe) * 100));
          return (
            <div
              key={stage.label}
              className="relative flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950/80 p-3.5"
            >
              <div>
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-medium text-slate-300">{stage.label}</span>
                  {idx < stages.length - 1 && (
                    <ArrowRight
                      className="hidden h-3.5 w-3.5 text-slate-600 md:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="mt-1.5 font-mono text-lg font-semibold text-white">
                  {formatMs(stage.ms)}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">{stage.meta}</p>
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full ${stage.barClass}`}
                  style={{ width: `${widthPct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
