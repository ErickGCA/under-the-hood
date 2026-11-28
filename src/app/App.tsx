import { useQuery } from '@tanstack/react-query';
import {
  Activity,
  BookOpen,
  FlaskConical,
  Globe,
  Layers,
  RefreshCw,
  Scale,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { recsysClient } from '../api/recsysClient';
import type { FunnelInspectResponse } from '../api/types';
import { EmbeddingsView } from '../features/embeddings/components/EmbeddingsView';
import { LogQLabView } from '../features/logq-lab/components/LogQLabView';
import { PlaygroundView } from '../features/playground/components/PlaygroundView';
import { useTranslation, type Locale } from '../i18n/I18nContext';

export type LabTab = 'playground' | 'embeddings' | 'logq' | 'lessons';

const TAB_ITEMS: Array<{ id: LabTab; icon: typeof Layers }> = [
  { id: 'playground', icon: Layers },
  { id: 'embeddings', icon: Sparkles },
  { id: 'logq', icon: Scale },
  { id: 'lessons', icon: BookOpen },
];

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
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-900/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
              <FlaskConical className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight text-white">{t('app.title')}</h1>
              <p className="text-xs text-slate-400">{t('app.subtitle')}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span
              role="status"
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 ${
                isChecking
                  ? 'bg-slate-800 text-slate-300 ring-slate-700'
                  : isOnline
                    ? 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30'
                    : 'bg-rose-500/15 text-rose-300 ring-rose-500/30'
              }`}
            >
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              {isChecking
                ? t('app.backendChecking')
                : isOnline
                  ? t('app.backendOnline')
                  : t('app.backendOffline')}
            </span>

            <div
              className="inline-flex items-center rounded-lg border border-slate-700 bg-slate-950 p-0.5"
              role="group"
              aria-label={t('app.languageLabel')}
            >
              <Globe className="mx-2 h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              {(['en', 'pt-BR'] as Locale[]).map((code) => {
                const active = locale === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLocale(code)}
                    aria-pressed={active}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                      active
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    {code === 'en' ? 'EN' : 'PT-BR'}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <nav className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6" aria-label="Lab">
          {TAB_ITEMS.map(({ id, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition ${
                  active
                    ? 'border-emerald-400 text-emerald-300'
                    : 'border-transparent text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {t(`nav.${id}`)}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        {!isChecking && !isOnline && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200"
          >
            <div>
              <p className="font-semibold text-amber-100">{t('status.offlineTitle')}</p>
              <p className="mt-0.5 text-amber-200/80">{t('status.offlineHint')}</p>
            </div>
            <button
              type="button"
              onClick={() => void healthQuery.refetch()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400/20 px-3 py-1.5 text-xs font-medium text-amber-100 ring-1 ring-amber-400/40 hover:bg-amber-400/30"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              {t('status.retry')}
            </button>
          </div>
        )}

        <div>
          <h2 className="text-xl font-semibold text-white">{currentSection.title}</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-400">{currentSection.desc}</p>
        </div>

        {activeTab === 'playground' && <PlaygroundView onFunnelUpdated={setLiveFunnel} />}
        {activeTab === 'embeddings' && <EmbeddingsView liveFunnel={liveFunnel} />}
        {activeTab === 'logq' && <LogQLabView />}
        {activeTab === 'lessons' && (
          <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-emerald-300 ring-1 ring-slate-700">
              {t('status.comingSoonBadge')}
            </span>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
              {t('sections.lessonsDesc')}
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
