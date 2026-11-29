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

    // Default track 01
    expect(screen.getByRole('heading', { name: 'What is an Embedding?' })).toBeInTheDocument();
    expect(screen.getByText('0 of 12 steps completed')).toBeInTheDocument();

    // Check first hands-on step
    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[0]!);
    expect(screen.getByText('1 of 12 steps completed')).toBeInTheDocument();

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
    expect(onNavigateTab).toHaveBeenCalledWith('logq');
  });
});
