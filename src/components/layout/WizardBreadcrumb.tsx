'use client';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/lib/i18n';

const STEPS = [
  { key: 'index', label: 'wizardStep1' },
  { key: 'products', label: 'wizardStep2' },
  { key: 'specs', label: 'wizardStep3' },
  { key: 'cart', label: 'wizardStep4' },
  { key: 'complete', label: 'wizardStep5' },
  { key: 'quotation', label: 'wizardStep6' },
] as const;

const ORDER = ['index', 'products', 'specs', 'cart', 'complete', 'quotation'];

export default function WizardBreadcrumb() {
  const { lang, currentPage } = useAppStore();
  const currentIdx = ORDER.indexOf(currentPage);

  return (
    <div className="wizard">
      {STEPS.map((step, idx) => {
        const stepIdx = ORDER.indexOf(step.key);
        const isDone = stepIdx < currentIdx;
        const isActive = step.key === currentPage;
        return (
          <div key={step.key} style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
            <div className={`wstep${isActive ? ' active' : isDone ? ' done' : ''}`}>
              <div className="wstep-num">
                {isDone ? '✓' : idx + 1}
              </div>
              <span>{t(lang, step.label)}</span>
            </div>
            {idx < STEPS.length - 1 && <div className="wline" />}
          </div>
        );
      })}
    </div>
  );
}
