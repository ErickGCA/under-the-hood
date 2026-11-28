import type {
  CacheEvictResponse,
  CreateOrderRequest,
  CreateOrderResponse,
  EmbeddingPointDTO,
  FunnelInspectResponse,
  HealthResponse,
  LogQComparisonResponse,
  RecommendRequest,
  TrainingEpochsResponse,
  UserSummaryDTO,
} from './types';

export class ApiError extends Error {
  readonly status: number;
  readonly detail: string;

  constructor(status: number, detail: string) {
    super(`API Error ${status}: ${detail}`);
    this.name = 'ApiError';
    this.status = status;
    this.detail = detail;
  }
}

export interface RecSysClientConfig {
  baseUrl: string;
  apiKey: string;
  fetchImpl?: typeof fetch;
}

function getDefaultConfig(): RecSysClientConfig {
  return {
    baseUrl: (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://localhost:8000',
    apiKey: (import.meta.env.VITE_API_KEY as string | undefined) ?? 'dev-recsys-key',
  };
}

export function createRecSysClient(config: RecSysClientConfig = getDefaultConfig()) {
  const baseUrl = config.baseUrl.replace(/\/+$/, '');
  const fetchFn = config.fetchImpl ?? fetch;

  async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const response = await fetchFn(`${baseUrl}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...init.headers,
      },
    });

    if (!response.ok) {
      let detail = response.statusText;
      try {
        const body = (await response.json()) as { detail?: unknown };
        if (typeof body.detail === 'string') {
          detail = body.detail;
        }
      } catch {
        // Fallback to HTTP status text when error body is not JSON.
      }
      throw new ApiError(response.status, detail);
    }

    return (await response.json()) as T;
  }

  return {
    getHealth(): Promise<HealthResponse> {
      return request<HealthResponse>('/health');
    },

    getUsers(): Promise<UserSummaryDTO[]> {
      return request<UserSummaryDTO[]>('/users');
    },

    getEmbeddings(): Promise<EmbeddingPointDTO[]> {
      return request<EmbeddingPointDTO[]>('/embeddings');
    },

    inspectFunnel(payload: RecommendRequest): Promise<FunnelInspectResponse> {
      return request<FunnelInspectResponse>('/inspect/funnel', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    },

    getTrainingEpochs(): Promise<TrainingEpochsResponse> {
      return request<TrainingEpochsResponse>('/inspect/epochs');
    },

    getLogQComparison(): Promise<LogQComparisonResponse> {
      return request<LogQComparisonResponse>('/inspect/logq-ab');
    },

    createOrder(
      payload: CreateOrderRequest,
      idempotencyKey: string = crypto.randomUUID(),
    ): Promise<CreateOrderResponse> {
      return request<CreateOrderResponse>('/orders', {
        method: 'POST',
        headers: {
          'X-API-Key': config.apiKey,
          'Idempotency-Key': idempotencyKey,
        },
        body: JSON.stringify(payload),
      });
    },

    evictUserCache(userId: string): Promise<CacheEvictResponse> {
      return request<CacheEvictResponse>(`/cache/users/${encodeURIComponent(userId)}`, {
        method: 'DELETE',
        headers: {
          'X-API-Key': config.apiKey,
        },
      });
    },
  };
}

export const recsysClient = createRecSysClient();
