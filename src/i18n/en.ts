export const en = {
  app: {
    title: 'Under the Hood',
    subtitle: 'Recommendation Systems: how a delivery app decides what to show you',
    backendOnline: 'API Online',
    backendOffline: 'API Offline',
    backendChecking: 'Checking API...',
    languageLabel: 'Language',
    glossaryHint: 'Click or hover underlined terms for a plain-language explanation',
  },
  glossary: {
    technical: 'Technical detail',
    inPipeline: 'In this pipeline',
    tryIt: 'Try it',
  },
  nav: {
    intro: 'Start Here',
    playground: 'Funnel X-Ray',
    embeddings: 'Embedding Space',
    logq: 'LogQ A/B',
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
    introTitle: 'How Does an App Decide What to Show You?',
    introDesc:
      'A short tour in plain words. No machine learning background needed: every technical term on the other tabs is explained when you click it.',
    playgroundTitle: 'Serving Funnel X-Ray',
    playgroundDesc:
      'Trace a single recommendation request across Redis feature lookup, Two-Tower + FAISS retrieval, catalog filtering, and Stage-2 MLP + MMR re-ranking.',
    embeddingsTitle: '2D Embedding Space & Training Time Machine',
    embeddingsDesc:
      'Observe how item vectors cluster by category in shared 2D PCA space across training epochs, or inspect the live user vector against Top-K neighbors.',
    logqTitle: 'LogQ Popularity Bias A/B',
    logqDesc:
      'Compare Two-Tower retrieval trained with and without Google LogQ sampling bias correction across Recall@K, NDCG@K, catalog coverage, and head concentration.',
    lessonsTitle: 'Guided Learning Tracks',
    lessonsDesc:
      'Five hands-on lessons, from the big picture to the live Two-Tower, FAISS, Stage-2 Ranker, and LogQ panels.',
  },
  intro: {
    leadQuestion:
      'You open a grocery delivery app at 8 pm. Out of thousands of products, it shows you ten. How did it pick them?',
    leadBody:
      'This lab answers that question by opening up a working recommendation system, the same kind of machinery large delivery apps run. The model behind every screen was trained on real grocery orders from the public Instacart dataset.',
    pathTitle: 'The path of one recommendation',
    pathIntro:
      'Every time the app builds your list, the same five steps run in order. The Funnel X-Ray tab shows them live, with real timings.',
    techLabel: 'Technical name: {{name}}',
    step1Title: 'Remember who you are',
    step1Body:
      'The app looks up a short summary of you: your favorite category and how much you usually spend.',
    step1Tech: 'Feature Lookup (Redis)',
    step2Title: 'Turn you into a list of numbers',
    step2Body:
      'A small neural network turns that summary, plus the hour and the day, into 32 numbers. Think of them as the position of your taste on a map.',
    step2Tech: 'User Tower',
    step3Title: 'Find the products closest to you on that map',
    step3Body:
      'Every product already has its own position on the same map. The system grabs a short list of the products nearest to yours.',
    step3Tech: 'FAISS Search',
    step4Title: 'Drop what you cannot order right now',
    step4Body: 'Products from stores that are closed at this hour leave the list.',
    step4Tech: 'Catalog Filter',
    step5Title: 'Look closer, reorder, and mix it up',
    step5Body:
      'A second network checks each candidate in detail (price, rating, delivery time, weekend) and reorders the list. A last pass keeps it from showing ten products from the same aisle.',
    step5Tech: 'Stage-2 MLP + MMR',
    ideasTitle: 'Two ideas that make the rest click',
    idea1Title: 'Similar taste, nearby points',
    idea1Body:
      'During training the model reads many past orders and moves products bought by the same people closer together on the map. That learned position is what the other tabs call an embedding.',
    idea2Title: 'Fast first, careful second',
    idea2Body:
      'Scoring every product carefully on every request would be too slow. So the system first grabs a short list quickly (retrieval), then spends its time ordering only that list (ranking).',
    nextTitle: 'Where to go next',
    nextLessonsBody:
      'Recommended: the guided lessons walk through each screen step by step, with a quick check at the end.',
    startLessons: 'Start Lesson 00',
    nextLabBody:
      'Prefer to explore? Open the live request and change the user, the hour, and the day.',
    openLab: 'Open the Funnel X-Ray',
    backendNote:
      'The live tabs (Funnel X-Ray, Embedding Space, LogQ A/B) need the food-recsys backend running on your machine. This page and the lesson texts work without it.',
  },
  lessons: {
    progressTitle: 'Track Progress',
    progressSummary: '{{done}} of {{total}} steps completed',
    minutesLabel: '{{min}} min',
    completedBadge: 'Done',
    conceptTitle: 'Core Intuition',
    relatedTerms: 'Key Terms (click or hover to read)',
    handsOnTitle: 'Hands-On Steps',
    openInLab: 'Open in {{tab}}',
    quizTitle: 'Quick Check',
    quizCorrect: 'Correct.',
    quizIncorrect: 'Not quite.',
    resetProgress: 'Reset progress',
    guideAriaLabel: 'Guided lesson steps',
    guideLabel: 'Guided lesson {{number}}',
    guideProgress: '{{done}} of {{total}} steps',
    guideCollapse: 'Hide steps',
    guideExpand: 'Show steps',
    guideClose: 'Close guide',
    guideBack: 'Back to the lesson',
    guideAllDone: 'All steps done. Go back to the lesson to answer the quick check.',
  },
  playground: {
    controlsTitle: 'Request Context',
    experimentsTitle: 'Quick Experiments',
    expCacheMiss: 'Trigger Cache MISS',
    expDiversity: 'High Diversity (λ = 0.65)',
    expPureRelevance: 'Pure Relevance (λ = 0.00)',
    expLateNight: 'Late Night (03:00)',
    userLabel: 'User Profile',
    hourLabel: 'Hour',
    dayLabel: 'Day of Week',
    topKLabel: 'Top-K',
    diversityLabel: 'MMR λ',
    maxPerCategoryLabel: 'Max / Category',
    unlimitedOption: 'Unlimited',
    evictCacheButton: 'Evict Redis Cache',
    evictingCache: 'Evicting...',
    cacheEvictedToast: 'Redis cache evicted for {{userId}}. Next lookup will miss cache.',
    cacheNotPresentToast: 'No cached entry found for {{userId}}.',
    orderCreatedToast: 'Order recorded for {{name}}. User avg ticket updated to ${{ticket}}.',
    orderReplayToast: 'Idempotent replay detected for {{name}}.',
    userProfileBadge: 'Preferred: {{cuisine}} · Avg ticket: ${{ticket}}',
    pipelineTitle: 'Serving Latency Breakdown',
    cacheHit: 'Redis HIT',
    cacheMiss: 'Redis MISS',
    totalLatency: 'Total {{ms}}',
    stageLookup: '1. Feature Lookup',
    stageUserTower: '2. User Tower',
    stageFaiss: '3. FAISS Search',
    stageEnrichment: '4. Catalog Filter',
    stageRanking: '5. Stage-2 MLP + MMR',
    candidatesCount: '{{count}} candidates',
    filteredOutCount: '{{count}} closed',
    finalTopKCount: 'Top {{count}}',
    resultsTitle: 'Stage-2 Ranked Results',
    colRank: '#',
    colItem: 'Item',
    colCategory: 'Category',
    colMovement: 'S1 → S2',
    colS1: 'S1 Score',
    colS2: 'S2 Score',
    colAction: 'Feedback',
    stage1RankBadge: 'S1 #{{rank}}',
    stage1Unranked: 'History',
    deliveryEta: '{{min}} min',
    openHours: '{{open}}h to {{close}}h',
    inspectorTitle: 'Item Attribution Inspector',
    inspectorSubtitle: 'Click any row to inspect the 6 Stage-2 cross-features.',
    inspectorMovementUp: 'Climbed {{delta}} spots from Stage-1 #{{s1}} to #{{s2}}.',
    inspectorMovementDown: 'Dropped {{delta}} spots from Stage-1 #{{s1}} to #{{s2}}.',
    inspectorMovementSame: 'Held position #{{s2}} from Stage-1.',
    inspectorMovementHistory: 'Injected via Personal History source and ranked #{{s2}} by Stage-2.',
    simulateOrder: '+ Order',
    ordering: 'Saving...',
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
      delivery_speed_norm: 'Delivery Speed',
      is_weekend: 'Weekend Flag',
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
    pointsShown: '{{count}} items · shared 2D PCA',
    hoverPrompt: 'Hover any point on the plot to inspect metadata and PCA coordinates.',
    trainLossNotApplicable: 'N/A',
    epochZeroNote:
      'Epoch 0 is the model before any training: every product sits at a random spot, so Recall@K is about what random picks would score. There is no loss yet because no training step has run.',
    noEpochs: 'No training epoch snapshots found. Run the training pipeline first.',
    cuisineLegend: 'Top Categories',
  },
  logq: {
    withLogqTitle: 'LogQ Correction ON',
    withoutLogqTitle: 'LogQ Correction OFF (Naive In-Batch)',
    recallAtK: 'Recall@{{k}}',
    ndcgAtK: 'NDCG@{{k}}',
    catalogCoverage: 'Catalog Coverage',
    avgPopularity: 'Avg Rec. Popularity',
    deltaBadge: 'LogQ Delta',
    topItemsTitle: 'Most Frequently Recommended Items',
    shareLabel: '{{pct}}%',
    popularityNoteTitle: 'Wait, the correction recommends more popular items?',
    popularityNoteBody:
      'Yes, and that is expected. Without LogQ, popular products show up so often as "wrong answers" during training that the model learns to push them away: it spreads its picks across more of the catalog but misses what people actually buy. LogQ removes that unfair penalty, so popular products get their fair score back, Recall@{{k}} rises, and coverage drops a little. The "popularity bias" being fixed is a bias in training, not in the final list.',
    insightTitle: 'Why LogQ Correction Matters',
    insightBody:
      'In-batch softmax samples popular items frequently as negatives, distorting gradients. Subtracting log(Q(item)) corrects sampling bias so the Two-Tower encoder retrieves relevant items across the catalog.',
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
