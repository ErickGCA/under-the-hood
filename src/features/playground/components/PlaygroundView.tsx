import { useEffect, useState } from 'react';
import type {
  FunnelInspectResponse,
  RankedItemInspectionDTO,
  RecommendRequest,
} from '../../../api/types';
import { useTranslation } from '../../../i18n/I18nContext';
import { StatusNotice } from '../../../shared/components/StatusNotice';
import {
  useCreateOrderMutation,
  useEvictCacheMutation,
  useFunnelInspectQuery,
  useUsersQuery,
} from '../hooks/usePlaygroundQueries';
import { FunnelPipelineBar } from './FunnelPipelineBar';
import { ItemAttributionPanel } from './ItemAttributionPanel';
import { PlaygroundControls } from './PlaygroundControls';
import { RankingTable } from './RankingTable';

export interface PlaygroundViewProps {
  onFunnelUpdated?: (funnel: FunnelInspectResponse | undefined) => void;
}

export function PlaygroundView({ onFunnelUpdated }: PlaygroundViewProps) {
  const { t } = useTranslation();
  const usersQuery = useUsersQuery();
  const [toast, setToast] = useState<string | null>(null);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  const [params, setParams] = useState<RecommendRequest>({
    user_id: '',
    hour_of_day: 20,
    day_of_week: 4,
    top_k: 10,
    diversity_lambda: 0.0,
    max_per_category: null,
  });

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

  const rankedItems = funnelQuery.data?.stage2_ranked ?? [];
  const selectedItem =
    rankedItems.find((i) => i.restaurant.restaurant_id === selectedItemId) ??
    rankedItems[0] ??
    null;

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
    return <StatusNotice variant="loading">{t('status.loading')}</StatusNotice>;
  }

  if (usersQuery.isError) {
    return <StatusNotice variant="error">{t('status.errorGeneric')}</StatusNotice>;
  }

  return (
    <div className="space-y-5">
      <PlaygroundControls
        users={usersQuery.data ?? []}
        liveUser={funnelQuery.data?.user}
        params={{ ...params, user_id: effectiveUserId }}
        onChange={setParams}
        onEvictCache={handleEvictCache}
        isEvictingCache={evictCacheMutation.isPending}
      />

      {toast && <StatusNotice variant="info">{toast}</StatusNotice>}

      {funnelQuery.isLoading && (
        <StatusNotice variant="loading">{t('status.loading')}</StatusNotice>
      )}

      {funnelQuery.isError && (
        <StatusNotice variant="error">{t('status.errorGeneric')}</StatusNotice>
      )}

      {funnelQuery.data && (
        <>
          <FunnelPipelineBar funnel={funnelQuery.data} />

          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-600">
                {t('playground.resultsTitle')}
              </h3>
              <span className="font-mono text-xs text-neutral-500">
                {t('playground.finalTopKCount', { count: rankedItems.length })}
              </span>
            </div>

            {rankedItems.length === 0 ? (
              <StatusNotice variant="empty">{t('playground.emptyResults')}</StatusNotice>
            ) : (
              <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <RankingTable
                    items={rankedItems}
                    selectedId={selectedItem?.restaurant.restaurant_id ?? null}
                    onSelect={(item) => setSelectedItemId(item.restaurant.restaurant_id)}
                    onSimulateOrder={handleSimulateOrder}
                    isOrdering={createOrderMutation.isPending}
                  />
                </div>
                <div className="lg:sticky lg:top-28 lg:col-span-4">
                  <ItemAttributionPanel item={selectedItem} />
                </div>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
