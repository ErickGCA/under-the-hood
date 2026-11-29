import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from '../../../i18n/I18nContext';
import { Button } from '../../../shared/components/Button';
import { GlossaryTerm } from '../../../shared/components/GlossaryTerm';
import { Panel } from '../../../shared/components/Panel';
import { ProgressBar } from '../../../shared/components/ProgressBar';
import { LESSON_TRACKS, type TargetLabTab } from '../data/tracks';
import { useLessonProgress } from '../hooks/useLessonProgress';

export interface LessonsViewProps {
  onNavigateTab: (tab: TargetLabTab) => void;
}

export function LessonsView({ onNavigateTab }: LessonsViewProps) {
  const { locale, t } = useTranslation();
  const tracks = LESSON_TRACKS[locale];
  const [selectedId, setSelectedId] = useState<string>(tracks[0]?.id ?? 'embeddings');

  const { completedSteps, quizAnswers, toggleStep, answerQuiz, resetProgress } =
    useLessonProgress();

  const activeTrack = tracks.find((tr) => tr.id === selectedId) ?? tracks[0];
  if (!activeTrack) {
    return null;
  }

  const totalSteps = tracks.reduce((sum, tr) => sum + tr.steps.length, 0);
  const doneStepsCount = tracks.reduce(
    (sum, tr) => sum + tr.steps.filter((s) => completedSteps.includes(s.id)).length,
    0,
  );
  const overallPct = totalSteps > 0 ? (doneStepsCount / totalSteps) * 100 : 0;

  const selectedAnswer = quizAnswers[activeTrack.id];
  const isQuizAnswered = selectedAnswer !== undefined;
  const isQuizCorrect = selectedAnswer === activeTrack.quiz.correctIndex;

  return (
    <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
      {/* Left Track Index */}
      <div className="space-y-4 lg:col-span-4">
        <Panel
          title={t('lessons.progressTitle')}
          actions={
            doneStepsCount > 0 ? (
              <Button variant="ghost" onClick={resetProgress} className="font-mono text-[11px]">
                {t('lessons.resetProgress')}
              </Button>
            ) : undefined
          }
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between font-mono text-xs text-neutral-600 tabular-nums">
              <span>
                {t('lessons.progressSummary', { done: doneStepsCount, total: totalSteps })}
              </span>
              <span className="font-semibold text-neutral-900">{Math.round(overallPct)}%</span>
            </div>
            <ProgressBar percent={overallPct} />
          </div>
        </Panel>

        <nav
          aria-label={t('sections.lessonsTitle')}
          className="overflow-hidden rounded-md border border-neutral-200 bg-white divide-y divide-neutral-100"
        >
          {tracks.map((track) => {
            const isSelected = track.id === activeTrack.id;
            const trackDone = track.steps.every((s) => completedSteps.includes(s.id));
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => setSelectedId(track.id)}
                aria-current={isSelected ? 'step' : undefined}
                className={`flex w-full items-start justify-between gap-3 px-4 py-3.5 text-left transition-colors ${
                  isSelected ? 'bg-blue-50/70' : 'hover:bg-neutral-50'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-neutral-400">
                      {track.number}
                    </span>
                    <span className="text-sm font-semibold text-neutral-950">{track.title}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-600">{track.objective}</p>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-1">
                  <span className="font-mono text-[11px] text-neutral-500">
                    {t('lessons.minutesLabel', { min: track.durationMin })}
                  </span>
                  {trackDone && (
                    <span className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-emerald-800">
                      <Check className="h-3 w-3" aria-hidden="true" />
                      {t('lessons.completedBadge')}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Right Active Track Detail */}
      <div className="space-y-5 lg:col-span-8">
        <Panel
          title={`${activeTrack.number} · ${t('lessons.conceptTitle')}`}
          actions={
            <Button
              variant="primary"
              size="md"
              onClick={() => onNavigateTab(activeTrack.targetTab)}
            >
              {t('lessons.openInLab', { tab: t(`nav.${activeTrack.targetTab}`) })}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          }
        >
          <h3 className="text-lg font-semibold tracking-tight text-neutral-950">
            {activeTrack.title}
          </h3>
          <p className="mt-1 text-xs text-neutral-500">{activeTrack.objective}</p>

          <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-700">
            {activeTrack.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-5 border-t border-neutral-100 pt-4">
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-500">
              {t('lessons.relatedTerms')}
            </p>
            <div className="mt-2 flex flex-wrap gap-3 text-xs font-medium text-neutral-800">
              {activeTrack.glossaryTerms.map((termKey) => (
                <GlossaryTerm key={termKey} term={termKey} />
              ))}
            </div>
          </div>
        </Panel>

        <Panel title={t('lessons.handsOnTitle')}>
          <ul className="space-y-2.5">
            {activeTrack.steps.map((step) => {
              const checked = completedSteps.includes(step.id);
              return (
                <li key={step.id}>
                  <label className="flex cursor-pointer items-start gap-3 rounded border border-neutral-200 bg-neutral-50/60 px-3.5 py-2.5 transition-colors hover:bg-neutral-50">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleStep(step.id)}
                      className="mt-0.5 h-4 w-4 accent-blue-700"
                    />
                    <span
                      className={`text-sm leading-relaxed ${
                        checked ? 'text-neutral-400 line-through' : 'text-neutral-800'
                      }`}
                    >
                      {step.text}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </Panel>

        <Panel title={t('lessons.quizTitle')}>
          <p className="text-sm font-semibold text-neutral-950">{activeTrack.quiz.question}</p>

          <div className="mt-3 space-y-2">
            {activeTrack.quiz.options.map((option, idx) => {
              const isSelected = selectedAnswer === idx;
              const isCorrectOption = idx === activeTrack.quiz.correctIndex;
              let optionStyle =
                'border-neutral-200 bg-white text-neutral-800 hover:border-blue-700';
              if (isQuizAnswered) {
                if (isSelected && isCorrectOption) {
                  optionStyle = 'border-emerald-300 bg-emerald-50 text-emerald-950';
                } else if (isSelected && !isCorrectOption) {
                  optionStyle = 'border-rose-300 bg-rose-50 text-rose-950';
                } else if (isCorrectOption) {
                  optionStyle = 'border-emerald-200 bg-emerald-50/50 text-emerald-900';
                }
              }

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => answerQuiz(activeTrack.id, idx)}
                  aria-pressed={isSelected}
                  className={`block w-full rounded border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors ${optionStyle}`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {isQuizAnswered && (
            <div
              role="status"
              className={`mt-3 rounded border px-3.5 py-2.5 text-xs leading-relaxed ${
                isQuizCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-amber-200 bg-amber-50 text-amber-900'
              }`}
            >
              <span className="font-semibold">
                {isQuizCorrect ? t('lessons.quizCorrect') : t('lessons.quizIncorrect')}{' '}
              </span>
              {activeTrack.quiz.explanation}
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}
