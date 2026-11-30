import type { GlossaryKey } from '../../../i18n/glossary';
import type { Locale } from '../../../i18n/I18nContext';

export type TargetLabTab = 'playground' | 'embeddings' | 'logq';

export interface LessonQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonTrack {
  id: string;
  number: string;
  durationMin: number;
  targetTab: TargetLabTab;
  glossaryTerms: GlossaryKey[];
  title: string;
  objective: string;
  paragraphs: string[];
  steps: Array<{ id: string; text: string }>;
  quiz: LessonQuiz;
}

export const LESSON_TRACKS: Record<Locale, LessonTrack[]> = {
  en: [
    {
      id: 'what-is-recsys',
      number: '00',
      durationMin: 3,
      targetTab: 'playground',
      glossaryTerms: ['twoTower', 'stage2Mlp', 'historySource'],
      title: 'What Is a Recommender System?',
      objective:
        'Get the big picture: how one request turns thousands of products into a short, ordered list.',
      paragraphs: [
        'A recommender system picks, out of a large catalog, the few items a person is most likely to want right now. Here the catalog is grocery products, and each user is a shopper profile built from past orders.',
        'It works in two stages. Stage 1 (retrieval) is fast and rough: it narrows thousands of products down to a short list of candidates. Stage 2 (ranking) is slower and careful: it looks at each candidate in detail and decides the final order. Every other lesson zooms into one piece of this pipeline.',
      ],
      steps: [
        {
          id: 'rs-1',
          text: 'Open Funnel X-Ray and read the five stages of the latency bar from left to right.',
        },
        {
          id: 'rs-2',
          text: 'Pick a different user in User Profile and watch the final list change.',
        },
        {
          id: 'rs-3',
          text: 'Click "Late Night (03:00)" in Quick Experiments and look at the Catalog Filter stage: it counts products removed because their store is closed.',
        },
      ],
      quiz: {
        question:
          'Why does the system work in two stages instead of carefully scoring every product?',
        options: [
          'Careful scoring is expensive, so a fast first stage builds a short list and the careful second stage orders only that list.',
          'Because each stage is trained on a different dataset.',
          'So the second stage can translate the list into the shopper language.',
        ],
        correctIndex: 0,
        explanation:
          'This retrieval then ranking split is standard across the industry: cheap math over the whole catalog, expensive math over a few candidates.',
      },
    },
    {
      id: 'embeddings',
      number: '01',
      durationMin: 4,
      targetTab: 'embeddings',
      glossaryTerms: ['pca2d', 'twoTower', 'recallAtK'],
      title: 'What is an Embedding?',
      objective:
        'Understand how neural encoders turn sparse IDs and categories into dense geometry.',
      paragraphs: [
        'A raw product ID like "ic_p_13176" carries zero semantic meaning: a model cannot tell whether it is closer to bananas or motor oil. An embedding maps each item to a dense 32-dimensional vector where items ordered by similar users end up near each other.',
        'Because humans cannot see 32 dimensions, this lab projects all vectors into a shared 2D PCA plane fitted on the final epoch. At Epoch 0 the points are random noise; by Epoch 12 clear category neighborhoods emerge.',
      ],
      steps: [
        {
          id: 'emb-1',
          text: 'Open Embedding Space in Training Time Machine mode and inspect Epoch 0.',
        },
        {
          id: 'emb-2',
          text: 'Press Play (or scrub to Epoch 12) and watch Recall@K climb as category clusters tighten.',
        },
        {
          id: 'emb-3',
          text: 'Switch to Live Catalog + User Vector mode and hover points connected to YOU by dashed rays.',
        },
      ],
      quiz: {
        question: 'Why does the Time Machine reuse a single PCA basis across all epochs?',
        options: [
          'So point movement from Epoch 0 to Epoch 12 is visually comparable in the same coordinate frame.',
          'Because PCA can only be computed once per browser session.',
          'To force every category to have the exact same number of points.',
        ],
        correctIndex: 0,
        explanation:
          'Fitting PCA independently per epoch can randomly rotate or flip axes. Sharing one basis lets you observe genuine cluster formation.',
      },
    },
    {
      id: 'two-tower-faiss',
      number: '02',
      durationMin: 5,
      targetTab: 'playground',
      glossaryTerms: ['twoTower', 'faiss', 'redisCache'],
      title: 'Why Two-Tower + FAISS Scales',
      objective: 'See how decoupling User and Item encoders keeps serving latency under 10 ms.',
      paragraphs: [
        'Scoring a user against 100,000 items with a single cross-network on every request is too slow for real-time delivery apps. Two-Tower solves this by separating the User Tower and Item Tower so item vectors are pre-computed offline and indexed in FAISS.',
        'At serving time, Redis returns the user profile in sub-millisecond time, the User Tower runs once to emit a 32-dim query vector, and FAISS retrieves Top-N nearest neighbors via L2-normalized inner product.',
      ],
      steps: [
        {
          id: 'tt-1',
          text: 'Open Funnel X-Ray and note the latency of each of the 5 serving stages.',
        },
        {
          id: 'tt-2',
          text: 'Click "Trigger Cache MISS" in Quick Experiments and compare Stage 1 latency on MISS vs HIT.',
        },
        {
          id: 'tt-3',
          text: 'Change the Hour slider and confirm User Tower + FAISS stay fast even as context changes.',
        },
      ],
      quiz: {
        question: 'Which tower runs online during a live recommendation request?',
        options: [
          'Only the User Tower; Item vectors are pre-computed offline and stored in FAISS.',
          'Only the Item Tower; User vectors are pre-computed for every possible hour and day.',
          'Both towers run over the full catalog on every HTTP request.',
        ],
        correctIndex: 0,
        explanation:
          'Decoupling allows O(1) online neural inference (User Tower) paired with sub-millisecond vector search (FAISS).',
      },
    },
    {
      id: 'popularity-logq',
      number: '03',
      durationMin: 4,
      targetTab: 'logq',
      glossaryTerms: ['logq', 'recallAtK', 'ndcgAtK', 'catalogCoverage'],
      title: 'Popularity Bias & LogQ Correction',
      objective: 'Learn why naive in-batch softmax hurts retrieval and how Google LogQ fixes it.',
      paragraphs: [
        'Two-Tower models are typically trained with in-batch negatives: every other item in the mini-batch acts as a negative example. Because popular items appear in many batches, they get penalized disproportionately as negatives, distorting their embeddings.',
        'Google LogQ subtracts log(Q(item)) from each logit during training, where Q(item) is the sampling probability of that item. On Instacart, this single correction boosts Recall@10 by more than +12 percentage points.',
      ],
      steps: [
        {
          id: 'logq-1',
          text: 'Open LogQ A/B and read the top Delta KPI strip for Recall@10, NDCG@10, and Coverage.',
        },
        {
          id: 'logq-2',
          text: 'Compare the Most Frequently Recommended Items list between LogQ ON and LogQ OFF.',
        },
        {
          id: 'logq-3',
          text: 'Inspect the trade-off between higher Recall@10 and Catalog Coverage across both variants.',
        },
      ],
      quiz: {
        question: 'What problem does subtracting log(Q(item)) during in-batch softmax solve?',
        options: [
          'It corrects sampling bias caused by frequent items appearing too often as in-batch negatives.',
          'It removes closed restaurants from the catalog at serving time.',
          'It compresses 32-dimensional embeddings into 2D coordinates.',
        ],
        correctIndex: 0,
        explanation:
          'LogQ is an importance-sampling correction that restores unbiased softmax gradients under non-uniform item frequencies.',
      },
    },
    {
      id: 'ranking-diversity',
      number: '04',
      durationMin: 5,
      targetTab: 'playground',
      glossaryTerms: ['stage2Mlp', 'crossFeatures', 'historySource', 'mmr', 'rankDelta'],
      title: 'Retrieval vs. Ranking, Multi-Source & MMR',
      objective: 'Inspect how Stage-2 cross-features and MMR diversity shape the final Top-K list.',
      paragraphs: [
        'Stage-1 retrieval maximizes recall across multiple sources: FAISS vector search (discovery) plus Personal History (repeat orders). However, dot products cannot capture fine-grained user-item interactions like price fit or weekend context.',
        'Stage-2 feeds 6 cross-features per candidate into an out-of-fold MLP Ranker, producing the S1 -> S2 rank deltas you see in the table. Finally, Maximal Marginal Relevance (MMR) and a per-category cap trade a bit of raw score for category variety.',
      ],
      steps: [
        {
          id: 'rk-1',
          text: 'In Funnel X-Ray, click a row with a positive rank delta (+N) and inspect its 6 cross-features.',
        },
        {
          id: 'rk-2',
          text: 'Click "High Diversity (lambda = 0.65)" and compare the category mix against "Pure Relevance".',
        },
        {
          id: 'rk-3',
          text: 'Click "+ Order" on an item with a higher price tier ($$$$) and watch the live avg ticket update.',
        },
      ],
      quiz: {
        question: 'Why combine FAISS retrieval with a Personal History candidate source?',
        options: [
          'So Stage-2 can rank both novel discovery items and repeat favorites in one unified shortlist.',
          'Because FAISS cannot return more than 3 items per query.',
          'To skip computing cross-features for repeat orders.',
        ],
        correctIndex: 0,
        explanation:
          'Food and grocery delivery have strong repeat behavior; multi-source candidate generation lets Stage-2 balance reorders and discovery.',
      },
    },
  ],
  'pt-BR': [
    {
      id: 'what-is-recsys',
      number: '00',
      durationMin: 3,
      targetTab: 'playground',
      glossaryTerms: ['twoTower', 'stage2Mlp', 'historySource'],
      title: 'O que é um Sistema de Recomendação?',
      objective:
        'Ver o todo: como um pedido transforma milhares de produtos numa lista curta e ordenada.',
      paragraphs: [
        'Um sistema de recomendação escolhe, dentro de um catálogo grande, os poucos itens que uma pessoa mais provavelmente quer agora. Aqui o catálogo são produtos de mercado, e cada usuário é um perfil de cliente montado a partir de pedidos antigos.',
        'Ele funciona em duas etapas. O Estágio 1 (recuperação) é rápido e grosseiro: reduz milhares de produtos a uma lista curta de candidatos. O Estágio 2 (ranking) é mais lento e cuidadoso: olha cada candidato em detalhe e decide a ordem final. Cada uma das outras trilhas aprofunda uma peça desse caminho.',
      ],
      steps: [
        {
          id: 'rs-1',
          text: 'Abra o Raio-X do Funil e leia os cinco estágios da barra de latência, da esquerda para a direita.',
        },
        {
          id: 'rs-2',
          text: 'Escolha outro usuário em Perfil do Usuário e veja a lista final mudar.',
        },
        {
          id: 'rs-3',
          text: 'Clique em "Madrugada (03:00)" nos Experimentos Rápidos e olhe o estágio Filtro Catálogo: ele conta os produtos removidos porque a loja está fechada.',
        },
      ],
      quiz: {
        question:
          'Por que o sistema trabalha em duas etapas em vez de avaliar com cuidado cada produto?',
        options: [
          'Avaliar com cuidado é caro; então uma primeira etapa rápida monta uma lista curta e a segunda, cuidadosa, ordena só essa lista.',
          'Porque cada etapa é treinada com um dataset diferente.',
          'Para a segunda etapa traduzir a lista para o idioma do cliente.',
        ],
        correctIndex: 0,
        explanation:
          'Essa divisão entre recuperação e ranking é padrão na indústria: conta barata sobre o catálogo inteiro, conta cara sobre poucos candidatos.',
      },
    },
    {
      id: 'embeddings',
      number: '01',
      durationMin: 4,
      targetTab: 'embeddings',
      glossaryTerms: ['pca2d', 'twoTower', 'recallAtK'],
      title: 'O que é um Embedding?',
      objective: 'Entender como encoders neurais transformam IDs esparsos em geometria densa.',
      paragraphs: [
        'Um ID bruto como "ic_p_13176" não carrega significado semântico: o modelo não sabe se ele é parecido com banana ou óleo de motor. Um embedding projeta cada item em um vetor denso de 32 dimensões onde itens comprados por usuários parecidos ficam próximos.',
        'Como humanos não enxergam 32 dimensões, o lab projeta todos os vetores em um plano PCA 2D compartilhado (ajustado na época final). Na Época 0 os pontos são ruído aleatório; na Época 12 surgem clusters nítidos por categoria.',
      ],
      steps: [
        {
          id: 'emb-1',
          text: 'Abra Espaço Vetorial no modo Máquina do Tempo e observe os pontos na Época 0.',
        },
        {
          id: 'emb-2',
          text: 'Clique em Reproduzir (ou arraste até a Época 12) e veja o Recall@K subir conforme os clusters se formam.',
        },
        {
          id: 'emb-3',
          text: 'Mude para Catálogo Ao Vivo + Vetor do Usuário e passe o mouse nos vizinhos ligados a VOCÊ.',
        },
      ],
      quiz: {
        question: 'Por que a Máquina do Tempo reutiliza uma única base PCA em todas as épocas?',
        options: [
          'Para que o movimento dos pontos da Época 0 à 12 seja comparável no mesmo sistema de coordenadas.',
          'Porque o PCA só pode ser calculado uma vez por sessão no navegador.',
          'Para forçar todas as categorias a terem exatamente o mesmo número de itens.',
        ],
        correctIndex: 0,
        explanation:
          'Ajustar o PCA separado por época pode girar ou espelhar os eixos aleatoriamente. Uma base única mostra a evolução real dos clusters.',
      },
    },
    {
      id: 'two-tower-faiss',
      number: '02',
      durationMin: 5,
      targetTab: 'playground',
      glossaryTerms: ['twoTower', 'faiss', 'redisCache'],
      title: 'Por que Two-Tower + FAISS escala?',
      objective: 'Ver como desacoplar User Tower e Item Tower mantém a latência abaixo de 10 ms.',
      paragraphs: [
        'Avaliar um usuário contra 100.000 itens com uma rede cruzada a cada requisição é lento demais para apps de delivery em tempo real. O Two-Tower resolve isso separando User Tower e Item Tower: os vetores dos itens são pré-calculados offline e indexados no FAISS.',
        'No serving online, o Redis entrega o perfil do usuário em menos de 1 ms, a User Tower roda uma única vez para gerar o vetor de busca (32 dims) e o FAISS retorna os vizinhos mais próximos via produto interno L2.',
      ],
      steps: [
        {
          id: 'tt-1',
          text: 'Abra Raio-X do Funil e observe a latência em milissegundos de cada um dos 5 estágios.',
        },
        {
          id: 'tt-2',
          text: 'Clique em "Forçar Cache MISS" nos Experimentos Rápidos e compare o Estágio 1 em MISS vs HIT.',
        },
        {
          id: 'tt-3',
          text: 'Mude o slider de Hora e confirme que User Tower + FAISS continuam sub-milissegundo.',
        },
      ],
      quiz: {
        question: 'Qual torre roda online durante uma requisição de recomendação ao vivo?',
        options: [
          'Apenas a User Tower; os vetores de itens são pré-calculados offline e indexados no FAISS.',
          'Apenas a Item Tower; os vetores de usuários são pré-calculados para todas as horas.',
          'As duas torres rodam sobre o catálogo inteiro em cada chamada HTTP.',
        ],
        correctIndex: 0,
        explanation:
          'O desacoplamento permite inferência neural O(1) online (User Tower) combinada com busca vetorial sub-ms no FAISS.',
      },
    },
    {
      id: 'popularity-logq',
      number: '03',
      durationMin: 4,
      targetTab: 'logq',
      glossaryTerms: ['logq', 'recallAtK', 'ndcgAtK', 'catalogCoverage'],
      title: 'Viés de Popularidade e Correção LogQ',
      objective:
        'Entender por que o softmax in-batch ingênuo degrada o recall e como o LogQ corrige.',
      paragraphs: [
        'Modelos Two-Tower costumam treinar com negativos in-batch: os outros itens do mesmo mini-batch viram exemplos negativos. Como itens populares aparecem em muitos batches, eles sofrem penalização excessiva como negativos, distorcendo seus embeddings.',
        'A correção LogQ do Google subtrai log(Q(item)) dos logits durante o treino, onde Q(item) é a probabilidade de amostragem do item. No Instacart, esse ajuste eleva o Recall@10 em mais de +12 pontos percentuais.',
      ],
      steps: [
        {
          id: 'logq-1',
          text: 'Abra Lab A/B LogQ e analise a faixa superior de deltas em Recall@10, NDCG@10 e Cobertura.',
        },
        {
          id: 'logq-2',
          text: 'Compare a lista de Itens Mais Frequentemente Recomendados entre LogQ LIGADA e DESLIGADA.',
        },
        {
          id: 'logq-3',
          text: 'Observe o trade-off entre maior Recall@10 e Cobertura de Catálogo nas duas variantes.',
        },
      ],
      quiz: {
        question: 'Qual problema a subtração de log(Q(item)) no softmax in-batch resolve?',
        options: [
          'Corrige o viés de amostragem causado por itens frequentes aparecerem demais como negativos in-batch.',
          'Remove restaurantes fechados do catálogo durante o serving.',
          'Comprime embeddings de 32 dimensões em coordenadas 2D.',
        ],
        correctIndex: 0,
        explanation:
          'LogQ é uma correção de importance sampling que restaura gradientes não enviesados quando a frequência dos itens não é uniforme.',
      },
    },
    {
      id: 'ranking-diversity',
      number: '04',
      durationMin: 5,
      targetTab: 'playground',
      glossaryTerms: ['stage2Mlp', 'crossFeatures', 'historySource', 'mmr', 'rankDelta'],
      title: 'Retrieval vs. Ranking, Multi-Source e MMR',
      objective: 'Inspecionar como as cross-features do Estágio 2 e o MMR moldam o Top-K final.',
      paragraphs: [
        'A recuperação do Estágio 1 maximiza recall juntando duas fontes: busca vetorial FAISS (descoberta) e Histórico Pessoal (recompra). Porém, produto escalar puro não captura interações finas como aderência de preço ou contexto de fim de semana.',
        'O Estágio 2 calcula 6 cross-features por candidato e as envia para um Ranker MLP treinado out-of-fold, gerando os deltas E1 -> E2 da tabela. Por fim, o MMR (lambda) e o teto por categoria equilibram relevância com variedade.',
      ],
      steps: [
        {
          id: 'rk-1',
          text: 'No Raio-X do Funil, clique em uma linha com delta positivo (+N) e inspecione suas 6 cross-features.',
        },
        {
          id: 'rk-2',
          text: 'Clique em "Alta Diversidade (lambda = 0.65)" e compare o mix de categorias com "Relevância Pura".',
        },
        {
          id: 'rk-3',
          text: 'Clique em "+ Pedido" em um item de faixa alta ($$$$) e observe o ticket médio ao vivo atualizar.',
        },
      ],
      quiz: {
        question: 'Por que combinar busca FAISS com a fonte de Histórico Pessoal?',
        options: [
          'Para o Estágio 2 ranquear juntos itens novos de descoberta e favoritos de recompra na mesma lista.',
          'Porque o FAISS não consegue retornar mais do que 3 itens por consulta.',
          'Para pular o cálculo das cross-features em itens já comprados.',
        ],
        correctIndex: 0,
        explanation:
          'Em delivery e mercado a recompra é muito forte; geração multi-fonte deixa o Estágio 2 equilibrar recompra e descoberta.',
      },
    },
  ],
};
