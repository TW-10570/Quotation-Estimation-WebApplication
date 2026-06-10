'use client';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/lib/i18n';

export default function LoginModal() {
  const { lang } = useAppStore();
  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <div className="spinner" />
        <h3 style={{ marginBottom: 8 }}>{t(lang, 'signingIn')}</h3>
        <p style={{ color: 'var(--muted)', fontSize: 13 }}>{t(lang, 'signingInSub')}</p>
      </div>
    </div>
  );
}
