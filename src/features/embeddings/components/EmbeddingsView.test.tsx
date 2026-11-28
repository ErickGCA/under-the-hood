import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { recsysClient } from '../../../api/recsysClient';
import { renderWithProviders } from '../../../test/renderWithProviders';
import { EmbeddingsView } from './EmbeddingsView';

describe('EmbeddingsView', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('scrubs training epochs in Time Machine mode and switches to Live mode', async () => {
    vi.spyOn(recsysClient, 'getTrainingEpochs').mockResolvedValue({
      epochs: [
        {
          epoch: 0,
          train_loss: 5.1234,
          recall_at_k: 0.04,
          ndcg_at_k: 0.02,
          points: [{ restaurant_id: 'r1', name: 'Banana', cuisine: 'produce', x: -0.5, y: 0.5 }],
        },
        {
          epoch: 12,
          train_loss: 2.3456,
          recall_at_k: 0.445,
          ndcg_at_k: 0.251,
          points: [{ restaurant_id: 'r1', name: 'Banana', cuisine: 'produce', x: 0.8, y: -0.2 }],
        },
      ],
    });
    vi.spyOn(recsysClient, 'getEmbeddings').mockResolvedValue([
      { restaurant_id: 'r1', name: 'Banana', cuisine: 'produce', x: 0.8, y: -0.2 },
    ]);

    const user = userEvent.setup();
    renderWithProviders(<EmbeddingsView />);

    expect(await screen.findByText('Epoch 0')).toBeInTheDocument();
    expect(screen.getByText('5.1234')).toBeInTheDocument();

    // Scrub slider to index 1 (Epoch 12)
    const slider = screen.getByLabelText('Training Epoch');
    fireEvent.change(slider, { target: { value: '1' } });

    expect(screen.getByText('Epoch 12')).toBeInTheDocument();
    expect(screen.getByText('2.3456')).toBeInTheDocument();

    // Switch to Live mode
    await user.click(screen.getByRole('button', { name: 'Live Catalog + User Vector' }));
    expect(screen.queryByText('Epoch 12')).not.toBeInTheDocument();
  });
});
