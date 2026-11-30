import { useQuery } from '@tanstack/react-query';
import { RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { recsysClient } from '../api/recsysClient';
import type { FunnelInspectResponse } from '../api/types';
import { EmbeddingsView } from '../features/embeddings/components/EmbeddingsView';
import { IntroView } from '../features/intro/components/IntroView';
import { LessonGuide } from '../features/lessons/components/LessonGuide';
import { LessonsView } from '../features/lessons/components/LessonsView';
import { LogQLabView } from '../features/logq-lab/components/LogQLabView';
import { PlaygroundView } from '../features/playground/components/PlaygroundView';
import { useTranslation, type Locale } from '../i18n/I18nContext';
import { Button } from '../shared/components/Button';
import { SegmentedControl } from '../shared/components/SegmentedControl';
import { StatusNotice } from '../shared/components/StatusNotice';

export type LabTab = 'intro' | 'playground' | 'embeddings' | 'logq' | 'lessons';

const TAB_IDS: LabTab[] = ['intro', 'playground', 'embeddings', 'logq', 'lessons'];

/** Tabs that only work with the food-recsys backend running. */
const LIVE_TABS: ReadonlySet<LabTab> = new Set(['playground', 'embeddings', 'logq']);

const LOCALE_OPTIONS: Array<{ value: Locale; label: string }> = [
  { value: 'en', label: 'EN' },
  { value: 'pt-BR', label: 'PT-BR' },
];

export function App() {
  const { locale, setLocale, t } = useTranslation();
  const [activeTab, setActiveTab] = useState<LabTab>('intro');
  const [liveFunnel, setLiveFunnel] = useState<FunnelInspectResponse | undefined>(undefined);
  /** Lesson whose steps float over the live tabs after "Open in ..." is clicked. */
  const [guidedLessonId, setGuidedLessonId] = useState<string | null>(null);

  const openLessonInLab = (tab: LabTab, lessonId: string) => {
    setGuidedLessonId(lessonId);
    setActiveTab(tab);
  };

  const showGuide = guidedLessonId !== null && LIVE_TABS.has(activeTab);

  const healthQuery = useQuery({
    queryKey: ['health'],
    queryFn: () => recsysClient.getHealth(),
  });

  const isOnline = healthQuery.isSuccess && healthQuery.data.status === 'ok';
  const isChecking = healthQuery.isLoading;

  const sectionHeader: Record<LabTab, { title: string; desc: string }> = {
    intro: {
      title: t('sections.introTitle'),
      desc: t('sections.introDesc'),
    },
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

            <SegmentedControl
              options={LOCALE_OPTIONS}
              value={locale}
              onChange={setLocale}
              ariaLabel={t('app.languageLabel')}
              mono
            />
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

      <main className={`mx-auto max-w-7xl space-y-6 px-4 py-7 sm:px-6 ${showGuide ? 'pb-96' : ''}`}>
        {!isChecking && !isOnline && LIVE_TABS.has(activeTab) && (
          <StatusNotice
            variant="warning"
            action={
              <Button variant="secondary" size="md" onClick={() => void healthQuery.refetch()}>
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                {t('status.retry')}
              </Button>
            }
          >
            <p className="font-semibold">{t('status.offlineTitle')}</p>
            <p className="mt-0.5 text-xs text-amber-800">{t('status.offlineHint')}</p>
          </StatusNotice>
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

        {activeTab === 'intro' && <IntroView onNavigateTab={setActiveTab} />}
        {activeTab === 'playground' && <PlaygroundView onFunnelUpdated={setLiveFunnel} />}
        {activeTab === 'embeddings' && <EmbeddingsView liveFunnel={liveFunnel} />}
        {activeTab === 'logq' && <LogQLabView />}
        {activeTab === 'lessons' && (
          <LessonsView
            onNavigateTab={openLessonInLab}
            initialLessonId={guidedLessonId ?? undefined}
          />
        )}
      </main>

      {showGuide && guidedLessonId !== null && (
        <LessonGuide
          key={guidedLessonId}
          lessonId={guidedLessonId}
          onBackToLesson={() => setActiveTab('lessons')}
          onClose={() => setGuidedLessonId(null)}
        />
      )}
    </div>
  );
}
