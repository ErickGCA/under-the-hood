import { Pause, Play } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { EmbeddingPointDTO, FunnelInspectResponse } from '../../../api/types';
import { useTranslation } from '../../../i18n/I18nContext';
import { getCuisineColor } from '../../../shared/colors';
import { GlossaryTerm } from '../../../shared/components/GlossaryTerm';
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

  useEffect(() => {
    if (!isPlaying || mode !== 'timemachine' || epochs.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setEpochIndex((prev) => (prev + 1) % epochs.length);
    }, 1200);
    return () => window.clearInterval(timer);
  }, [isPlaying, mode, epochs.length]);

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
    <div className="space-y-5">
      {/* Mode Switcher */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-neutral-200 bg-white px-4 py-3">
        <div className="inline-flex rounded border border-neutral-200 bg-neutral-50 p-0.5">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setMode('timemachine');
            }}
            aria-pressed={mode === 'timemachine'}
            className={`rounded-sm px-3 py-1 text-xs font-medium transition-colors ${
              mode === 'timemachine'
                ? 'bg-white text-neutral-950 shadow-xs ring-1 ring-neutral-200'
                : 'text-neutral-600 hover:text-neutral-950'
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
            className={`rounded-sm px-3 py-1 text-xs font-medium transition-colors ${
              mode === 'live'
                ? 'bg-white text-neutral-950 shadow-xs ring-1 ring-neutral-200'
                : 'text-neutral-600 hover:text-neutral-950'
            }`}
          >
            {t('embeddings.modeLive')}
          </button>
        </div>

        <span className="font-mono text-xs text-neutral-500">
          <GlossaryTerm term="pca2d">
            {t('embeddings.pointsShown', { count: activePoints.length })}
          </GlossaryTerm>
        </span>
      </section>

      {/* Time Machine Controls */}
      {mode === 'timemachine' && activeEpoch && (
        <section className="space-y-4 rounded-md border border-neutral-200 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-neutral-800"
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
              <span className="font-mono text-sm font-semibold text-neutral-950 tabular-nums">
                {t('embeddings.epochDisplay', { epoch: activeEpoch.epoch })}
              </span>
            </div>

            <div className="flex flex-wrap gap-5 font-mono text-xs tabular-nums">
              <div>
                <span className="text-neutral-500">{t('embeddings.trainLoss')}: </span>
                <span className="font-semibold text-neutral-950">
                  {activeEpoch.train_loss.toFixed(4)}
                </span>
              </div>
              <div>
                <GlossaryTerm term="recallAtK" className="text-neutral-500">
                  {t('embeddings.recallAtK')}
                </GlossaryTerm>
                <span className="text-neutral-500">: </span>
                <span className="font-semibold text-emerald-700">
                  {formatPercent(activeEpoch.recall_at_k)}
                </span>
              </div>
              <div>
                <GlossaryTerm term="ndcgAtK" className="text-neutral-500">
                  {t('embeddings.ndcgAtK')}
                </GlossaryTerm>
                <span className="text-neutral-500">: </span>
                <span className="font-semibold text-blue-700">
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
              className="w-full accent-blue-700"
            />
            <div className="flex justify-between font-mono text-[11px] text-neutral-500">
              {epochs.map((ep) => (
                <span key={ep.epoch}>E{ep.epoch}</span>
              ))}
            </div>
          </div>
        </section>
      )}

      {isLoading && (
        <div className="rounded-md border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-500">
          {t('status.loading')}
        </div>
      )}

      {isError && (
        <div className="rounded-md border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800">
          {t('status.errorGeneric')}
        </div>
      )}

      {!isLoading && !isError && mode === 'timemachine' && epochs.length === 0 && (
        <div className="rounded-md border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-500">
          {t('embeddings.noEpochs')}
        </div>
      )}

      {!isLoading && !isError && activePoints.length > 0 && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-4">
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
            <div className="rounded-md border border-neutral-200 bg-white p-4">
              {hoveredPoint ? (
                <div className="space-y-1.5">
                  <p className="text-sm font-semibold text-neutral-950">{hoveredPoint.name}</p>
                  <div className="flex items-center gap-1.5 text-xs text-neutral-700">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: getCuisineColor(hoveredPoint.cuisine) }}
                    />
                    {hoveredPoint.cuisine}
                  </div>
                  <p className="font-mono text-[11px] text-neutral-500">
                    ID: {hoveredPoint.restaurant_id}
                  </p>
                  <p className="font-mono text-xs text-neutral-700 tabular-nums">
                    PCA: ({hoveredPoint.x.toFixed(3)}, {hoveredPoint.y.toFixed(3)})
                  </p>
                </div>
              ) : (
                <p className="text-xs leading-relaxed text-neutral-500">
                  {t('embeddings.hoverPrompt')}
                </p>
              )}
            </div>

            <div className="rounded-md border border-neutral-200 bg-white p-4">
              <h4 className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-500">
                {t('embeddings.cuisineLegend')}
              </h4>
              {mode === 'live' && liveFunnel?.user_point_2d && (
                <div className="mb-2.5 space-y-1.5 border-b border-neutral-100 pb-2.5 text-xs">
                  <div className="flex items-center gap-2 text-rose-800">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-700" />
                    {t('embeddings.youMarker')}
                  </div>
                  <div className="flex items-center gap-2 text-blue-800">
                    <span className="h-2.5 w-2.5 rounded-full border-2 border-blue-700" />
                    {t('embeddings.topKMarker')}
                  </div>
                </div>
              )}
              <ul className="space-y-1.5 text-xs">
                {topCuisines.map((cuisine) => (
                  <li key={cuisine} className="flex items-center gap-2 text-neutral-700">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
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
