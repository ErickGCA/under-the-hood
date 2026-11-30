import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../test/renderWithProviders';
import { IntroView } from './IntroView';

describe('IntroView', () => {
  it('explains the five serving steps in plain words, each paired with its technical name', () => {
    renderWithProviders(<IntroView onNavigateTab={vi.fn()} />);

    const path = screen.getByRole('list', { name: 'The path of one recommendation' });
    const steps = within(path).getAllByRole('listitem');

    expect(steps).toHaveLength(5);
    expect(steps[0]).toHaveTextContent('Remember who you are');
    expect(steps[0]).toHaveTextContent('Technical name: Feature Lookup (Redis)');
    expect(steps[4]).toHaveTextContent('Technical name: Stage-2 MLP + MMR');
  });

  it('sends the visitor to the lessons or straight to the live funnel', async () => {
    const onNavigateTab = vi.fn();
    const user = userEvent.setup();
    renderWithProviders(<IntroView onNavigateTab={onNavigateTab} />);

    await user.click(screen.getByRole('button', { name: 'Start Lesson 00' }));
    expect(onNavigateTab).toHaveBeenLastCalledWith('lessons');

    await user.click(screen.getByRole('button', { name: 'Open the Funnel X-Ray' }));
    expect(onNavigateTab).toHaveBeenLastCalledWith('playground');
  });

  it('renders in Brazilian Portuguese', () => {
    renderWithProviders(<IntroView onNavigateTab={vi.fn()} />, { locale: 'pt-BR' });

    expect(screen.getByRole('list', { name: 'O caminho de uma recomendação' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Começar a Trilha 00' })).toBeInTheDocument();
  });
});
