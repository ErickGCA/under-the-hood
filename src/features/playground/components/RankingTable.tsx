import type { RankedItemInspectionDTO } from '../../../api/types';
import { useTranslation } from '../../../i18n/I18nContext';
import { getCuisineColor } from '../../../shared/colors';
import { GlossaryTerm } from '../../../shared/components/GlossaryTerm';
import { formatRankDelta, formatScore } from '../../../shared/formatters';

export interface RankingTableProps {
  items: RankedItemInspectionDTO[];
  selectedId: string | null;
  onSelect: (item: RankedItemInspectionDTO) => void;
  onSimulateOrder: (item: RankedItemInspectionDTO) => void;
  isOrdering: boolean;
}

export function RankingTable({
  items,
  selectedId,
  onSelect,
  onSimulateOrder,
  isOrdering,
}: RankingTableProps) {
  const { t } = useTranslation();

  return (
    <div className="overflow-x-auto rounded-md border border-neutral-200 bg-white">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-200 bg-neutral-50 font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-500">
            <th className="py-2.5 pl-4 pr-2">{t('playground.colRank')}</th>
            <th className="px-3 py-2.5">{t('playground.colItem')}</th>
            <th className="px-3 py-2.5">{t('playground.colCategory')}</th>
            <th className="px-3 py-2.5">
              <GlossaryTerm term="rankDelta">{t('playground.colMovement')}</GlossaryTerm>
            </th>
            <th className="px-3 py-2.5 text-right">{t('playground.colS1')}</th>
            <th className="px-3 py-2.5 text-right">{t('playground.colS2')}</th>
            <th className="py-2.5 pl-3 pr-4 text-right">{t('playground.colAction')}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100">
          {items.map((item) => {
            const isSelected = selectedId === item.restaurant.restaurant_id;
            const color = getCuisineColor(item.restaurant.cuisine);
            const delta = item.rank_delta;

            return (
              <tr
                key={item.restaurant.restaurant_id}
                onClick={() => onSelect(item)}
                className={`cursor-pointer transition-colors ${
                  isSelected ? 'bg-blue-50/70' : 'hover:bg-neutral-50'
                }`}
              >
                <td className="py-2.5 pl-4 pr-2 font-mono text-xs font-semibold text-neutral-900 tabular-nums">
                  {item.stage2_rank}
                </td>
                <td className="px-3 py-2.5">
                  <div className="font-medium text-neutral-950">{item.restaurant.name}</div>
                  <div className="font-mono text-[11px] text-neutral-500">
                    {'$'.repeat(Math.max(1, Math.min(4, item.restaurant.price_tier)))} · ★{' '}
                    {item.restaurant.rating.toFixed(1)} ·{' '}
                    {t('playground.deliveryEta', { min: item.restaurant.avg_delivery_min })}
                  </div>
                </td>
                <td className="px-3 py-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs text-neutral-700">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                    {item.restaurant.cuisine}
                  </span>
                </td>
                <td className="px-3 py-2.5 font-mono text-xs tabular-nums">
                  {delta === null ? (
                    <span className="rounded border border-neutral-200 bg-neutral-100 px-1.5 py-0.5 text-[11px] text-neutral-700">
                      <GlossaryTerm term="historySource">
                        {t('playground.stage1Unranked')}
                      </GlossaryTerm>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className={`font-semibold ${
                          delta > 0
                            ? 'text-emerald-700'
                            : delta < 0
                              ? 'text-rose-700'
                              : 'text-neutral-500'
                        }`}
                      >
                        {formatRankDelta(delta)}
                      </span>
                      {item.stage1_rank !== null && (
                        <span className="text-[11px] text-neutral-400">
                          ({t('playground.stage1RankBadge', { rank: item.stage1_rank })})
                        </span>
                      )}
                    </span>
                  )}
                </td>
                <td className="px-3 py-2.5 text-right font-mono text-xs text-neutral-600 tabular-nums">
                  {item.stage1_score !== null ? formatScore(item.stage1_score) : '—'}
                </td>
                <td className="px-3 py-2.5 text-right font-mono text-xs font-semibold text-neutral-950 tabular-nums">
                  {formatScore(item.stage2_score)}
                </td>
                <td className="py-2.5 pl-3 pr-4 text-right">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSimulateOrder(item);
                    }}
                    disabled={isOrdering}
                    className="rounded border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-neutral-800 transition-colors hover:border-blue-700 hover:text-blue-700 disabled:opacity-50"
                  >
                    {isOrdering ? t('playground.ordering') : t('playground.simulateOrder')}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
