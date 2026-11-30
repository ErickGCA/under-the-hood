import type { TranslationKey } from '../../../i18n/en';
import { useTranslation } from '../../../i18n/I18nContext';
import { Panel } from '../../../shared/components/Panel';

interface PathStep {
  title: TranslationKey;
  body: TranslationKey;
  tech: TranslationKey;
}

/** Mirrors the five stages of the Funnel X-Ray latency bar, in the same order. */
const PATH_STEPS: PathStep[] = [
  { title: 'intro.step1Title', body: 'intro.step1Body', tech: 'intro.step1Tech' },
  { title: 'intro.step2Title', body: 'intro.step2Body', tech: 'intro.step2Tech' },
  { title: 'intro.step3Title', body: 'intro.step3Body', tech: 'intro.step3Tech' },
  { title: 'intro.step4Title', body: 'intro.step4Body', tech: 'intro.step4Tech' },
  { title: 'intro.step5Title', body: 'intro.step5Body', tech: 'intro.step5Tech' },
];

export function ServingPathPanel() {
  const { t } = useTranslation();

  return (
    <Panel title={t('intro.pathTitle')} padded={false}>
      <p className="px-5 pt-4 text-sm leading-relaxed text-neutral-600">{t('intro.pathIntro')}</p>
      <ol aria-label={t('intro.pathTitle')} className="mt-3 divide-y divide-neutral-100">
        {PATH_STEPS.map((step, index) => (
          <li key={step.title} className="flex gap-4 px-5 py-3.5">
            <span
              className="font-mono text-sm font-semibold text-blue-700 tabular-nums"
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-neutral-950">{t(step.title)}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-neutral-700">{t(step.body)}</p>
              <p className="mt-1 font-mono text-[11px] text-neutral-500">
                {t('intro.techLabel', { name: t(step.tech) })}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
