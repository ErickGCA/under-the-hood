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
    comingSoonBadge: 'Planned for v2',
    loading: 'Loading...',
    errorGeneric: 'Failed to load data from backend.',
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
  playground: {
    controlsTitle: 'Request Context & Ranking Controls',
    userLabel: 'User Profile',
    hourLabel: 'Hour of Day',
    dayLabel: 'Day of Week',
    topKLabel: 'Top-K Results',
    diversityLabel: 'MMR Diversity (lambda)',
    maxPerCategoryLabel: 'Max per Category',
    unlimitedOption: 'Unlimited',
    evictCacheButton: 'Evict Redis Cache',
    evictingCache: 'Evicting...',
    cacheEvictedToast: 'Redis cache evicted for {{userId}}. Next query will miss cache.',
    cacheNotPresentToast: 'No cached entry found for {{userId}}.',
    orderCreatedToast: 'Order recorded for {{name}}! User avg ticket updated to ${{ticket}}.',
    orderReplayToast: 'Idempotent replay detected for {{name}}.',
    userProfileBadge: 'Preferred: {{cuisine}} · Avg ticket: ${{ticket}}',
    pipelineTitle: '5-Stage Serving Funnel X-Ray',
    cacheHit: 'Redis Cache HIT',
    cacheMiss: 'Redis Cache MISS',
    totalLatency: 'Total: {{ms}}',
    stageLookup: '1. Feature Lookup',
    stageUserTower: '2. User Tower',
    stageFaiss: '3. FAISS Retrieval',
    stageEnrichment: '4. Catalog Filter',
    stageRanking: '5. Stage-2 MLP + MMR',
    candidatesCount: '{{count}} candidates',
    filteredOutCount: '{{count}} closed filtered',
    finalTopKCount: 'Top {{count}} ranked',
    resultsTitle: 'Stage-2 Ranked Recommendations',
    stage1RankBadge: 'S1 #{{rank}}',
    stage1Unranked: 'History Source',
    stage1ScoreLabel: 'S1 Score',
    stage2ScoreLabel: 'S2 Score',
    deliveryEta: '{{min}} min',
    openHours: '{{open}}h–{{close}}h',
    inspectFeatures: 'Inspect 6 Cross-Features',
    hideFeatures: 'Hide Cross-Features',
    simulateOrder: '+ Order',
    ordering: 'Ordering...',
    emptyResults: 'No open recommendations found for this hour and context.',
    days: {
      '0': 'Mon',
      '1': 'Tue',
      '2': 'Wed',
      '3': 'Thu',
      '4': 'Fri',
      '5': 'Sat',
      '6': 'Sun',
    },
    features: {
      retrieval_score: 'Stage-1 Retrieval Score',
      cuisine_match: 'Cuisine Match',
      ticket_price_diff: 'Ticket vs. Price Gap',
      rating_norm: 'Normalized Rating',
      delivery_speed_norm: 'Delivery Speed Score',
      is_weekend: 'Weekend Context',
    },
  },
  embeddings: {
    modeLive: 'Live Catalog + User Vector',
    modeTimeMachine: 'Training Time Machine',
    epochSliderLabel: 'Training Epoch',
    epochDisplay: 'Epoch {{epoch}}',
    play: 'Play',
    pause: 'Pause',
    trainLoss: 'Train Loss',
    recallAtK: 'Recall@K',
    ndcgAtK: 'NDCG@K',
    youMarker: 'YOU (Live User Vector)',
    topKMarker: 'Top-K Recommended',
    pointsShown: '{{count}} items projected in shared 2D PCA space',
    hoverPrompt: 'Hover any point on the canvas to inspect item metadata and coordinates.',
    noEpochs: 'No training epoch snapshots found. Run the training pipeline first.',
    cuisineLegend: 'Top Categories',
  },
  logq: {
    withLogqTitle: 'LogQ Correction ON',
    withoutLogqTitle: 'LogQ Correction OFF (Naive In-Batch)',
    recallAtK: 'Recall@{{k}}',
    ndcgAtK: 'NDCG@{{k}}',
    catalogCoverage: 'Catalog Coverage',
    avgPopularity: 'Avg Recommended Popularity',
    deltaBadge: 'LogQ Impact',
    topItemsTitle: 'Most Frequently Recommended Items',
    shareLabel: '{{pct}}% of queries',
    insightTitle: 'Why LogQ Matters in Production RecSys',
    insightBody:
      'In-batch softmax treats popular items as frequent negatives, distorting gradients. Subtracting log(Q(item)) corrects sampling bias so the Two-Tower model surfaces relevant niche items instead of collapsing onto head popularity.',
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
