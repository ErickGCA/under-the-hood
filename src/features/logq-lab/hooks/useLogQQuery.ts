import { useQuery } from '@tanstack/react-query';
import { recsysClient } from '../../../api/recsysClient';

export function useLogQQuery() {
  return useQuery({
    queryKey: ['logq-ab'],
    queryFn: () => recsysClient.getLogQComparison(),
  });
}
