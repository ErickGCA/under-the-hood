import type { LessonTrack } from '../data/tracks';

export interface LessonStepChecklistProps {
  steps: LessonTrack['steps'];
  completedSteps: string[];
  onToggleStep: (stepId: string) => void;
  /** Tighter spacing for the floating guide panel. */
  compact?: boolean;
}

export function LessonStepChecklist({
  steps,
  completedSteps,
  onToggleStep,
  compact = false,
}: LessonStepChecklistProps) {
  return (
    <ul className={compact ? 'space-y-1.5' : 'space-y-2.5'}>
      {steps.map((step) => {
        const checked = completedSteps.includes(step.id);
        return (
          <li key={step.id}>
            <label
              className={`flex cursor-pointer items-start gap-3 rounded border border-neutral-200 bg-neutral-50/60 transition-colors hover:bg-neutral-50 ${
                compact ? 'px-3 py-2' : 'px-3.5 py-2.5'
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggleStep(step.id)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-blue-700"
              />
              <span
                className={`leading-relaxed ${compact ? 'text-xs' : 'text-sm'} ${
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
  );
}
