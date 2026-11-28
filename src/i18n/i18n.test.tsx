import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { I18nProvider, useTranslation } from './I18nContext';

function TranslationProbe() {
  const { locale, setLocale, t } = useTranslation();
  return (
    <div>
      <span data-testid="locale">{locale}</span>
      <span data-testid="title">{t('nav.playground')}</span>
      <button type="button" onClick={() => setLocale('pt-BR')}>
        Switch PT
      </button>
    </div>
  );
}

describe('I18nProvider & useTranslation', () => {
  it('defaults to English and switches to pt-BR while persisting to localStorage', async () => {
    const user = userEvent.setup();
    render(
      <I18nProvider>
        <TranslationProbe />
      </I18nProvider>,
    );

    expect(screen.getByTestId('locale')).toHaveTextContent('en');
    expect(screen.getByTestId('title')).toHaveTextContent('Funnel Playground');

    await user.click(screen.getByRole('button', { name: 'Switch PT' }));

    expect(screen.getByTestId('locale')).toHaveTextContent('pt-BR');
    expect(screen.getByTestId('title')).toHaveTextContent('Funil Interativo');
    expect(window.localStorage.getItem('food-recsys-lab.locale')).toBe('pt-BR');
  });
});
