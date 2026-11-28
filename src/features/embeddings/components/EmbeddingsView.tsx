import { Pause, Play, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { EmbeddingPointDTO, FunnelInspectResponse } from '../../../api/types';
import { useTranslation } from '../../../i18n/I18nContext';
import { getCuisineColor } from '../../../shared/colors';
import { formatPercent } from '../../../shared/formatters';
import { useEmbeddingsQuery, useTrainingEpochsQuery } from '../hooks/useEmbeddingQueries';
import { computeBounds, getTopCuisines } from '../utils/projection';
import { EmbeddingScatterSvg } from './EmbeddingScatterSvg';

export interface EmbeddingsViewProps {
  liveFunnel?: FunnelInspectResponse;
}

type EmbeddingMode = 'live' | 'timemachine';

export function EmbeddingsView({ liveFunnel }: EmbeddingsViewProps) {
  const { t } = useTranslation();
  const [mode, setMode] = useState<EmbeddingMode>('timemachine');
  const [epochIndex, setEpochIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hoveredPoint, setHoveredPoint] = useState<EmbeddingPointDTO | null>(null);

  const embeddingsQuery = useEmbeddingsQuery();
  const epochsQuery = useTrainingEpochsQuery();

  const epochs = useMemo(() => epochsQuery.data?.epochs ?? [], [epochsQuery.data]);
  const safeEpochIndex = Math.min(epochIndex, Math.max(0, epochs.length - 1));
  const activeEpoch = epochs[safeEpochIndex];

  // Auto-advance epochs while playing in Time Machine mode.
  useEffect(() => {
    if (!isPlaying || mode !== 'timemachine' || epochs.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setEpochIndex((prev) => (prev + 1) % epochs.length);
    }, 1200);
    return () => window.clearInterval(timer);
  }, [isPlaying, mode, epochs.length]);

  // Fixed shared bounds across all epochs so cluster motion is visually accurate.
  const sharedEpochBounds = useMemo(() => {
    const allPoints = epochs.flatMap((ep) => ep.points);
    return allPoints.length > 0 ? computeBounds(allPoints) : undefined;
  }, [epochs]);

  const highlightedIds = useMemo(() => {
    if (!liveFunnel) return undefined;
    return new Set(liveFunnel.stage2_ranked.map((item) => item.restaurant.restaurant_id));
  }, [liveFunnel]);

  const activePoints = useMemo(
    () => (mode === 'live' ? (embeddingsQuery.data ?? []) : (activeEpoch?.points ?? [])),
    [mode, embeddingsQuery.data, activeEpoch],
  );

  const topCuisines = useMemo(() => getTopCuisines(activePoints, 10), [activePoints]);

  const isLoading = mode === 'live' ? embeddingsQuery.isLoading : epochsQuery.isLoading;
  const isError = mode === 'live' ? embeddingsQuery.isError : epochsQuery.isError;

  return (
    <div className="space-y-6">
      {/* Mode Switcher Header */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
        <div className="inline-flex rounded-xl border border-slate-700 bg-slate-950 p-1">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setMode('timemachine');
            }}
            aria-pressed={mode === 'timemachine'}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              mode === 'timemachine'
                ? 'bg-emerald-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {t('embeddings.modeTimeMachine')}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setMode('live');
            }}
            aria-pressed={mode === 'live'}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              mode === 'live' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            {t('embeddings.modeLive')}
          </button>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
          <Sparkles className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          {t('embeddings.pointsShown', { count: activePoints.length })}
        </span>
      </section>

      {/* Time Machine Controls */}
      {mode === 'timemachine' && activeEpoch && (
        <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    {t('embeddings.pause')}
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    {t('embeddings.play')}
                  </>
                )}
              </button>
              <span className="font-mono text-sm font-semibold text-emerald-300">
                {t('embeddings.epochDisplay', { epoch: activeEpoch.epoch })}
              </span>
            </div>

            <div className="flex flex-wrap gap-3 text-xs">
              <div className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5">
                <span className="text-slate-400">{t('embeddings.trainLoss')}: </span>
                <span className="font-mono font-semibold text-amber-300">
                  {activeEpoch.train_loss.toFixed(4)}
                </span>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5">
                <span className="text-slate-400">{t('embeddings.recallAtK')}: </span>
                <span className="font-mono font-semibold text-emerald-300">
                  {formatPercent(activeEpoch.recall_at_k)}
                </span>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5">
                <span className="text-slate-400">{t('embeddings.ndcgAtK')}: </span>
                <span className="font-mono font-semibold text-sky-300">
                  {formatPercent(activeEpoch.ndcg_at_k)}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="epoch-scrubber" className="sr-only">
              {t('embeddings.epochSliderLabel')}
            </label>
            <input
              id="epoch-scrubber"
              type="range"
              min={0}
              max={Math.max(0, epochs.length - 1)}
              step={1}
              value={safeEpochIndex}
              onChange={(e) => {
                setIsPlaying(false);
                setEpochIndex(Number(e.target.value));
              }}
              className="w-full accent-emerald-400"
            />
            <div className="flex justify-between font-mono text-[11px] text-slate-400">
              {epochs.map((ep) => (
                <span key={ep.epoch}>E{ep.epoch}</span>
              ))}
            </div>
          </div>
        </section>
      )}

      {isLoading && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center text-sm text-slate-400">
          {t('status.loading')}
        </div>
      )}

      {isError && (
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6 text-sm text-rose-200">
          {t('status.errorGeneric')}
        </div>
      )}

      {!isLoading && !isError && mode === 'timemachine' && epochs.length === 0 && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center text-sm text-slate-400">
          {t('embeddings.noEpochs')}
        </div>
      )}

      {!isLoading && !isError && activePoints.length > 0 && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
          <div className="lg:col-span-3">
            <EmbeddingScatterSvg
              points={activePoints}
              fixedBounds={mode === 'timemachine' ? sharedEpochBounds : undefined}
              userPoint2d={mode === 'live' ? liveFunnel?.user_point_2d : null}
              highlightedIds={mode === 'live' ? highlightedIds : undefined}
              hoveredPoint={hoveredPoint}
              onHoverPoint={setHoveredPoint}
            />
          </div>

          <aside className="space-y-4">
            {/* Hover Inspection Panel */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              {hoveredPoint ? (
                <div className="space-y-1.5">
                  <p className="text-sm font-semibold text-white">{hoveredPoint.name}</p>
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium"
                    style={{
                      backgroundColor: `${getCuisineColor(hoveredPoint.cuisine)}20`,
                      color: getCuisineColor(hoveredPoint.cuisine),
                    }}
                  >
                    {hoveredPoint.cuisine}
                  </span>
                  <p className="font-mono text-xs text-slate-400">
                    ID: {hoveredPoint.restaurant_id}
                  </p>
                  <p className="font-mono text-xs text-slate-300">
                    PCA: ({hoveredPoint.x.toFixed(3)}, {hoveredPoint.y.toFixed(3)})
                  </p>
                </div>
              ) : (
                <p className="text-xs leading-relaxed text-slate-400">
                  {t('embeddings.hoverPrompt')}
                </p>
              )}
            </div>

            {/* Legend */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                {t('embeddings.cuisineLegend')}
              </h4>
              {mode === 'live' && liveFunnel?.user_point_2d && (
                <div className="mb-2.5 space-y-1.5 border-b border-slate-800 pb-2.5 text-xs">
                  <div className="flex items-center gap-2 text-rose-300">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-white" />
                    {t('embeddings.youMarker')}
                  </div>
                  <div className="flex items-center gap-2 text-emerald-300">
                    <span className="h-2.5 w-2.5 rounded-full border-2 border-emerald-400" />
                    {t('embeddings.topKMarker')}
                  </div>
                </div>
              )}
              <ul className="space-y-1.5 text-xs">
                {topCuisines.map((cuisine) => (
                  <li key={cuisine} className="flex items-center gap-2 text-slate-300">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: getCuisineColor(cuisine) }}
                    />
                    <span className="truncate">{cuisine}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
