/**
 * TypeScript DTOs mirroring `food_recsys/api/schemas.py` in the FastAPI backend.
 */

export interface HealthResponse {
  status: string;
}

export interface RecommendRequest {
  user_id: string;
  hour_of_day: number;
  day_of_week: number;
  top_k?: number;
  diversity_lambda?: number;
  max_per_category?: number | null;
}

export interface RestaurantDTO {
  restaurant_id: string;
  name: string;
  cuisine: string;
  price_tier: number;
  rating: number;
  avg_delivery_min: number;
  open_hour: number;
  close_hour: number;
}

export interface RecommendationItemDTO {
  restaurant: RestaurantDTO;
  score: number;
}

export interface StageTimingsDTO {
  user_lookup_ms: number;
  user_tower_ms: number;
  faiss_search_ms: number;
  enrichment_ms: number;
  ranking_ms: number;
  total_ms: number;
  cache_hit: boolean;
}

export interface UserSummaryDTO {
  user_id: string;
  avg_ticket: number;
  preferred_cuisine: string;
}

export interface EmbeddingPointDTO {
  restaurant_id: string;
  name: string;
  cuisine: string;
  x: number;
  y: number;
}

export interface CreateOrderRequest {
  user_id: string;
  restaurant_id: string;
  order_value: number;
}

export interface OrderDTO {
  order_id: string;
  user_id: string;
  restaurant_id: string;
  order_value: number;
  created_at: string;
}

export interface CreateOrderResponse {
  order: OrderDTO;
  updated_user: UserSummaryDTO;
  idempotent_replay: boolean;
}

export interface RankedItemInspectionDTO {
  restaurant: RestaurantDTO;
  stage1_rank: number | null;
  stage2_rank: number;
  rank_delta: number | null;
  stage1_score: number | null;
  stage2_score: number;
  features: Record<string, number>;
}

export interface FunnelInspectResponse {
  user: UserSummaryDTO;
  hour_of_day: number;
  day_of_week: number;
  filtered_out_count: number;
  stage1_candidates: RecommendationItemDTO[];
  stage2_ranked: RankedItemInspectionDTO[];
  timings_ms: StageTimingsDTO;
  user_point_2d: [number, number] | null;
}

export interface CacheEvictResponse {
  user_id: string;
  evicted: boolean;
}

export interface EpochSnapshotDTO {
  epoch: number;
  train_loss: number;
  recall_at_k: number;
  ndcg_at_k: number;
  points: EmbeddingPointDTO[];
}

export interface TrainingEpochsResponse {
  epochs: EpochSnapshotDTO[];
}

export interface TopRecommendedItemDTO {
  restaurant_id: string;
  name: string;
  cuisine: string;
  recommended_pct: number;
}

export interface LogQVariantDTO {
  use_logq: boolean;
  recall_at_k: number;
  ndcg_at_k: number;
  catalog_coverage: number;
  avg_recommended_popularity: number;
  top_items: TopRecommendedItemDTO[];
}

export interface LogQComparisonResponse {
  k: number;
  with_logq: LogQVariantDTO;
  without_logq: LogQVariantDTO;
  delta_recall_at_k: number;
  delta_ndcg_at_k: number;
  delta_coverage: number;
}
