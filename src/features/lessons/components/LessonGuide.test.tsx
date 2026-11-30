import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../test/renderWithProviders';
import { LessonGuide } from './LessonGuide';

const PROGRESS_KEY = 'food-recsys-lab.lessons.progress.v1';

describe('LessonGuide', () => {
  it('lists the lesson steps and persists checked steps to shared lesson progress', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <LessonGuide lessonId="two-tower-faiss" onBackToLesson={vi.fn()} onClose={vi.fn()} />,
    );

    const guide = screen.getByRole('complementary', { name: 'Guided lesson steps' });
    expect(within(guide).getByText('Guided lesson 02')).toBeInTheDocument();
    expect(within(guide).getByText('Why Two-Tower + FAISS Scales')).toBeInTheDocument();
    expect(within(guide).getByText('0 of 3 steps')).toBeInTheDocument();

    await user.click(within(guide).getAllByRole('checkbox')[0]!);

    expect(within(guide).getByText('1 of 3 steps')).toBeInTheDocument();
    expect(window.localStorage.getItem(PROGRESS_KEY)).toContain('tt-1');
  });

  it('tells the learner to go back for the quick check once every step is done', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <LessonGuide lessonId="what-is-recsys" onBackToLesson={vi.fn()} onClose={vi.fn()} />,
    );

    for (const checkbox of screen.getAllByRole('checkbox')) {
      await user.click(checkbox);
    }

    expect(screen.getByRole('status')).toHaveTextContent(
      'All steps done. Go back to the lesson to answer the quick check.',
    );
  });

  it('collapses the steps, goes back to the lesson, and closes', async () => {
    const onBackToLesson = vi.fn();
    const onClose = vi.fn();
    const user = userEvent.setup();
    renderWithProviders(
      <LessonGuide lessonId="what-is-recsys" onBackToLesson={onBackToLesson} onClose={onClose} />,
    );

    await user.click(screen.getByRole('button', { name: 'Hide steps' }));
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Show steps' }));
    expect(screen.getAllByRole('checkbox')).toHaveLength(3);

    await user.click(screen.getByRole('button', { name: 'Back to the lesson' }));
    expect(onBackToLesson).toHaveBeenCalledOnce();

    await user.click(screen.getByRole('button', { name: 'Close guide' }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('starts collapsed on small screens so it does not cover the lab', () => {
    const matchMedia = vi.fn().mockReturnValue({ matches: true });
    vi.stubGlobal('matchMedia', matchMedia);
    try {
      renderWithProviders(
        <LessonGuide lessonId="what-is-recsys" onBackToLesson={vi.fn()} onClose={vi.fn()} />,
      );

      expect(matchMedia).toHaveBeenCalledWith('(max-width: 639px)');
      expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Show steps' })).toBeInTheDocument();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('renders nothing for an unknown lesson id', () => {
    const { container } = renderWithProviders(
      <LessonGuide lessonId="does-not-exist" onBackToLesson={vi.fn()} onClose={vi.fn()} />,
    );

    expect(container).toBeEmptyDOMElement();
  });
});
