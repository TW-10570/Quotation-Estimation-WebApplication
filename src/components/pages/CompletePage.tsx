'use client';
import { useState, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/lib/i18n';
import { yen } from '@/lib/utils';

export default function CompletePage() {
  const {
    lang, cart, setPage, readinessStatus, setReadinessStatus,
    quotationAccepted, setQuotationAccepted,
  } = useAppStore();

  const totalAmount = cart.reduce((s, i) => s + i.amount, 0);
  const allCompatWarnings = cart.flatMap(i => i.compatWarnings || []);
  const hasWarnings = allCompatWarnings.length > 0;
  const criticalWarnings = allCompatWarnings.filter(w => w.level === 'error');

  const [checks, setChecks] = useState({
    cart: false,
    compat: false,
    price: false,
    delivery: false,
  });

  useEffect(() => {
    // Simulate readiness check animation
    setReadinessStatus('checking');
    const timer = setTimeout(() => {
      setChecks({ cart: true, compat: !hasWarnings, price: true, delivery: true });
      setReadinessStatus(hasWarnings && criticalWarnings.length > 0 ? 'warn' : 'ready');
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  function handleViewQuotation() {
    if (hasWarnings && !quotationAccepted) {
      if (!confirm(t(lang, 'compatAcceptPrompt'))) return;
      setQuotationAccepted(true);
    }
    setPage('quotation');
  }

  return (
    <div className="complete-wrap">
      {/* Success card */}
      <div className="card complete-card">
        <div className="complete-icon">✅</div>
        <h1 className="complete-title">{t(lang, 'completeTitle')}</h1>
        <p className="complete-lead">{t(lang, 'completeLead')}</p>

        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 20, flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--dark)' }}>{cart.length}</div>
            <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '.04em' }}>
              {t(lang, 'cartItemCount')}
            </div>
          </div>
          <div style={{ width: 1, background: 'var(--line)' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--red)' }}>{yen(totalAmount)}</div>
            <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '.04em' }}>
              {t(lang, 'total')}
            </div>
          </div>
        </div>
      </div>

      {/* Readiness checklist */}
      <div className="card readiness-card card-md" style={{ marginTop: 20 }}>
        <div className="readiness-head">
          <h3>{t(lang, 'readinessTitle')}</h3>
          <span className={`badge badge-${readinessStatus === 'ready' ? 'green' : readinessStatus === 'checking' ? 'amber' : 'amber'}`}>
            {readinessStatus === 'ready'
              ? t(lang, 'readinessReady')
              : readinessStatus === 'checking'
              ? t(lang, 'readinessChecking')
              : t(lang, 'readinessWarn')}
          </span>
        </div>
        <div className="readiness-grid">
          <div className={`readiness-item${checks.cart ? ' ready' : ' checking'}`}>
            <div className="readiness-tick">{checks.cart ? '✓' : '…'}</div>
            {t(lang, 'readinessCart')}
          </div>
          <div className={`readiness-item${checks.compat ? ' ready' : hasWarnings ? '' : ' checking'}`}>
            <div className="readiness-tick">{checks.compat ? '✓' : hasWarnings ? '!' : '…'}</div>
            {t(lang, 'readinessCompat')}
            {hasWarnings && (
              <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--red)', fontWeight: 600 }}>
                {allCompatWarnings.length} {t(lang, 'warnings')}
              </span>
            )}
          </div>
          <div className={`readiness-item${checks.price ? ' ready' : ' checking'}`}>
            <div className="readiness-tick">{checks.price ? '✓' : '…'}</div>
            {t(lang, 'readinessPrice')}
          </div>
          <div className={`readiness-item${checks.delivery ? ' ready' : ' checking'}`}>
            <div className="readiness-tick">{checks.delivery ? '✓' : '…'}</div>
            {t(lang, 'readinessDelivery')}
          </div>
        </div>
      </div>

      {/* Compat warnings detail */}
      {hasWarnings && (
        <div className="card card-md" style={{ marginTop: 16, borderColor: 'var(--red-mid)', background: 'var(--red-light)' }}>
          <h3 style={{ marginBottom: 12, color: 'var(--red)' }}>
            ⚠️ {t(lang, 'compatWarningsTitle')} ({allCompatWarnings.length})
          </h3>
          {allCompatWarnings.map((w, i) => (
            <div key={i} style={{
              background: '#fff',
              border: `1px solid ${w.level === 'error' ? 'var(--red-mid)' : '#FDE68A'}`,
              borderRadius: 8,
              padding: '10px 14px',
              marginBottom: 8,
              fontSize: 13,
              color: w.level === 'error' ? 'var(--red)' : '#92400E',
            }}>
              {w.level === 'error' ? '❌' : '⚠️'} {w.label}
            </div>
          ))}
        </div>
      )}

      {/* Action buttons */}
      <div className="complete-actions">
        <button className="complete-action-btn" onClick={handleViewQuotation}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
          <div className="cta-text">
            <span className="cta-title">{t(lang, 'viewQuotation')}</span>
            <span className="cta-sub">{t(lang, 'viewQuotationSub')}</span>
          </div>
        </button>
        <button className="complete-action-btn" onClick={() => setPage('products')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          <div className="cta-text">
            <span className="cta-title">{t(lang, 'addMoreProducts')}</span>
            <span className="cta-sub">{t(lang, 'addMoreProductsSub')}</span>
          </div>
        </button>
        <button className="complete-action-btn" onClick={() => setPage('cart')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          <div className="cta-text">
            <span className="cta-title">{t(lang, 'editCart')}</span>
            <span className="cta-sub">{t(lang, 'editCartSub')}</span>
          </div>
        </button>
      </div>
    </div>
  );
}
