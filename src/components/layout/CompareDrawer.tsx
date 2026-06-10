'use client';
import Image from 'next/image';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/lib/i18n';
import { yen, getDiscountedPrice, getImgUrl, getCompareScore, getCompareVerdict, getCompareStrengths } from '@/lib/utils';

export default function CompareDrawer() {
  const { lang, compareItems, removeFromCompare, clearCompare, setShowCompareDrawer, setSelectedProduct, setPage } = useAppStore();

  const scores = compareItems.map(p => ({ p, s: getCompareScore(p, lang) }));
  scores.sort((a, b) => b.s.total - a.s.total);
  const winner = scores[0]?.p;

  const specKeys = compareItems.length > 0
    ? Object.keys(compareItems[0].specs)
    : [];

  return (
    <>
      <div className="compare-overlay" onClick={() => setShowCompareDrawer(false)} />
      <div className="compare-drawer">
        <div className="compare-hd">
          <div>
            <h2>{t(lang, 'compareTitle')}</h2>
            <p>{t(lang, 'compareSub')}</p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-ghost btn-sm" onClick={clearCompare}>{t(lang, 'compareClear')}</button>
            <button className="btn-icon" onClick={() => setShowCompareDrawer(false)}>
              <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </button>
          </div>
        </div>

        <div className="compare-body">
          {compareItems.length === 0 ? (
            <div className="compare-empty">
              <p style={{ fontSize: 14 }}>{t(lang, 'compareEmpty')}</p>
            </div>
          ) : (
            <>
              {/* Winner banner */}
              {winner && (
                <div className="compare-result">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <span style={{ fontSize: 18 }}>🏆</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--green)' }}>{t(lang, 'compareWinner')}</span>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--dark)' }}>{winner.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>
                    {getCompareStrengths(winner, lang).strengths.join(' · ')}
                  </div>
                </div>
              )}

              {/* Score cards */}
              <div style={{ display: 'grid', gridTemplateColumns: `repeat(${compareItems.length}, 1fr)`, gap: 10, marginBottom: 16 }}>
                {scores.map(({ p, s }) => {
                  const verdict = getCompareVerdict(p, lang);
                  const strengths = getCompareStrengths(p, lang);
                  const imgUrl = getImgUrl(p.category, p.id);
                  return (
                    <div key={p.id} style={{ background: '#fff', border: '1px solid var(--line)', borderRadius: 14, padding: '14px 12px', position: 'relative' }}>
                      {p.id === winner?.id && (
                        <div style={{ position: 'absolute', top: -8, left: '50%', transform: 'translateX(-50%)', background: 'var(--green)', color: '#fff', borderRadius: 999, padding: '2px 10px', fontSize: 10, fontWeight: 700 }}>
                          #{lang === 'ja' ? '1位' : '1 Best'}
                        </div>
                      )}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                        <Image src={imgUrl} alt={p.name} width={80} height={54} className="compare-product-img" unoptimized />
                        <button
                          className="btn-icon"
                          style={{ width: 24, height: 24, padding: 4, flexShrink: 0 }}
                          onClick={() => removeFromCompare(p.id)}
                        >
                          <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                        </button>
                      </div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--dark)', marginBottom: 6, lineHeight: 1.3 }}>{p.name}</div>
                      {/* Score bar */}
                      <div style={{ marginBottom: 8 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                          <span style={{ fontSize: 10, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase' }}>{t(lang, 'compareScore')}</span>
                          <span style={{ fontSize: 16, fontWeight: 700, color: verdict.color }}>{s.total}</span>
                        </div>
                        <div style={{ height: 6, background: 'var(--line)', borderRadius: 999 }}>
                          <div style={{ height: '100%', width: `${s.total}%`, background: verdict.color, borderRadius: 999, transition: 'width .6s ease' }} />
                        </div>
                        <div style={{ display: 'inline-flex', background: verdict.bg, color: verdict.color, borderRadius: 999, padding: '2px 9px', fontSize: 10, fontWeight: 700, marginTop: 6, border: `1px solid ${verdict.border}` }}>
                          {verdict.label}
                        </div>
                      </div>
                      {/* Breakdown */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        {[
                          { label: t(lang, 'compareScorePerf'), val: s.performance, max: 30 },
                          { label: t(lang, 'compareScoreMem'), val: s.memory, max: 20 },
                          { label: t(lang, 'compareScoreStorage'), val: s.storage, max: 15 },
                          { label: t(lang, 'compareScoreValue'), val: s.value, max: 20 },
                        ].map(row => (
                          <div key={row.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <span style={{ fontSize: 10, color: 'var(--muted)', width: 60, flexShrink: 0 }}>{row.label}</span>
                            <div style={{ flex: 1, height: 4, background: 'var(--surface)', borderRadius: 999, border: '1px solid var(--line)' }}>
                              <div style={{ height: '100%', width: `${(row.val / row.max) * 100}%`, background: 'var(--red)', borderRadius: 999 }} />
                            </div>
                            <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--dark)', width: 24, textAlign: 'right' }}>{row.val}</span>
                          </div>
                        ))}
                      </div>
                      {/* Strengths */}
                      {strengths.strengths.length > 0 && (
                        <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                          {strengths.strengths.slice(0, 2).map(s => (
                            <span key={s} style={{ background: 'var(--green-light)', color: 'var(--green)', borderRadius: 999, padding: '2px 7px', fontSize: 10, fontWeight: 600 }}>✓ {s}</span>
                          ))}
                        </div>
                      )}
                      {/* Price */}
                      <div style={{ marginTop: 10, fontSize: 15, fontWeight: 700, color: 'var(--red)' }}>
                        {yen(getDiscountedPrice(p))}
                      </div>
                      <button
                        className="btn btn-primary btn-sm btn-full"
                        style={{ marginTop: 8 }}
                        onClick={() => { setSelectedProduct(p); setShowCompareDrawer(false); setPage('specs'); }}
                      >
                        {t(lang, 'viewDetails')}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Spec comparison table */}
              {specKeys.length > 0 && (
                <div style={{ overflowX: 'auto' }}>
                  <table className="compare-table">
                    <thead>
                      <tr>
                        <th>{t(lang, 'compareSpecLabel')}</th>
                        {compareItems.map(p => (
                          <th key={p.id} style={{ fontWeight: 600, color: 'var(--ink)' }}>{p.name.substring(0, 20)}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {specKeys.map(key => (
                        <tr key={key}>
                          <th>{key}</th>
                          {compareItems.map(p => (
                            <td key={p.id}>{p.specs[key] || '—'}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>

        <div className="compare-ft">
          <button className="btn btn-secondary btn-sm btn-full" onClick={() => setShowCompareDrawer(false)}>
            {t(lang, 'close')}
          </button>
        </div>
      </div>
    </>
  );
}
