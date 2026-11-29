import type { RankedItemInspectionDTO } from '../../../api/types';
import type { TranslationKey } from '../../../i18n/en';
import { useTranslation } from '../../../i18n/I18nContext';
import { getCuisineColor } from '../../../shared/colors';
import { GlossaryTerm } from '../../../shared/components/GlossaryTerm';
import { Panel } from '../../../shared/components/Panel';
import { ProgressBar } from '../../../shared/components/ProgressBar';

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
      <Panel
        title={<GlossaryTerm term="crossFeatures">{t('playground.inspectorTitle')}</GlossaryTerm>}
      >
        <p className="text-xs leading-relaxed text-neutral-500">
          {t('playground.inspectorSubtitle')}
        </p>
      </Panel>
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
    <Panel
      title={<GlossaryTerm term="crossFeatures">{t('playground.inspectorTitle')}</GlossaryTerm>}
      actions={
        <span className="font-mono text-xs font-semibold text-neutral-900">
          #{item.stage2_rank}
        </span>
      }
    >
      <div className="border-b border-neutral-100 pb-3">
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
              <ProgressBar percent={pct} tone={value < 0 ? 'danger' : 'accent'} />
            </div>
          );
        })}
      </div>
    </Panel>
  );
}
