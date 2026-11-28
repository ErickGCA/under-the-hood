import type { Translations } from './en';

export const ptBR: Translations = {
  app: {
    title: 'Food RecSys Lab',
    subtitle: 'Inspetor Two-Tower + FAISS + Ranker Estágio 2',
    backendOnline: 'API Online',
    backendOffline: 'API Offline',
    backendChecking: 'Verificando API...',
    languageLabel: 'Idioma',
  },
  nav: {
    playground: 'Funil Interativo',
    embeddings: 'Espaço Vetorial & Máquina do Tempo',
    logq: 'Lab A/B LogQ',
    lessons: 'Trilhas de Estudo',
  },
  status: {
    offlineTitle: 'Backend FastAPI inacessível',
    offlineHint:
      'Suba a API do food-recsys em http://localhost:8000 para inspecionar recomendações, embeddings e latência de cache ao vivo.',
    retry: 'Tentar novamente',
    comingSoonBadge: 'Pronto para o próximo slice',
  },
  sections: {
    playgroundTitle: 'Raio-X do Funil & Playground Interativo',
    playgroundDesc:
      'Inspecione cada estágio do pipeline de recomendação: lookup no Redis, recuperação Two-Tower + FAISS, re-ranking MLP no Estágio 2, diversidade MMR e feedback de pedidos ao vivo.',
    embeddingsTitle: 'Espaço de Embeddings 2D & Máquina do Tempo',
    embeddingsDesc:
      'Explore como os embeddings dos itens se organizam por categoria no espaço PCA 2D e avance da Época 0 até a Época 12 para ver os clusters surgindo no treino.',
    logqTitle: 'Lab A/B de Viés de Popularidade (LogQ)',
    logqDesc:
      'Compare a recuperação Two-Tower com e sem correção LogQ do Google em Recall@K, NDCG@K, cobertura de catálogo e concentração de popularidade.',
    lessonsTitle: 'Trilhas Guiadas de Aprendizado (v2)',
    lessonsDesc:
      'Quatro trilhas práticas interativas cobrindo Embeddings, escalabilidade Two-Tower + FAISS, Viés de Popularidade & LogQ e Ranking Multi-Estágio & Diversidade.',
  },
};
