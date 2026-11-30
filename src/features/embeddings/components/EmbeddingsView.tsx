import { Pause, Play } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { EmbeddingPointDTO, FunnelInspectResponse } from '../../../api/types';
import { useTranslation } from '../../../i18n/I18nContext';
import { getCuisineColor } from '../../../shared/colors';
import { Button } from '../../../shared/components/Button';
import { GlossaryTerm } from '../../../shared/components/GlossaryTerm';
import { Panel } from '../../../shared/components/Panel';
import { SegmentedControl } from '../../../shared/components/SegmentedControl';
import { StatusNotice } from '../../../shared/components/StatusNotice';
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
  // food-recsys captures Epoch 0 before any gradient step and stores train_loss as a 0.0
  // placeholder, so showing "0.0000" would read as a perfect model instead of "not trained yet".
  const isUntrainedEpoch = activeEpoch?.epoch === 0;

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

  const modeOptions: Array<{ value: EmbeddingMode; label: string }> = [
    { value: 'timemachine', label: t('embeddings.modeTimeMachine') },
    { value: 'live', label: t('embeddings.modeLive') },
  ];

  return (
    <div className="space-y-5">
      <Panel padded={false}>
        <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3">
          <SegmentedControl
            options={modeOptions}
            value={mode}
            onChange={(next) => {
              setIsPlaying(false);
              setMode(next);
            }}
            ariaLabel={t('sections.embeddingsTitle')}
          />

          <span className="font-mono text-xs text-neutral-500">
            <GlossaryTerm term="pca2d">
              {t('embeddings.pointsShown', { count: activePoints.length })}
            </GlossaryTerm>
          </span>
        </div>
      </Panel>

      {mode === 'timemachine' && activeEpoch && (
        <Panel>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Button variant="primary" size="md" onClick={() => setIsPlaying((prev) => !prev)}>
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
                </Button>
                <span className="font-mono text-sm font-semibold text-neutral-950 tabular-nums">
                  {t('embeddings.epochDisplay', { epoch: activeEpoch.epoch })}
                </span>
              </div>

              <div className="flex flex-wrap gap-5 font-mono text-xs tabular-nums">
                <div>
                  <span className="text-neutral-500">{t('embeddings.trainLoss')}: </span>
                  <span className="font-semibold text-neutral-950">
                    {isUntrainedEpoch
                      ? t('embeddings.trainLossNotApplicable')
                      : activeEpoch.train_loss.toFixed(4)}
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

            {isUntrainedEpoch && (
              <p className="border-t border-neutral-100 pt-3 text-xs leading-relaxed text-neutral-600">
                {t('embeddings.epochZeroNote')}
              </p>
            )}
          </div>
        </Panel>
      )}

      {isLoading && <StatusNotice variant="loading">{t('status.loading')}</StatusNotice>}

      {isError && <StatusNotice variant="error">{t('status.errorGeneric')}</StatusNotice>}

      {!isLoading && !isError && mode === 'timemachine' && epochs.length === 0 && (
        <StatusNotice variant="empty">{t('embeddings.noEpochs')}</StatusNotice>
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
            <Panel>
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
            </Panel>

            <Panel title={t('embeddings.cuisineLegend')}>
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
            </Panel>
          </aside>
        </div>
      )}
    </div>
  );
}
