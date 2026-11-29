import type { RankedItemInspectionDTO } from '../../../api/types';
import type { TranslationKey } from '../../../i18n/en';
import { useTranslation } from '../../../i18n/I18nContext';
import { getCuisineColor } from '../../../shared/colors';
import { GlossaryTerm } from '../../../shared/components/GlossaryTerm';

export interface ItemAttributionPanelProps {
  item: RankedItemInspectionDTO | null;
}

const FEATURE_LABEL_KEYS: Record<string, TranslationKey> = {
  retrieval_score: 'playground.features.retrieval_score',
  cuisine_match: 'playground.features.cuisine_match',
  ticket_price_diff: 'playground.features.ticket_price_diff',
  rating_norm: 'playground.features.rating_norm',
  delivery_speed_norm: 'playground.features.delivery_speed_norm',
  is_weekend: 'playground.features.is_weekend',
};

export function ItemAttributionPanel({ item }: ItemAttributionPanelProps) {
  const { t } = useTranslation();

  if (!item) {
    return (
      <aside className="rounded-md border border-neutral-200 bg-white p-5">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-600">
          <GlossaryTerm term="crossFeatures">{t('playground.inspectorTitle')}</GlossaryTerm>
        </h4>
        <p className="mt-2 text-xs leading-relaxed text-neutral-500">
          {t('playground.inspectorSubtitle')}
        </p>
      </aside>
    );
  }

  const movementSummary =
    item.stage1_rank === null || item.rank_delta === null
      ? t('playground.inspectorMovementHistory', { s2: item.stage2_rank })
      : item.rank_delta > 0
        ? t('playground.inspectorMovementUp', {
            delta: item.rank_delta,
            s1: item.stage1_rank,
            s2: item.stage2_rank,
          })
        : item.rank_delta < 0
          ? t('playground.inspectorMovementDown', {
              delta: Math.abs(item.rank_delta),
              s1: item.stage1_rank,
              s2: item.stage2_rank,
            })
          : t('playground.inspectorMovementSame', { s2: item.stage2_rank });

  return (
    <aside className="rounded-md border border-neutral-200 bg-white p-5">
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-600">
          <GlossaryTerm term="crossFeatures">{t('playground.inspectorTitle')}</GlossaryTerm>
        </h4>
        <span className="font-mono text-xs font-semibold text-neutral-900">
          #{item.stage2_rank}
        </span>
      </div>

      <div className="mt-3 border-b border-neutral-100 pb-3">
        <p className="text-sm font-semibold text-neutral-950">{item.restaurant.name}</p>
        <div className="mt-1 flex items-center gap-2 text-xs text-neutral-600">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: getCuisineColor(item.restaurant.cuisine) }}
          />
          <span>{item.restaurant.cuisine}</span>
          <span className="text-neutral-300">·</span>
          <span className="font-mono text-[11px] text-neutral-500">
            {t('playground.openHours', {
              open: item.restaurant.open_hour,
              close: item.restaurant.close_hour,
            })}
          </span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-neutral-700">{movementSummary}</p>
      </div>

      <div className="mt-4 space-y-3">
        {Object.entries(item.features).map(([key, value]) => {
          const labelKey = FEATURE_LABEL_KEYS[key];
          const label = labelKey ? t(labelKey) : key;
          const pct = Math.min(100, Math.max(0, Math.abs(value) * 100));
          return (
            <div key={key} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-neutral-700">{label}</span>
                <span className="font-mono font-medium text-neutral-950 tabular-nums">
                  {value.toFixed(3)}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
                <div
                  className={`h-full ${value < 0 ? 'bg-rose-600' : 'bg-blue-700'}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
