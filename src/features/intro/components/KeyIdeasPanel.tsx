import type { TranslationKey } from '../../../i18n/en';
import { useTranslation } from '../../../i18n/I18nContext';
import { Panel } from '../../../shared/components/Panel';

const KEY_IDEAS: Array<{ title: TranslationKey; body: TranslationKey }> = [
  { title: 'intro.idea1Title', body: 'intro.idea1Body' },
  { title: 'intro.idea2Title', body: 'intro.idea2Body' },
];

export function KeyIdeasPanel() {
  const { t } = useTranslation();

  return (
    <Panel title={t('intro.ideasTitle')}>
      <div className="space-y-4">
        {KEY_IDEAS.map((idea) => (
          <div key={idea.title}>
            <p className="text-sm font-semibold text-neutral-950">{t(idea.title)}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-neutral-700">{t(idea.body)}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}
