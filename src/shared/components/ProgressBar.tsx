export type ProgressBarTone = 'accent' | 'neutral' | 'danger';

export interface ProgressBarProps {
  percent: number;
  tone?: ProgressBarTone;
  size?: 'xs' | 'sm';
}

const TONE_CLASSES: Record<ProgressBarTone, string> = {
  accent: 'bg-blue-700',
  neutral: 'bg-neutral-400',
  danger: 'bg-rose-600',
};

export function ProgressBar({ percent, tone = 'accent', size = 'sm' }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, percent));
  return (
    <div
      className={`w-full overflow-hidden rounded-full bg-neutral-100 ${
        size === 'xs' ? 'h-1' : 'h-1.5'
      }`}
    >
      <div className={`h-full ${TONE_CLASSES[tone]}`} style={{ width: `${clamped}%` }} />
    </div>
  );
}
