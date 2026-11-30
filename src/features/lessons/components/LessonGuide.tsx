import { ChevronDown, ChevronUp, X } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from '../../../i18n/I18nContext';
import { Button } from '../../../shared/components/Button';
import { ProgressBar } from '../../../shared/components/ProgressBar';
import { LESSON_TRACKS } from '../data/tracks';
import { useLessonProgress } from '../hooks/useLessonProgress';
import { LessonStepChecklist } from './LessonStepChecklist';

/** On phones the expanded guide would cover half the lab, so it starts collapsed there. */
function isSmallScreen(): boolean {
  try {
    return window.matchMedia('(max-width: 639px)').matches;
  } catch {
    return false;
  }
}

export interface LessonGuideProps {
  lessonId: string;
  onBackToLesson: () => void;
  onClose: () => void;
}

/**
 * Floating checklist that keeps a lesson's hands-on steps on screen while the
 * learner works in a live tab, so they never have to memorize the steps.
 */
export function LessonGuide({ lessonId, onBackToLesson, onClose }: LessonGuideProps) {
  const { locale, t } = useTranslation();
  const { completedSteps, toggleStep } = useLessonProgress();
  const [collapsed, setCollapsed] = useState(isSmallScreen);

  const lesson = LESSON_TRACKS[locale].find((track) => track.id === lessonId);
  if (!lesson) {
    return null;
  }

  const total = lesson.steps.length;
  const done = lesson.steps.filter((step) => completedSteps.includes(step.id)).length;
  const allDone = total > 0 && done === total;

  return (
    <aside
      aria-label={t('lessons.guideAriaLabel')}
      className="fixed bottom-4 right-4 z-30 w-[22rem] max-w-[calc(100vw-32px)] overflow-hidden rounded-md border border-neutral-200 bg-white shadow-lg"
    >
      <div className="flex items-start justify-between gap-3 border-b border-neutral-200 px-4 py-3">
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-neutral-500">
            {t('lessons.guideLabel', { number: lesson.number })}
          </p>
          <p className="mt-0.5 text-sm font-semibold leading-snug text-neutral-950">
            {lesson.title}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => setCollapsed((value) => !value)}
            aria-expanded={!collapsed}
            aria-label={collapsed ? t('lessons.guideExpand') : t('lessons.guideCollapse')}
            className="rounded p-1 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
          >
            {collapsed ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('lessons.guideClose')}
            className="rounded p-1 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="space-y-2 px-4 pt-3">
        <p className="font-mono text-[11px] text-neutral-600 tabular-nums">
          {t('lessons.guideProgress', { done, total })}
        </p>
        <ProgressBar percent={total > 0 ? (done / total) * 100 : 0} size="xs" />
      </div>

      {!collapsed && (
        <div className="max-h-[50vh] overflow-y-auto px-4 pt-3">
          <LessonStepChecklist
            steps={lesson.steps}
            completedSteps={completedSteps}
            onToggleStep={toggleStep}
            compact
          />
          {allDone && (
            <p
              role="status"
              className="mt-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs leading-relaxed text-emerald-900"
            >
              {t('lessons.guideAllDone')}
            </p>
          )}
        </div>
      )}

      <div className="px-4 py-3">
        <Button variant="ghost" onClick={onBackToLesson} className="px-0">
          {t('lessons.guideBack')}
        </Button>
      </div>
    </aside>
  );
}
