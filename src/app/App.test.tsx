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
    vi.spyOn(recsysClient, 'getEmbeddings').mockResolvedValue([]);
    vi.spyOn(recsysClient, 'getTrainingEpochs').mockRejectedValue(new Error('Not loaded'));
  });

  it('shows API Online status, switches tabs, and toggles language between EN and PT-BR', async () => {
    vi.spyOn(recsysClient, 'getHealth').mockResolvedValue({ status: 'ok' });
    const user = userEvent.setup();

    renderWithProviders(<App />);

    expect(await screen.findByText('API Online')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'How Does an App Decide What to Show You?' }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Funnel X-Ray' }));
    expect(screen.getByRole('heading', { name: 'Serving Funnel X-Ray' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'LogQ A/B' }));
    expect(screen.getByRole('heading', { name: 'LogQ Popularity Bias A/B' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'PT-BR' }));
    expect(
      screen.getByRole('heading', { name: 'Comparativo A/B de Viés de Popularidade (LogQ)' }),
    ).toBeInTheDocument();
  });

  it('keeps the Start Here page free of the offline alert but shows it on live tabs', async () => {
    vi.spyOn(recsysClient, 'getHealth').mockRejectedValue(new Error('Network error'));
    const user = userEvent.setup();

    renderWithProviders(<App />);

    expect(await screen.findByText('API Offline')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Funnel X-Ray' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('FastAPI backend is unreachable');
  });

  it('keeps the lesson steps on screen in the live tab and returns to the same lesson', async () => {
    vi.spyOn(recsysClient, 'getHealth').mockResolvedValue({ status: 'ok' });
    const user = userEvent.setup();

    renderWithProviders(<App />);

    await user.click(screen.getByRole('button', { name: 'Learning Tracks' }));
    await user.click(screen.getByRole('button', { name: /Popularity Bias & LogQ Correction/i }));
    await user.click(screen.getByRole('button', { name: /Open in LogQ A\/B/i }));

    expect(screen.getByRole('heading', { name: 'LogQ Popularity Bias A/B' })).toBeInTheDocument();
    const guide = screen.getByRole('complementary', { name: 'Guided lesson steps' });
    expect(guide).toHaveTextContent('Guided lesson 03');

    await user.click(screen.getByRole('button', { name: 'Back to the lesson' }));

    expect(
      screen.getByRole('heading', { name: 'Popularity Bias & LogQ Correction' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('complementary', { name: 'Guided lesson steps' }),
    ).not.toBeInTheDocument();
  });

  it('hides the guided panel for good once it is closed', async () => {
    vi.spyOn(recsysClient, 'getHealth').mockResolvedValue({ status: 'ok' });
    const user = userEvent.setup();

    renderWithProviders(<App />);

    await user.click(screen.getByRole('button', { name: 'Learning Tracks' }));
    await user.click(screen.getByRole('button', { name: /Open in Funnel X-Ray/i }));
    await user.click(screen.getByRole('button', { name: 'Close guide' }));

    expect(
      screen.queryByRole('complementary', { name: 'Guided lesson steps' }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Embedding Space' }));
    expect(
      screen.queryByRole('complementary', { name: 'Guided lesson steps' }),
    ).not.toBeInTheDocument();
  });

  it('opens Lesson 00 from the Start Here page', async () => {
    vi.spyOn(recsysClient, 'getHealth').mockResolvedValue({ status: 'ok' });
    const user = userEvent.setup();

    renderWithProviders(<App />);

    await user.click(screen.getByRole('button', { name: 'Start Lesson 00' }));

    expect(
      screen.getByRole('heading', { name: 'What Is a Recommender System?' }),
    ).toBeInTheDocument();
  });
});
