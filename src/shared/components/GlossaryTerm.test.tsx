import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../test/renderWithProviders';
import { GlossaryTerm } from './GlossaryTerm';

describe('GlossaryTerm', () => {
  it('reveals the plain-language sentence before the technical detail on hover', async () => {
    const user = userEvent.setup();
    renderWithProviders(<GlossaryTerm term="faiss">FAISS</GlossaryTerm>, { locale: 'pt-BR' });

    await user.hover(screen.getByRole('button', { name: 'FAISS' }));

    expect(await screen.findByText('Busca Vetorial FAISS')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Uma biblioteca feita para achar, muito rápido, os produtos cujos números estão mais perto dos seus.',
      ),
    ).toBeInTheDocument();
    expect(screen.getByText('Detalhe técnico')).toBeInTheDocument();
    expect(screen.getByText('Neste pipeline')).toBeInTheDocument();
    expect(screen.getByText('Experimente')).toBeInTheDocument();
  });

  it('opens on click without any hover, so touch screens can read it', async () => {
    renderWithProviders(<GlossaryTerm term="mmr" />);

    const trigger = screen.getByRole('button', { name: 'Maximal Marginal Relevance (MMR)' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger);

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(
      await screen.findByText(
        'A last pass that trades a bit of relevance for variety, so the list is not ten products from the same aisle.',
      ),
    ).toBeInTheDocument();
  });

  it('closes on Escape after being opened by a click', async () => {
    const user = userEvent.setup();
    renderWithProviders(<GlossaryTerm term="logq" />);

    const trigger = screen.getByRole('button', { name: 'LogQ Popularity Correction' });
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    await user.keyboard('{Escape}');

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});
