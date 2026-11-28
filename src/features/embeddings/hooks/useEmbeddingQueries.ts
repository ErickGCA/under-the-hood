import { useQuery } from '@tanstack/react-query';
import { recsysClient } from '../../../api/recsysClient';

export function useEmbeddingsQuery() {
  return useQuery({
    queryKey: ['embeddings'],
    queryFn: () => recsysClient.getEmbeddings(),
  });
}

export function useTrainingEpochsQuery() {
  return useQuery({
    queryKey: ['training-epochs'],
    queryFn: () => recsysClient.getTrainingEpochs(),
  });
}
