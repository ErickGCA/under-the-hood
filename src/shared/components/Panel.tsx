import type { ReactNode } from 'react';

export interface PanelProps {
  children: ReactNode;
  title?: ReactNode;
  actions?: ReactNode;
  padded?: boolean;
  className?: string;
}

export function Panel({ children, title, actions, padded = true, className = '' }: PanelProps) {
  const hasHeader = title !== undefined || actions !== undefined;

  return (
    <section
      className={`overflow-hidden rounded-md border border-neutral-200 bg-white ${className}`}
    >
      {hasHeader && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-5 py-3">
          {title && (
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-600">
              {title}
            </h3>
          )}
          {actions && <div className="flex items-center gap-3">{actions}</div>}
        </div>
      )}
      <div className={padded ? 'p-5' : ''}>{children}</div>
    </section>
  );
}
