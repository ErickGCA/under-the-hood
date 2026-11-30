import { useTranslation } from '../../../i18n/I18nContext';
import { Panel } from '../../../shared/components/Panel';
import { KeyIdeasPanel } from './KeyIdeasPanel';
import { NextStepsPanel, type IntroTargetTab } from './NextStepsPanel';
import { ServingPathPanel } from './ServingPathPanel';

export type { IntroTargetTab };

export interface IntroViewProps {
  onNavigateTab: (tab: IntroTargetTab) => void;
}

export function IntroView({ onNavigateTab }: IntroViewProps) {
  const { t } = useTranslation();

  return (
    <div className="space-y-5">
      <Panel>
        <p className="max-w-3xl text-lg font-semibold leading-snug tracking-tight text-neutral-950">
          {t('intro.leadQuestion')}
        </p>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-neutral-700">
          {t('intro.leadBody')}
        </p>
      </Panel>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ServingPathPanel />
        </div>
        <div className="space-y-5 lg:col-span-5">
          <KeyIdeasPanel />
          <NextStepsPanel onNavigateTab={onNavigateTab} />
        </div>
      </div>
    </div>
  );
}
