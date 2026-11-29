import type { Locale } from './I18nContext';

export type GlossaryKey =
  | 'twoTower'
  | 'faiss'
  | 'stage2Mlp'
  | 'mmr'
  | 'logq'
  | 'recallAtK'
  | 'ndcgAtK'
  | 'pca2d'
  | 'redisCache'
  | 'crossFeatures'
  | 'rankDelta'
  | 'historySource'
  | 'catalogCoverage';

export interface GlossaryEntry {
  title: string;
  category: string;
  summary: string;
  inPipeline: string;
  tryIt: string;
}

export const GLOSSARY: Record<Locale, Record<GlossaryKey, GlossaryEntry>> = {
  en: {
    twoTower: {
      title: 'Two-Tower Neural Network',
      category: 'Stage 1 · Retrieval',
      summary:
        'A dual-encoder architecture that projects users and items independently into the same vector space.',
      inPipeline:
        'Item vectors are pre-computed offline. At request time, only the User Tower runs to produce a 32-dim query vector.',
      tryIt:
        'Switch users or change the hour of day to watch the User Tower latency (~1 ms) stay constant.',
    },
    faiss: {
      title: 'FAISS Vector Search',
      category: 'Stage 1 · Retrieval',
      summary:
        'Facebook AI Similarity Search finds the closest item vectors to a user vector in sub-millisecond time.',
      inPipeline:
        'Computes exact inner product (cosine similarity on L2-normalized vectors) to fetch Top-N Stage-1 candidates.',
      tryIt:
        'Open the Embeddings tab in Live mode to see the rays from YOU to the nearest FAISS neighbors.',
    },
    stage2Mlp: {
      title: 'Stage-2 MLP Ranker',
      category: 'Stage 2 · Ranking',
      summary:
        'A compact neural network that re-scores only the shortlisted candidates using richer user × item cross-features.',
      inPipeline:
        'Trained out-of-fold on a strict chronological split to avoid leakage, combining retrieval score with price fit, rating, and context.',
      tryIt:
        'Click any row in the ranking table to inspect the 6 cross-features feeding the Stage-2 MLP.',
    },
    mmr: {
      title: 'Maximal Marginal Relevance (MMR)',
      category: 'Stage 2 · Diversity',
      summary:
        'Greedy re-ranking that balances item relevance against similarity to already selected items.',
      inPipeline:
        'Controlled by lambda (0 = pure relevance, 1 = pure diversity) plus an optional hard cap per category.',
      tryIt:
        'Drag lambda from 0.00 to 0.65 and watch repeated categories drop down the Top-K list.',
    },
    logq: {
      title: 'LogQ Popularity Correction',
      category: 'Training · Bias',
      summary:
        'Google’s sampling-bias correction for in-batch softmax that subtracts log(Q(item)) from logits during training.',
      inPipeline:
        'Prevents frequent items from being over-penalized as negatives, improving Recall@10 by +12.9 pp on Instacart.',
      tryIt:
        'Open the LogQ A/B Lab tab to compare Recall@10, NDCG@10, and top-item concentration side by side.',
    },
    recallAtK: {
      title: 'Recall@K',
      category: 'Evaluation Metric',
      summary:
        'Fraction of relevant test items that appear anywhere inside the Top-K recommendations.',
      inPipeline:
        'Measures whether the right item made it into the shortlist — order within Top-K does not affect Recall@K.',
      tryIt:
        'Scrub from Epoch 0 to Epoch 12 in the Time Machine to watch Recall@K climb as clusters form.',
    },
    ndcgAtK: {
      title: 'NDCG@K',
      category: 'Evaluation Metric',
      summary:
        'Normalized Discounted Cumulative Gain rewards putting the right item at #1 much more than at #10.',
      inPipeline:
        'Used alongside Recall@K to evaluate ranking quality, not just shortlist presence.',
      tryIt: 'Compare NDCG@10 in the LogQ A/B tab to see how LogQ improves top-of-list precision.',
    },
    pca2d: {
      title: 'Shared 2D PCA Projection',
      category: 'Visualization',
      summary:
        'Principal Component Analysis compresses 32-dimensional embeddings into 2D coordinates while preserving global variance.',
      inPipeline:
        'A single PCA basis fitted on the final epoch is shared across all checkpoints so cluster movement is comparable.',
      tryIt:
        'Press Play in the Training Time Machine to watch categories separate from random noise.',
    },
    redisCache: {
      title: 'Redis Feature Store Cache',
      category: 'Online Serving',
      summary:
        'In-memory cache storing each user’s latest preferred category and average ticket for sub-millisecond lookups.',
      inPipeline:
        'Updated monotonically via a versioned Lua script after every ACID PostgreSQL order write.',
      tryIt:
        'Click "Evict Redis Cache" and watch the Stage-1 lookup switch from HIT to MISS, then back to HIT.',
    },
    crossFeatures: {
      title: '6 Cross-Features',
      category: 'Stage 2 · Features',
      summary:
        'Pairwise signals computed at serving time between the current user context and each candidate item.',
      inPipeline:
        'Includes retrieval_score, cuisine_match, ticket_price_diff, rating_norm, delivery_speed_norm, and is_weekend.',
      tryIt:
        'Toggle between weekday (Mon) and weekend (Sat) and watch is_weekend flip from 0.000 to 1.000.',
    },
    rankDelta: {
      title: 'Stage-1 → Stage-2 Rank Delta',
      category: 'Stage 2 · Movement',
      summary:
        'Shows how many positions an item climbed (+) or dropped (-) after Stage-2 re-ranking.',
      inPipeline:
        'Large positive deltas reveal where Stage-2 cross-features overrode pure vector similarity.',
      tryIt:
        'Look for green +N badges in the table and click those rows to see which feature boosted them.',
    },
    historySource: {
      title: 'Multi-Source: Personal History',
      category: 'Stage 1 · Retrieval',
      summary:
        'Candidates injected directly from the user’s past orders alongside FAISS vector retrieval.',
      inPipeline:
        'Essential for grocery/food repeat purchases: Stage-2 ranks FAISS discovery items and repeat items together.',
      tryIt:
        'Place an order with "+ Order" to update user features and observe how the list adapts.',
    },
    catalogCoverage: {
      title: 'Catalog Coverage',
      category: 'Evaluation Metric',
      summary:
        'Percentage of unique catalog items recommended at least once across all evaluation users.',
      inPipeline:
        'Guards against popularity collapse where a model recommends the exact same 10 items to everyone.',
      tryIt:
        'Compare Coverage vs. Recall@10 in the LogQ A/B tab to see the relevance-diversity trade-off.',
    },
  },
  'pt-BR': {
    twoTower: {
      title: 'Rede Neural Two-Tower',
      category: 'Estágio 1 · Recuperação',
      summary:
        'Arquitetura de dois encoders independentes que projetam usuários e itens no mesmo espaço vetorial.',
      inPipeline:
        'Os vetores dos itens são pré-calculados offline. Na requisição, só a User Tower roda para gerar o vetor de busca (32 dims).',
      tryIt:
        'Troque o usuário ou o horário e veja a latência da User Tower (~1 ms) se manter constante.',
    },
    faiss: {
      title: 'Busca Vetorial FAISS',
      category: 'Estágio 1 · Recuperação',
      summary:
        'Biblioteca da Meta que encontra os vetores de itens mais próximos do usuário em menos de 1 milissegundo.',
      inPipeline:
        'Calcula produto interno (similaridade de cosseno em vetores normalizados L2) para buscar os candidatos do Estágio 1.',
      tryIt:
        'Abra a aba Embeddings no modo Ao Vivo para ver os raios ligando VOCÊ aos vizinhos do FAISS.',
    },
    stage2Mlp: {
      title: 'Ranker MLP (Estágio 2)',
      category: 'Estágio 2 · Ranking',
      summary:
        'Rede neural compacta que reordena apenas os candidatos filtrados usando cross-features mais ricas de usuário × item.',
      inPipeline:
        'Treinado out-of-fold em split cronológico estrito (sem vazamento), combinando score vetorial com preço, nota e contexto.',
      tryIt:
        'Clique em qualquer linha da tabela para inspecionar as 6 cross-features que alimentam o MLP.',
    },
    mmr: {
      title: 'Maximal Marginal Relevance (MMR)',
      category: 'Estágio 2 · Diversidade',
      summary:
        'Reordenação gulosa que equilibra relevância do item contra redundância em relação aos itens já escolhidos.',
      inPipeline:
        'Controlado por lambda (0 = relevância pura, 1 = diversidade pura) + limite opcional por categoria.',
      tryIt: 'Arraste lambda de 0.00 para 0.65 e veja categorias repetidas caindo na lista Top-K.',
    },
    logq: {
      title: 'Correção LogQ de Popularidade',
      category: 'Treino · Viés',
      summary:
        'Correção do Google para softmax in-batch que subtrai log(Q(item)) dos logits durante o treino.',
      inPipeline:
        'Evita penalizar itens frequentes em excesso como negativos, elevando Recall@10 em +12,9 pp no Instacart.',
      tryIt:
        'Abra a aba Lab A/B LogQ para comparar Recall@10, NDCG@10 e concentração de popularidade lado a lado.',
    },
    recallAtK: {
      title: 'Recall@K',
      category: 'Métrica de Avaliação',
      summary:
        'Fração dos itens relevantes do teste que apareceram em qualquer posição dentro do Top-K.',
      inPipeline:
        'Mede se o item certo entrou na lista curta — a ordem interna no Top-K não muda o Recall@K.',
      tryIt:
        'Arraste da Época 0 até a Época 12 na Máquina do Tempo para ver o Recall@K subir conforme os clusters se formam.',
    },
    ndcgAtK: {
      title: 'NDCG@K',
      category: 'Métrica de Avaliação',
      summary:
        'Normalized Discounted Cumulative Gain recompensa colocar o item certo em #1 muito mais do que em #10.',
      inPipeline: 'Usada junto com Recall@K para medir qualidade da ordenação no topo da lista.',
      tryIt: 'Compare o NDCG@10 no Lab A/B LogQ para ver o ganho de precisão no topo do ranking.',
    },
    pca2d: {
      title: 'Projeção PCA 2D Compartilhada',
      category: 'Visualização',
      summary:
        'Análise de Componentes Principais comprime embeddings de 32 dimensões em 2D preservando a variância global.',
      inPipeline:
        'Uma única base PCA ajustada na época final é reutilizada em todos os checkpoints para comparar o movimento dos clusters.',
      tryIt:
        'Aperte Reproduzir na Máquina do Tempo e veja categorias se separando do ruído aleatório.',
    },
    redisCache: {
      title: 'Cache de Features no Redis',
      category: 'Serving Online',
      summary:
        'Cache em memória que guarda a categoria preferida e o ticket médio recentes do usuário para leitura sub-ms.',
      inPipeline:
        'Atualizado de forma monotônica via script Lua versionado após cada gravação ACID no PostgreSQL.',
      tryIt:
        'Clique em "Limpar Cache Redis" e veja o lookup mudar de HIT para MISS e depois voltar a HIT.',
    },
    crossFeatures: {
      title: '6 Cross-Features',
      category: 'Estágio 2 · Features',
      summary:
        'Sinais calculados no momento da consulta cruzando o contexto atual do usuário com cada item candidato.',
      inPipeline:
        'Inclui retrieval_score, cuisine_match, ticket_price_diff, rating_norm, delivery_speed_norm e is_weekend.',
      tryIt:
        'Alterne entre dia útil (Seg) e fim de semana (Sáb) e veja is_weekend mudar de 0.000 para 1.000.',
    },
    rankDelta: {
      title: 'Delta de Rank (Estágio 1 → 2)',
      category: 'Estágio 2 · Reordenação',
      summary:
        'Mostra quantas posições um item subiu (+) ou caiu (-) após o re-ranking do Estágio 2.',
      inPipeline:
        'Deltas positivos altos revelam onde as cross-features do Estágio 2 superaram a similaridade vetorial pura.',
      tryIt:
        'Procure deltas verdes +N na tabela e clique na linha para ver qual feature impulsionou o item.',
    },
    historySource: {
      title: 'Multi-Source: Histórico Pessoal',
      category: 'Estágio 1 · Recuperação',
      summary:
        'Candidatos injetados direto do histórico de pedidos do usuário em paralelo à busca vetorial FAISS.',
      inPipeline:
        'Essencial em food/grocery onde há forte recompra: o Estágio 2 ranqueia descoberta FAISS e recompra juntos.',
      tryIt:
        'Registre um pedido com "+ Pedido" para atualizar as features do usuário e observar o impacto.',
    },
    catalogCoverage: {
      title: 'Cobertura de Catálogo',
      category: 'Métrica de Avaliação',
      summary:
        'Percentual de itens únicos do catálogo recomendados pelo menos uma vez entre todos os usuários avaliados.',
      inPipeline:
        'Evita colapso de popularidade onde o modelo recomenda sempre os mesmos 10 itens para todo mundo.',
      tryIt:
        'Compare Cobertura vs. Recall@10 no Lab A/B LogQ para ver o trade-off entre relevância e cauda longa.',
    },
  },
};
