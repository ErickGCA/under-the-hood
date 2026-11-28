import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { recsysClient } from '../api/recsysClient';
import { renderWithProviders } from '../test/renderWithProviders';
import { App } from './App';

describe('App shell', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.spyOn(recsysClient, 'getUsers').mockResolvedValue([]);
    vi.spyOn(recsysClient, 'getLogQComparison').mockRejectedValue(new Error('Not loaded'));
  });

  it('shows API Online status, switches tabs, and toggles language between EN and PT-BR', async () => {
    vi.spyOn(recsysClient, 'getHealth').mockResolvedValue({ status: 'ok' });
    const user = userEvent.setup();

    renderWithProviders(<App />);

    expect(await screen.findByText('API Online')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Interactive Funnel X-Ray & Playground' }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'LogQ A/B Lab' }));
    expect(
      screen.getByRole('heading', { name: 'LogQ Popularity Bias A/B Lab' }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'PT-BR' }));
    expect(
      screen.getByRole('heading', { name: 'Lab A/B de Viés de Popularidade (LogQ)' }),
    ).toBeInTheDocument();
  });

  it('renders an offline alert when the backend health check fails', async () => {
    vi.spyOn(recsysClient, 'getHealth').mockRejectedValue(new Error('Network error'));

    renderWithProviders(<App />);

    expect(await screen.findByRole('alert')).toHaveTextContent('FastAPI backend is unreachable');
  });
});
