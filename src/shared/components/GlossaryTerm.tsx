import * as HoverCard from '@radix-ui/react-hover-card';
import { useState, type ReactNode } from 'react';
import { GLOSSARY, type GlossaryKey } from '../../i18n/glossary';
import { useTranslation } from '../../i18n/I18nContext';

export interface GlossaryTermProps {
  term: GlossaryKey;
  children?: ReactNode;
  className?: string;
}

export function GlossaryTerm({ term, children, className = '' }: GlossaryTermProps) {
  const { locale, t } = useTranslation();
  const entry = GLOSSARY[locale][term];
  const [open, setOpen] = useState(false);

  return (
    <HoverCard.Root open={open} onOpenChange={setOpen} openDelay={150} closeDelay={120}>
      <HoverCard.Trigger asChild>
        <button
          type="button"
          aria-expanded={open}
          // Radix HoverCard ignores touch pointers, so a click or tap opens it explicitly.
          // Tapping outside or pressing Escape closes it through the card's dismiss layer.
          onClick={() => setOpen(true)}
          className={`inline cursor-help border-b border-dotted border-neutral-400 text-inherit transition-colors hover:border-blue-700 hover:text-neutral-950 focus:outline-none focus-visible:ring-1 focus-visible:ring-blue-700 ${className}`}
        >
          {children ?? entry.title}
        </button>
      </HoverCard.Trigger>

      <HoverCard.Portal>
        <HoverCard.Content
          sideOffset={6}
          align="start"
          collisionPadding={16}
          className="z-50 w-80 max-w-[calc(100vw-32px)] rounded-md border border-neutral-200 bg-white p-4 text-left text-neutral-900 shadow-lg"
        >
          <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-neutral-500">
            {entry.category}
          </p>
          <p className="mt-1 text-sm font-semibold tracking-tight text-neutral-950">
            {entry.title}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-neutral-800">{entry.plain}</p>

          <div className="mt-3 border-t border-neutral-100 pt-2.5">
            <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-neutral-400">
              {t('glossary.technical')}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-neutral-600">{entry.summary}</p>
          </div>

          <div className="mt-2.5">
            <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-neutral-400">
              {t('glossary.inPipeline')}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-neutral-600">{entry.inPipeline}</p>
          </div>

          <div className="mt-2.5 rounded border border-blue-100 bg-blue-50/70 px-2.5 py-2">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-800">
              {t('glossary.tryIt')}
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-blue-950">{entry.tryIt}</p>
          </div>

          <HoverCard.Arrow className="fill-white" />
        </HoverCard.Content>
      </HoverCard.Portal>
    </HoverCard.Root>
  );
}
