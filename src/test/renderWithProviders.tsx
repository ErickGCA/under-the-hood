import { render, type RenderOptions } from '@testing-library/react';
import type { ReactElement } from 'react';
import { AppProviders } from '../app/AppProviders';
import { createAppQueryClient } from '../app/queryClient';
import type { Locale } from '../i18n/I18nContext';

export interface ProviderRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  locale?: Locale;
}

export function renderWithProviders(
  ui: ReactElement,
  { locale = 'en', ...options }: ProviderRenderOptions = {},
) {
  const queryClient = createAppQueryClient();
  return render(ui, {
    wrapper: ({ children }) => (
      <AppProviders initialLocale={locale} queryClient={queryClient}>
        {children}
      </AppProviders>
    ),
    ...options,
  });
}
