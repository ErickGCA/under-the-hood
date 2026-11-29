import { useQuery } from '@tanstack/react-query';
import { RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { recsysClient } from '../api/recsysClient';
import type { FunnelInspectResponse } from '../api/types';
import { EmbeddingsView } from '../features/embeddings/components/EmbeddingsView';
import { LogQLabView } from '../features/logq-lab/components/LogQLabView';
import { PlaygroundView } from '../features/playground/components/PlaygroundView';
import { useTranslation, type Locale } from '../i18n/I18nContext';

export type LabTab = 'playground' | 'embeddings' | 'logq' | 'lessons';

const TAB_IDS: LabTab[] = ['playground', 'embeddings', 'logq', 'lessons'];

export function App() {
  const { locale, setLocale, t } = useTranslation();
  const [activeTab, setActiveTab] = useState<LabTab>('playground');
  const [liveFunnel, setLiveFunnel] = useState<FunnelInspectResponse | undefined>(undefined);

  const healthQuery = useQuery({
    queryKey: ['health'],
    queryFn: () => recsysClient.getHealth(),
  });

  const isOnline = healthQuery.isSuccess && healthQuery.data.status === 'ok';
  const isChecking = healthQuery.isLoading;

  const sectionHeader: Record<LabTab, { title: string; desc: string }> = {
    playground: {
      title: t('sections.playgroundTitle'),
      desc: t('sections.playgroundDesc'),
    },
    embeddings: {
      title: t('sections.embeddingsTitle'),
      desc: t('sections.embeddingsDesc'),
    },
    logq: {
      title: t('sections.logqTitle'),
      desc: t('sections.logqDesc'),
    },
    lessons: {
      title: t('sections.lessonsTitle'),
      desc: t('sections.lessonsDesc'),
    },
  };

  const currentSection = sectionHeader[activeTab];

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-baseline gap-3">
            <h1 className="text-base font-semibold tracking-tight text-neutral-950">
              {t('app.title')}
            </h1>
            <span className="hidden text-xs text-neutral-500 md:inline">{t('app.subtitle')}</span>
          </div>

          <div className="flex items-center gap-4">
            <span
              role="status"
              className="inline-flex items-center gap-2 font-mono text-xs text-neutral-600"
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isChecking ? 'bg-neutral-400' : isOnline ? 'bg-emerald-600' : 'bg-rose-600'
                }`}
                aria-hidden="true"
              />
              {isChecking
                ? t('app.backendChecking')
                : isOnline
                  ? t('app.backendOnline')
                  : t('app.backendOffline')}
            </span>

            <div
              className="inline-flex items-center rounded border border-neutral-200 bg-neutral-50 p-0.5"
              role="group"
              aria-label={t('app.languageLabel')}
            >
              {(['en', 'pt-BR'] as Locale[]).map((code) => {
                const active = locale === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLocale(code)}
                    aria-pressed={active}
                    className={`rounded-sm px-2 py-0.5 font-mono text-[11px] font-medium transition-colors ${
                      active
                        ? 'bg-white text-neutral-950 shadow-xs ring-1 ring-neutral-200'
                        : 'text-neutral-500 hover:text-neutral-900'
                    }`}
                  >
                    {code === 'en' ? 'EN' : 'PT-BR'}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <nav
          className="mx-auto flex max-w-7xl gap-6 overflow-x-auto border-t border-neutral-100 px-4 sm:px-6"
          aria-label="Lab"
        >
          {TAB_IDS.map((id) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`whitespace-nowrap border-b-2 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? 'border-blue-700 text-neutral-950'
                    : 'border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-900'
                }`}
              >
                {t(`nav.${id}`)}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-7 sm:px-6">
        {!isChecking && !isOnline && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950"
          >
            <div>
              <p className="font-semibold">{t('status.offlineTitle')}</p>
              <p className="mt-0.5 text-xs text-amber-800">{t('status.offlineHint')}</p>
            </div>
            <button
              type="button"
              onClick={() => void healthQuery.refetch()}
              className="inline-flex items-center gap-1.5 rounded border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium text-amber-950 hover:bg-amber-100"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              {t('status.retry')}
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-neutral-200 pb-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-neutral-950">
              {currentSection.title}
            </h2>
            <p className="mt-1 max-w-3xl text-sm text-neutral-600">{currentSection.desc}</p>
          </div>
          <p className="font-mono text-[11px] text-neutral-500">{t('app.glossaryHint')}</p>
        </div>

        {activeTab === 'playground' && <PlaygroundView onFunnelUpdated={setLiveFunnel} />}
        {activeTab === 'embeddings' && <EmbeddingsView liveFunnel={liveFunnel} />}
        {activeTab === 'logq' && <LogQLabView />}
        {activeTab === 'lessons' && (
          <section className="rounded-md border border-neutral-200 bg-white p-6">
            <span className="inline-block rounded border border-neutral-200 bg-neutral-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-neutral-700">
              {t('status.comingSoonBadge')}
            </span>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600">
              {t('sections.lessonsDesc')}
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
