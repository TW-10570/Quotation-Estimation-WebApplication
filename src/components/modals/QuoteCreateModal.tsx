'use client';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/lib/i18n';

export default function QuoteCreateModal() {
  const { lang } = useAppStore();
  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <div className="spinner" />
        <h3 style={{ marginBottom: 8 }}>{t(lang, 'creatingQuote')}</h3>
        <p style={{ color: 'var(--muted)', fontSize: 13 }}>{t(lang, 'creatingQuoteSub')}</p>
      </div>
    </div>
  );
}
