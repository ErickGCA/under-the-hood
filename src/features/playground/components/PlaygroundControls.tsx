import { SlidersHorizontal, Trash2 } from 'lucide-react';
import type { RecommendRequest, UserSummaryDTO } from '../../../api/types';
import { useTranslation } from '../../../i18n/I18nContext';

export interface PlaygroundControlsProps {
  users: UserSummaryDTO[];
  params: RecommendRequest;
  onChange: (next: RecommendRequest) => void;
  onEvictCache: () => void;
  isEvictingCache: boolean;
}

const DAY_KEYS = ['0', '1', '2', '3', '4', '5', '6'] as const;
const TOP_K_OPTIONS = [5, 10, 15, 20] as const;
const MAX_PER_CATEGORY_OPTIONS: Array<number | null> = [null, 1, 2, 3, 5];

export function PlaygroundControls({
  users,
  params,
  onChange,
  onEvictCache,
  isEvictingCache,
}: PlaygroundControlsProps) {
  const { t } = useTranslation();

  const selectedUser = users.find((u) => u.user_id === params.user_id);

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-white">{t('playground.controlsTitle')}</h3>
        </div>

        <button
          type="button"
          onClick={onEvictCache}
          disabled={!params.user_id || isEvictingCache}
          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-200 transition hover:bg-amber-500/20 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          {isEvictingCache ? t('playground.evictingCache') : t('playground.evictCacheButton')}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* User Profile Selector */}
        <div className="space-y-1.5">
          <label htmlFor="user-select" className="block text-xs font-medium text-slate-300">
            {t('playground.userLabel')}
          </label>
          <select
            id="user-select"
            value={params.user_id}
            onChange={(e) => onChange({ ...params, user_id: e.target.value })}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
          >
            {users.map((user) => (
              <option key={user.user_id} value={user.user_id}>
                {user.user_id} — {user.preferred_cuisine} (${user.avg_ticket.toFixed(0)})
              </option>
            ))}
          </select>
          {selectedUser && (
            <p className="text-xs text-slate-400">
              {t('playground.userProfileBadge', {
                cuisine: selectedUser.preferred_cuisine,
                ticket: selectedUser.avg_ticket.toFixed(2),
              })}
            </p>
          )}
        </div>

        {/* Hour of Day Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="hour-slider" className="font-medium text-slate-300">
              {t('playground.hourLabel')}
            </label>
            <span className="font-mono text-emerald-300">
              {String(params.hour_of_day).padStart(2, '0')}:00
            </span>
          </div>
          <input
            id="hour-slider"
            type="range"
            min={0}
            max={23}
            value={params.hour_of_day}
            onChange={(e) => onChange({ ...params, hour_of_day: Number(e.target.value) })}
            className="w-full accent-emerald-400"
          />
        </div>

        {/* Day of Week Selector */}
        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-slate-300">
            {t('playground.dayLabel')}
          </span>
          <div
            className="grid grid-cols-7 gap-1"
            role="group"
            aria-label={t('playground.dayLabel')}
          >
            {DAY_KEYS.map((dayKey) => {
              const dayIndex = Number(dayKey);
              const active = params.day_of_week === dayIndex;
              return (
                <button
                  key={dayKey}
                  type="button"
                  onClick={() => onChange({ ...params, day_of_week: dayIndex })}
                  aria-pressed={active}
                  className={`rounded-md py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-emerald-500 text-slate-950'
                      : 'border border-slate-700 bg-slate-950 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {t(`playground.days.${dayKey}`)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Top-K */}
        <div className="space-y-1.5">
          <label htmlFor="topk-select" className="block text-xs font-medium text-slate-300">
            {t('playground.topKLabel')}
          </label>
          <select
            id="topk-select"
            value={params.top_k ?? 10}
            onChange={(e) => onChange({ ...params, top_k: Number(e.target.value) })}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
          >
            {TOP_K_OPTIONS.map((k) => (
              <option key={k} value={k}>
                Top {k}
              </option>
            ))}
          </select>
        </div>

        {/* MMR Diversity Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="diversity-slider" className="font-medium text-slate-300">
              {t('playground.diversityLabel')}
            </label>
            <span className="font-mono text-sky-300">
              {(params.diversity_lambda ?? 0).toFixed(2)}
            </span>
          </div>
          <input
            id="diversity-slider"
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={params.diversity_lambda ?? 0}
            onChange={(e) => onChange({ ...params, diversity_lambda: Number(e.target.value) })}
            className="w-full accent-sky-400"
          />
        </div>

        {/* Max per Category */}
        <div className="space-y-1.5">
          <label htmlFor="max-category-select" className="block text-xs font-medium text-slate-300">
            {t('playground.maxPerCategoryLabel')}
          </label>
          <select
            id="max-category-select"
            value={params.max_per_category ?? ''}
            onChange={(e) =>
              onChange({
                ...params,
                max_per_category: e.target.value === '' ? null : Number(e.target.value),
              })
            }
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
          >
            {MAX_PER_CATEGORY_OPTIONS.map((opt) => (
              <option key={String(opt)} value={opt ?? ''}>
                {opt === null ? t('playground.unlimitedOption') : opt}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}
