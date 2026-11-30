import { ArrowRight } from 'lucide-react';
import { useTranslation } from '../../../i18n/I18nContext';
import { Button } from '../../../shared/components/Button';
import { Panel } from '../../../shared/components/Panel';

export type IntroTargetTab = 'lessons' | 'playground';

export interface NextStepsPanelProps {
  onNavigateTab: (tab: IntroTargetTab) => void;
}

export function NextStepsPanel({ onNavigateTab }: NextStepsPanelProps) {
  const { t } = useTranslation();

  return (
    <Panel title={t('intro.nextTitle')}>
      <div className="space-y-4">
        <div>
          <p className="text-sm leading-relaxed text-neutral-700">{t('intro.nextLessonsBody')}</p>
          <Button
            variant="primary"
            size="md"
            className="mt-2"
            onClick={() => onNavigateTab('lessons')}
          >
            {t('intro.startLessons')}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>
        <div>
          <p className="text-sm leading-relaxed text-neutral-700">{t('intro.nextLabBody')}</p>
          <Button
            variant="secondary"
            size="md"
            className="mt-2"
            onClick={() => onNavigateTab('playground')}
          >
            {t('intro.openLab')}
          </Button>
        </div>
        <p className="border-t border-neutral-100 pt-3 text-xs leading-relaxed text-neutral-500">
          {t('intro.backendNote')}
        </p>
      </div>
    </Panel>
  );
}
