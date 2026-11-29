import type { RecommendRequest, UserSummaryDTO } from '../../../api/types';
import { useTranslation } from '../../../i18n/I18nContext';
import { GlossaryTerm } from '../../../shared/components/GlossaryTerm';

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
    <section className="rounded-md border border-neutral-200 bg-white">
      {/* Quick Experiments Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 bg-neutral-50/80 px-5 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-500">
            {t('playground.experimentsTitle')}
          </span>
          <button
            type="button"
            onClick={onEvictCache}
            disabled={!params.user_id || isEvictingCache}
            className="rounded border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-neutral-800 transition-colors hover:border-blue-700 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isEvictingCache ? t('playground.evictingCache') : t('playground.expCacheMiss')}
          </button>
          <button
            type="button"
            onClick={() => onChange({ ...params, diversity_lambda: 0.65, max_per_category: 2 })}
            className="rounded border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-neutral-800 transition-colors hover:border-blue-700 hover:text-blue-700"
          >
            {t('playground.expDiversity')}
          </button>
          <button
            type="button"
            onClick={() => onChange({ ...params, diversity_lambda: 0, max_per_category: null })}
            className="rounded border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-neutral-800 transition-colors hover:border-blue-700 hover:text-blue-700"
          >
            {t('playground.expPureRelevance')}
          </button>
          <button
            type="button"
            onClick={() => onChange({ ...params, hour_of_day: 3 })}
            className="rounded border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-neutral-800 transition-colors hover:border-blue-700 hover:text-blue-700"
          >
            {t('playground.expLateNight')}
          </button>
        </div>

        <button
          type="button"
          onClick={onEvictCache}
          disabled={!params.user_id || isEvictingCache}
          className="font-mono text-xs text-neutral-600 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950 disabled:opacity-50"
        >
          {t('playground.evictCacheButton')}
        </button>
      </div>

      {/* Parameter Grid */}
      <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2 lg:grid-cols-3">
        {/* User Profile */}
        <div className="space-y-1.5">
          <label htmlFor="user-select" className="block text-xs font-medium text-neutral-700">
            {t('playground.userLabel')}
          </label>
          <select
            id="user-select"
            value={params.user_id}
            onChange={(e) => onChange({ ...params, user_id: e.target.value })}
            className="w-full rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm text-neutral-900 focus:border-blue-700 focus:outline-none"
          >
            {users.map((user) => (
              <option key={user.user_id} value={user.user_id}>
                {user.user_id} — {user.preferred_cuisine} (${user.avg_ticket.toFixed(0)})
              </option>
            ))}
          </select>
          {selectedUser && (
            <p className="font-mono text-[11px] text-neutral-500">
              {t('playground.userProfileBadge', {
                cuisine: selectedUser.preferred_cuisine,
                ticket: selectedUser.avg_ticket.toFixed(2),
              })}
            </p>
          )}
        </div>

        {/* Hour of Day */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="hour-slider" className="font-medium text-neutral-700">
              {t('playground.hourLabel')}
            </label>
            <span className="font-mono font-medium text-neutral-950 tabular-nums">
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
            className="w-full accent-blue-700"
          />
        </div>

        {/* Day of Week */}
        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-neutral-700">
            {t('playground.dayLabel')}
          </span>
          <div
            className="grid grid-cols-7 overflow-hidden rounded border border-neutral-300 divide-x divide-neutral-200"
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
                  className={`py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-neutral-900 text-white'
                      : 'bg-white text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950'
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
          <label htmlFor="topk-select" className="block text-xs font-medium text-neutral-700">
            {t('playground.topKLabel')}
          </label>
          <select
            id="topk-select"
            value={params.top_k ?? 10}
            onChange={(e) => onChange({ ...params, top_k: Number(e.target.value) })}
            className="w-full rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm text-neutral-900 focus:border-blue-700 focus:outline-none"
          >
            {TOP_K_OPTIONS.map((k) => (
              <option key={k} value={k}>
                Top {k}
              </option>
            ))}
          </select>
        </div>

        {/* MMR Diversity */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="diversity-slider" className="font-medium text-neutral-700">
              <GlossaryTerm term="mmr">{t('playground.diversityLabel')}</GlossaryTerm>
            </label>
            <span className="font-mono font-medium text-neutral-950 tabular-nums">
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
            className="w-full accent-blue-700"
          />
        </div>

        {/* Max per Category */}
        <div className="space-y-1.5">
          <label
            htmlFor="max-category-select"
            className="block text-xs font-medium text-neutral-700"
          >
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
            className="w-full rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm text-neutral-900 focus:border-blue-700 focus:outline-none"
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
