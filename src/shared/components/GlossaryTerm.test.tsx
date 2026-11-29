import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../test/renderWithProviders';
import { GlossaryTerm } from './GlossaryTerm';

describe('GlossaryTerm', () => {
  it('reveals localized glossary explanation and experiment cue on hover', async () => {
    const user = userEvent.setup();
    renderWithProviders(<GlossaryTerm term="faiss">FAISS</GlossaryTerm>, { locale: 'pt-BR' });

    const trigger = screen.getByRole('button', { name: 'FAISS' });
    await user.hover(trigger);

    expect(await screen.findByText('Busca Vetorial FAISS')).toBeInTheDocument();
    expect(screen.getByText('Neste pipeline')).toBeInTheDocument();
    expect(screen.getByText('Experimente')).toBeInTheDocument();
  });
});
