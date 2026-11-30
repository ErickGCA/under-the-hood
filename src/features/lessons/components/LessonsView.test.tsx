import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../test/renderWithProviders';
import { LessonsView } from './LessonsView';

describe('LessonsView', () => {
  it('switches tracks, persists checklist progress, answers quiz, and navigates to target tab', async () => {
    const onNavigateTab = vi.fn();
    const user = userEvent.setup();

    renderWithProviders(<LessonsView onNavigateTab={onNavigateTab} />);

    // Default track 00 (big picture for newcomers)
    expect(
      screen.getByRole('heading', { name: 'What Is a Recommender System?' }),
    ).toBeInTheDocument();
    expect(screen.getByText('0 of 15 steps completed')).toBeInTheDocument();

    // Check first hands-on step
    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[0]!);
    expect(screen.getByText('1 of 15 steps completed')).toBeInTheDocument();

    // Switch to Track 03 (LogQ)
    await user.click(screen.getByRole('button', { name: /Popularity Bias & LogQ Correction/i }));
    expect(
      screen.getByRole('heading', { name: 'Popularity Bias & LogQ Correction' }),
    ).toBeInTheDocument();

    // Answer quiz correctly
    await user.click(
      screen.getByRole('button', {
        name: /It corrects sampling bias caused by frequent items/i,
      }),
    );
    expect(screen.getByRole('status')).toHaveTextContent('Correct.');

    // Click "Open in LogQ A/B"
    await user.click(screen.getByRole('button', { name: /Open in LogQ A\/B/i }));
    expect(onNavigateTab).toHaveBeenCalledWith('logq', 'popularity-logq');
  });

  it('opens on the requested lesson when coming back from the guided panel', () => {
    renderWithProviders(
      <LessonsView onNavigateTab={vi.fn()} initialLessonId="ranking-diversity" />,
    );

    expect(
      screen.getByRole('heading', { name: 'Retrieval vs. Ranking, Multi-Source & MMR' }),
    ).toBeInTheDocument();
  });
});
