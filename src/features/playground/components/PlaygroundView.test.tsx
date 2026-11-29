import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { recsysClient } from '../../../api/recsysClient';
import type { FunnelInspectResponse } from '../../../api/types';
import { renderWithProviders } from '../../../test/renderWithProviders';
import { PlaygroundView } from './PlaygroundView';

const MOCK_FUNNEL: FunnelInspectResponse = {
  user: { user_id: 'u_001', avg_ticket: 50, preferred_cuisine: 'produce' },
  hour_of_day: 20,
  day_of_week: 4,
  filtered_out_count: 3,
  stage1_candidates: [
    {
      restaurant: {
        restaurant_id: 'r_1',
        name: 'Organic Bananas',
        cuisine: 'produce',
        price_tier: 2,
        rating: 4.8,
        avg_delivery_min: 25,
        open_hour: 0,
        close_hour: 23,
      },
      score: 0.812,
    },
  ],
  stage2_ranked: [
    {
      restaurant: {
        restaurant_id: 'r_1',
        name: 'Organic Bananas',
        cuisine: 'produce',
        price_tier: 2,
        rating: 4.8,
        avg_delivery_min: 25,
        open_hour: 0,
        close_hour: 23,
      },
      stage1_rank: 4,
      stage2_rank: 1,
      rank_delta: 3,
      stage1_score: 0.812,
      stage2_score: 0.945,
      features: {
        retrieval_score: 0.812,
        cuisine_match: 1.0,
        ticket_price_diff: 0.1,
        rating_norm: 0.96,
        delivery_speed_norm: 0.72,
        is_weekend: 0.0,
      },
    },
  ],
  timings_ms: {
    user_lookup_ms: 0.4,
    user_tower_ms: 1.2,
    faiss_search_ms: 0.6,
    enrichment_ms: 0.3,
    ranking_ms: 0.9,
    total_ms: 3.4,
    cache_hit: true,
  },
  user_point_2d: [0.25, -0.4],
};

describe('PlaygroundView', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders funnel table, shows attribution inspector, simulates an order, and evicts cache', async () => {
    vi.spyOn(recsysClient, 'getUsers').mockResolvedValue([
      { user_id: 'u_001', avg_ticket: 50, preferred_cuisine: 'produce' },
    ]);
    vi.spyOn(recsysClient, 'inspectFunnel').mockResolvedValue(MOCK_FUNNEL);
    const createOrderSpy = vi.spyOn(recsysClient, 'createOrder').mockResolvedValue({
      order: {
        order_id: 'ord_1',
        user_id: 'u_001',
        restaurant_id: 'r_1',
        order_value: 50,
        created_at: '2026-01-01T12:00:00Z',
      },
      updated_user: { user_id: 'u_001', avg_ticket: 52.5, preferred_cuisine: 'produce' },
      idempotent_replay: false,
    });
    const evictSpy = vi
      .spyOn(recsysClient, 'evictUserCache')
      .mockResolvedValue({ user_id: 'u_001', evicted: true });

    const user = userEvent.setup();
    renderWithProviders(<PlaygroundView />);

    expect((await screen.findAllByText('Organic Bananas')).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Redis HIT').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('+3')).toBeInTheDocument();

    // First item is auto-selected in the Item Attribution Inspector
    expect(screen.getByText('Cuisine Match')).toBeInTheDocument();
    expect(screen.getByText(/Climbed 3 spots from Stage-1 #4 to #1/i)).toBeInTheDocument();

    // Simulate + Order
    await user.click(screen.getByRole('button', { name: /\+ Order/i }));
    expect(createOrderSpy).toHaveBeenCalledWith({
      user_id: 'u_001',
      restaurant_id: 'r_1',
      order_value: 50,
    });
    expect(await screen.findByRole('status')).toHaveTextContent(
      'Order recorded for Organic Bananas',
    );

    // Evict Redis Cache via Quick Experiment or button
    await user.click(screen.getByRole('button', { name: /Evict Redis Cache/i }));
    expect(evictSpy).toHaveBeenCalledWith('u_001');
    expect(await screen.findByRole('status')).toHaveTextContent('Redis cache evicted for u_001');
  });
});
