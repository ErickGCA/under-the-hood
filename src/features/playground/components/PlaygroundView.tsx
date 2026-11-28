import { useEffect, useState } from 'react';
import type {
  FunnelInspectResponse,
  RankedItemInspectionDTO,
  RecommendRequest,
} from '../../../api/types';
import { useTranslation } from '../../../i18n/I18nContext';
import {
  useCreateOrderMutation,
  useEvictCacheMutation,
  useFunnelInspectQuery,
  useUsersQuery,
} from '../hooks/usePlaygroundQueries';
import { FunnelPipelineBar } from './FunnelPipelineBar';
import { PlaygroundControls } from './PlaygroundControls';
import { RecommendationCard } from './RecommendationCard';

export interface PlaygroundViewProps {
  onFunnelUpdated?: (funnel: FunnelInspectResponse | undefined) => void;
}

export function PlaygroundView({ onFunnelUpdated }: PlaygroundViewProps) {
  const { t } = useTranslation();
  const usersQuery = useUsersQuery();
  const [toast, setToast] = useState<string | null>(null);

  const [params, setParams] = useState<RecommendRequest>({
    user_id: '',
    hour_of_day: 20,
    day_of_week: 4,
    top_k: 10,
    diversity_lambda: 0.0,
    max_per_category: null,
  });

  // Select the first user automatically once the user list loads.
  const firstUserId = usersQuery.data?.[0]?.user_id ?? '';
  const effectiveUserId = params.user_id || firstUserId;
  const activeParams: RecommendRequest | null = effectiveUserId
    ? { ...params, user_id: effectiveUserId }
    : null;

  const funnelQuery = useFunnelInspectQuery(activeParams);
  const createOrderMutation = useCreateOrderMutation();
  const evictCacheMutation = useEvictCacheMutation();

  useEffect(() => {
    onFunnelUpdated?.(funnelQuery.data);
  }, [funnelQuery.data, onFunnelUpdated]);

  const handleEvictCache = () => {
    if (!effectiveUserId) return;
    evictCacheMutation.mutate(effectiveUserId, {
      onSuccess: (res) => {
        setToast(
          res.evicted
            ? t('playground.cacheEvictedToast', { userId: res.user_id })
            : t('playground.cacheNotPresentToast', { userId: res.user_id }),
        );
      },
    });
  };

  const handleSimulateOrder = (item: RankedItemInspectionDTO) => {
    if (!effectiveUserId) return;
    const orderValue = Math.max(15, item.restaurant.price_tier * 25);
    createOrderMutation.mutate(
      {
        user_id: effectiveUserId,
        restaurant_id: item.restaurant.restaurant_id,
        order_value: orderValue,
      },
      {
        onSuccess: (res) => {
          setToast(
            res.idempotent_replay
              ? t('playground.orderReplayToast', { name: item.restaurant.name })
              : t('playground.orderCreatedToast', {
                  name: item.restaurant.name,
                  ticket: res.updated_user.avg_ticket.toFixed(2),
                }),
          );
        },
      },
    );
  };

  if (usersQuery.isLoading) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center text-sm text-slate-400">
        {t('status.loading')}
      </div>
    );
  }

  if (usersQuery.isError) {
    return (
      <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6 text-sm text-rose-200">
        {t('status.errorGeneric')}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PlaygroundControls
        users={usersQuery.data ?? []}
        params={{ ...params, user_id: effectiveUserId }}
        onChange={setParams}
        onEvictCache={handleEvictCache}
        isEvictingCache={evictCacheMutation.isPending}
      />

      {toast && (
        <div
          role="status"
          className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-200"
        >
          {toast}
        </div>
      )}

      {funnelQuery.isLoading && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center text-sm text-slate-400">
          {t('status.loading')}
        </div>
      )}

      {funnelQuery.isError && (
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6 text-sm text-rose-200">
          {t('status.errorGeneric')}
        </div>
      )}

      {funnelQuery.data && (
        <>
          <FunnelPipelineBar funnel={funnelQuery.data} />

          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">{t('playground.resultsTitle')}</h3>
              <span className="text-xs text-slate-400">
                {t('playground.finalTopKCount', { count: funnelQuery.data.stage2_ranked.length })}
              </span>
            </div>

            {funnelQuery.data.stage2_ranked.length === 0 ? (
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center text-sm text-slate-400">
                {t('playground.emptyResults')}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {funnelQuery.data.stage2_ranked.map((item) => (
                  <RecommendationCard
                    key={item.restaurant.restaurant_id}
                    item={item}
                    onSimulateOrder={handleSimulateOrder}
                    isOrdering={createOrderMutation.isPending}
                  />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
