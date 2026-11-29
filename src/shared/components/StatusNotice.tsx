import type { ReactNode } from 'react';

export type StatusNoticeVariant = 'loading' | 'empty' | 'error' | 'info' | 'warning';

export interface StatusNoticeProps {
  variant: StatusNoticeVariant;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}

const VARIANT_STYLES: Record<StatusNoticeVariant, string> = {
  loading: 'border-neutral-200 bg-white text-neutral-500 text-center py-8',
  empty: 'border-neutral-200 bg-white text-neutral-500 text-center py-8',
  error: 'border-rose-200 bg-rose-50 text-rose-800 py-4',
  info: 'border-blue-200 bg-blue-50 text-blue-950 font-mono text-xs py-2.5',
  warning: 'border-amber-300 bg-amber-50 text-amber-950 py-3',
};

export function StatusNotice({ variant, children, action, className = '' }: StatusNoticeProps) {
  const role =
    variant === 'error' || variant === 'warning'
      ? 'alert'
      : variant === 'info'
        ? 'status'
        : undefined;

  return (
    <div
      role={role}
      className={`rounded-md border px-4 text-sm ${VARIANT_STYLES[variant]} ${
        action ? 'flex flex-wrap items-center justify-between gap-4 text-left' : ''
      } ${className}`}
    >
      <div>{children}</div>
      {action && <div>{action}</div>}
    </div>
  );
}
