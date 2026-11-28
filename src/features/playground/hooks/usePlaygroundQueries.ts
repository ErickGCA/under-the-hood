import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { recsysClient } from '../../../api/recsysClient';
import type { CreateOrderRequest, RecommendRequest } from '../../../api/types';

export function useUsersQuery() {
  return useQuery({
    queryKey: ['users'],
    queryFn: () => recsysClient.getUsers(),
  });
}

export function useFunnelInspectQuery(request: RecommendRequest | null) {
  return useQuery({
    queryKey: ['funnel', request],
    queryFn: () => {
      if (!request) {
        throw new Error('Funnel request is required');
      }
      return recsysClient.inspectFunnel(request);
    },
    enabled: request !== null,
  });
}

export function useCreateOrderMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateOrderRequest) => recsysClient.createOrder(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['users'] });
      void queryClient.invalidateQueries({ queryKey: ['funnel'] });
    },
  });
}

export function useEvictCacheMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (userId: string) => recsysClient.evictUserCache(userId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['funnel'] });
    },
  });
}
