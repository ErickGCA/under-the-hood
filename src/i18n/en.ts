export const en = {
  app: {
    title: 'Food RecSys Lab',
    subtitle: 'Two-Tower + FAISS + Stage-2 Ranker Inspector',
    backendOnline: 'API Online',
    backendOffline: 'API Offline',
    backendChecking: 'Checking API...',
    languageLabel: 'Language',
  },
  nav: {
    playground: 'Funnel Playground',
    embeddings: 'Embedding Space & Time Machine',
    logq: 'LogQ A/B Lab',
    lessons: 'Learning Tracks',
  },
  status: {
    offlineTitle: 'FastAPI backend is unreachable',
    offlineHint:
      'Start the food-recsys API on http://localhost:8000 to inspect live recommendations, embeddings, and cache latency.',
    retry: 'Retry connection',
    comingSoonBadge: 'Ready for next slice',
  },
  sections: {
    playgroundTitle: 'Interactive Funnel X-Ray & Playground',
    playgroundDesc:
      'Inspect every stage of the recommendation pipeline: Redis feature lookup, Two-Tower + FAISS retrieval, Stage-2 MLP re-ranking, MMR diversity, and live order feedback.',
    embeddingsTitle: '2D Embedding Space & Training Time Machine',
    embeddingsDesc:
      'Explore how restaurant embeddings organize by cuisine in 2D PCA space and scrub from Epoch 0 to Epoch 12 to watch clusters form during training.',
    logqTitle: 'LogQ Popularity Bias A/B Lab',
    logqDesc:
      'Compare Two-Tower retrieval with and without Google LogQ sampling bias correction across Recall@K, NDCG@K, catalog coverage, and popularity concentration.',
    lessonsTitle: 'Guided Learning Tracks (v2)',
    lessonsDesc:
      'Four interactive hands-on tracks covering Embeddings, Two-Tower + FAISS scalability, Popularity Bias & LogQ, and Multi-Stage Ranking & Diversity.',
  },
} as const;

type DeepString<T> = {
  [K in keyof T]: T[K] extends string ? string : DeepString<T[K]>;
};

export type Translations = DeepString<typeof en>;

type LeafKeys<T, Prefix extends string = ''> = {
  [K in keyof T & string]: T[K] extends string ? `${Prefix}${K}` : LeafKeys<T[K], `${Prefix}${K}.`>;
}[keyof T & string];

export type TranslationKey = LeafKeys<typeof en>;
