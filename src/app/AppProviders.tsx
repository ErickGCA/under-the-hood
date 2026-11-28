import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';
import { I18nProvider, type Locale } from '../i18n/I18nContext';
import { createAppQueryClient } from './queryClient';

export interface AppProvidersProps {
  children: ReactNode;
  initialLocale?: Locale;
  queryClient?: QueryClient;
}

export function AppProviders({ children, initialLocale, queryClient }: AppProvidersProps) {
  const [client] = useState(() => queryClient ?? createAppQueryClient());

  return (
    <QueryClientProvider client={client}>
      <I18nProvider initialLocale={initialLocale}>{children}</I18nProvider>
    </QueryClientProvider>
  );
}
