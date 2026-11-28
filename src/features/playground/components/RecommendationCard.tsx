import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Clock,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import { useState } from 'react';
import type { RankedItemInspectionDTO } from '../../../api/types';
import type { TranslationKey } from '../../../i18n/en';
import { useTranslation } from '../../../i18n/I18nContext';
import { getCuisineColor } from '../../../shared/colors';
import { formatRankDelta, formatScore } from '../../../shared/formatters';

export interface RecommendationCardProps {
  item: RankedItemInspectionDTO;
  onSimulateOrder: (item: RankedItemInspectionDTO) => void;
  isOrdering: boolean;
}

const FEATURE_LABEL_KEYS: Record<string, TranslationKey> = {
  retrieval_score: 'playground.features.retrieval_score',
  cuisine_match: 'playground.features.cuisine_match',
  ticket_price_diff: 'playground.features.ticket_price_diff',
  rating_norm: 'playground.features.rating_norm',
  delivery_speed_norm: 'playground.features.delivery_speed_norm',
  is_weekend: 'playground.features.is_weekend',
};

export function RecommendationCard({ item, onSimulateOrder, isOrdering }: RecommendationCardProps) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);

  const { restaurant, stage1_rank, stage2_rank, rank_delta, stage1_score, stage2_score, features } =
    item;
  const cuisineColor = getCuisineColor(restaurant.cuisine);
  const priceDollars = '$'.repeat(Math.max(1, Math.min(4, restaurant.price_tier)));

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-4 transition hover:border-slate-700">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 font-mono text-sm font-bold text-emerald-300 ring-1 ring-emerald-500/30">
              #{stage2_rank}
            </span>
            <div>
              <h4 className="text-sm font-semibold text-white">{restaurant.name}</h4>
              <div className="mt-1 flex flex-wrap items-center gap-1.5">
                <span
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium"
                  style={{
                    backgroundColor: `${cuisineColor}20`,
                    color: cuisineColor,
                    border: `1px solid ${cuisineColor}40`,
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: cuisineColor }}
                  />
                  {restaurant.cuisine}
                </span>
                <span className="text-xs text-slate-400">{priceDollars}</span>
              </div>
            </div>
          </div>

          {/* Stage-1 -> Stage-2 Rank Delta Badge */}
          <div className="flex flex-col items-end gap-1">
            {rank_delta === null ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/15 px-2 py-0.5 text-[11px] font-medium text-violet-300 ring-1 ring-violet-500/30">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {t('playground.stage1Unranked')}
              </span>
            ) : (
              <span
                className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ring-1 ${
                  rank_delta > 0
                    ? 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30'
                    : rank_delta < 0
                      ? 'bg-rose-500/15 text-rose-300 ring-rose-500/30'
                      : 'bg-slate-800 text-slate-300 ring-slate-700'
                }`}
              >
                {rank_delta > 0 && <ArrowUp className="h-3 w-3" aria-hidden="true" />}
                {rank_delta < 0 && <ArrowDown className="h-3 w-3" aria-hidden="true" />}
                {formatRankDelta(rank_delta)}
              </span>
            )}
            {stage1_rank !== null && (
              <span className="font-mono text-[11px] text-slate-500">
                {t('playground.stage1RankBadge', { rank: stage1_rank })}
              </span>
            )}
          </div>
        </div>

        {/* Metadata & Scores */}
        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1 text-amber-300">
            <Star className="h-3.5 w-3.5 fill-amber-300" aria-hidden="true" />
            {restaurant.rating.toFixed(1)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {t('playground.deliveryEta', { min: restaurant.avg_delivery_min })}
          </span>
          <span>
            {t('playground.openHours', {
              open: restaurant.open_hour,
              close: restaurant.close_hour,
            })}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-slate-950/70 p-2.5 text-xs">
          <div>
            <span className="block text-[11px] text-slate-400">
              {t('playground.stage1ScoreLabel')}
            </span>
            <span className="font-mono font-semibold text-sky-300">
              {stage1_score !== null ? formatScore(stage1_score) : '—'}
            </span>
          </div>
          <div>
            <span className="block text-[11px] text-slate-400">
              {t('playground.stage2ScoreLabel')}
            </span>
            <span className="font-mono font-semibold text-emerald-300">
              {formatScore(stage2_score)}
            </span>
          </div>
        </div>

        {/* Expandable 6 Cross-Features Attribution Drawer */}
        {expanded && (
          <div className="mt-3 space-y-2 rounded-xl border border-slate-800 bg-slate-950/90 p-3">
            {Object.entries(features).map(([key, value]) => {
              const labelKey = FEATURE_LABEL_KEYS[key];
              const label = labelKey ? t(labelKey) : key;
              const clampedPct = Math.min(100, Math.max(0, Math.abs(value) * 100));
              return (
                <div key={key} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-300">{label}</span>
                    <span className="font-mono text-slate-200">{value.toFixed(3)}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full ${value < 0 ? 'bg-rose-400' : 'bg-sky-400'}`}
                      style={{ width: `${clampedPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Card Footer Actions */}
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-800/80 pt-3">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 transition hover:text-white"
        >
          {expanded ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              {t('playground.hideFeatures')}
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              {t('playground.inspectFeatures')}
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => onSimulateOrder(item)}
          disabled={isOrdering}
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/15 px-2.5 py-1.5 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30 transition hover:bg-emerald-500/25 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
          {isOrdering ? t('playground.ordering') : t('playground.simulateOrder')}
        </button>
      </div>
    </article>
  );
}
