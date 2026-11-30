import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { recsysClient } from '../../../api/recsysClient';
import type { LogQComparisonResponse } from '../../../api/types';
import { renderWithProviders } from '../../../test/renderWithProviders';
import { LogQLabView } from './LogQLabView';

function buildComparison(popularityOn: number, popularityOff: number): LogQComparisonResponse {
  return {
    k: 10,
    with_logq: {
      use_logq: true,
      recall_at_k: 0.445,
      ndcg_at_k: 0.2514,
      catalog_coverage: 0.9097,
      avg_recommended_popularity: popularityOn,
      top_items: [
        {
          restaurant_id: 'r_1',
          name: 'Bag of Organic Bananas',
          cuisine: 'produce',
          recommended_pct: 58.6,
        },
      ],
    },
    without_logq: {
      use_logq: false,
      recall_at_k: 0.3157,
      ndcg_at_k: 0.1825,
      catalog_coverage: 1.0,
      avg_recommended_popularity: popularityOff,
      top_items: [
        {
          restaurant_id: 'r_2',
          name: 'Grated Parmesan',
          cuisine: 'dairy eggs',
          recommended_pct: 8.8,
        },
      ],
    },
    delta_recall_at_k: 0.1293,
    delta_ndcg_at_k: 0.0689,
    delta_coverage: -0.0903,
  };
}

describe('LogQLabView', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('displays LogQ ON vs OFF metrics, percentage-point deltas, and top items', async () => {
    vi.spyOn(recsysClient, 'getLogQComparison').mockResolvedValue(buildComparison(0.2122, 0.0611));

    renderWithProviders(<LogQLabView />);

    expect(await screen.findByText('LogQ Correction ON')).toBeInTheDocument();
    expect(screen.getByText('LogQ Correction OFF (Naive In-Batch)')).toBeInTheDocument();
    expect(screen.getByText('+12.93 pp')).toBeInTheDocument();
    expect(screen.getByText('Bag of Organic Bananas')).toBeInTheDocument();
    expect(screen.getByText('58.6%')).toBeInTheDocument();
  });

  it('explains why the corrected model leans on popular items when the data shows it', async () => {
    vi.spyOn(recsysClient, 'getLogQComparison').mockResolvedValue(buildComparison(0.2122, 0.0611));

    renderWithProviders(<LogQLabView />);

    expect(
      await screen.findByText('Wait, the correction recommends more popular items?'),
    ).toBeInTheDocument();
    expect(screen.getByText(/Recall@10 rises, and coverage drops a little/)).toBeInTheDocument();
  });

  it('omits that explanation when the corrected model is not more popular', async () => {
    vi.spyOn(recsysClient, 'getLogQComparison').mockResolvedValue(buildComparison(0.05, 0.0611));

    renderWithProviders(<LogQLabView />);

    expect(await screen.findByText('LogQ Correction ON')).toBeInTheDocument();
    expect(
      screen.queryByText('Wait, the correction recommends more popular items?'),
    ).not.toBeInTheDocument();
  });
});
