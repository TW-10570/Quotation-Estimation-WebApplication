'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/lib/i18n';
import { Product } from '@/types';
import {
  yen, getDiscountedPrice, getDiscount, getImgUrl,
  getDelivery, getBaseCompatWarnings,
} from '@/lib/utils';

interface Props {
  product: Product;
  onClose: () => void;
}

export default function ProductDetailModal({ product: p, onClose }: Props) {
  const {
    lang, addToCart, cart,
    setSelectedProduct, setPage,
    showToast, addToCompare, compareItems,
  } = useAppStore();

  const innerRef = useRef<HTMLDivElement>(null);
  const discounted = getDiscountedPrice(p);
  const discount   = getDiscount(p);
  const imgUrl     = getImgUrl(p.category, p.id);
  const delivery   = getDelivery(p, lang);
  const warnings   = getBaseCompatWarnings(p, lang);
  const inCompare  = !!compareItems.find(x => x.id === p.id);

  /* keyboard + scroll lock */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  function handleAddToCart() {
    if (cart.find(i => i.productId === p.id)) {
      showToast(lang === 'ja' ? '既にカートに入っています' : 'Already in cart');
      return;
    }
    addToCart({
      cartId: Date.now(),
      productId: p.id,
      name: p.name,
      icon: p.icon,
      config: t(lang, 'standardConfig'),
      qty: 1,
      unit: discounted,
      amount: discounted,
      compatWarnings: warnings,
    });
    showToast(t(lang, 'addedToCart'));
    onClose();
  }

  function handleViewFullSpecs() {
    setSelectedProduct(p);
    setPage('specs');
    onClose();
  }

  function handleCompare() {
    if (compareItems.length >= 3 && !inCompare) { showToast(t(lang, 'compareMax')); return; }
    addToCompare(p);
    showToast(t(lang, 'compareAdded'));
  }

  /* click backdrop to close — only when clicking the dark area, not the card */
  function handleBackdropClick(e: React.MouseEvent<HTMLDivElement>) {
    if (innerRef.current && !innerRef.current.contains(e.target as Node)) {
      onClose();
    }
  }

  return (
    /* Single overlay — flex-centered, no outer scroll.
     * The modal card is capped at calc(100vh - 48px) so it always fits. */
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px 20px',
        background: 'rgba(13,27,42,.58)',
        backdropFilter: 'blur(4px)',
      }}
      onClick={handleBackdropClick}
    >
        {/* MODAL CARD */}
        <div
          ref={innerRef}
          style={{
            width: '100%',
            maxWidth: 900,
            maxHeight: 'calc(100vh - 48px)',
            display: 'flex',
            flexDirection: 'column',
            background: '#fff',
            borderRadius: 20,
            overflow: 'hidden',
            boxShadow: '0 32px 80px rgba(13,27,42,.30)',
          }}
        >

          {/* ── HEADER — never scrolls ── */}
          <div style={{
            flexShrink: 0,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '14px 20px',
            background: 'linear-gradient(135deg,#0D1B2A,#1E3554)',
            gap: 12,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
              <span style={{ fontSize: 22, flexShrink: 0 }}>{p.icon}</span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 10, color: '#94A3B8', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase' }}>
                  {p.category}
                </div>
                <div style={{
                  fontSize: 14, fontWeight: 700, color: '#fff',
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>
                  {p.name}
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              style={{
                flexShrink: 0,
                background: 'rgba(255,255,255,.12)',
                border: '1px solid rgba(255,255,255,.25)',
                borderRadius: 8,
                padding: '7px 14px',
                color: '#fff',
                cursor: 'pointer',
                fontSize: 13,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                lineHeight: 1,
              }}
            >
              ✕ {t(lang, 'close')}
            </button>
          </div>

          {/*
           * ── BODY — fills remaining height, hidden overflow so columns scroll ──
           *   minHeight:0 is required so this flex child can shrink below its
           *   natural content size (without it, it ignores the parent maxHeight)
           */}
          <div style={{
            flex: 1,
            minHeight: 0,
            display: 'grid',
            gridTemplateColumns: '260px 1fr',
            overflow: 'hidden',
          }}>

            {/* LEFT COLUMN — image · price · actions */}
            <div style={{
              borderRight: '1px solid #E2E8F0',
              background: 'linear-gradient(180deg,#F8FAFC,#fff)',
              display: 'flex',
              flexDirection: 'column',
              overflowY: 'auto',
              padding: '20px 18px',
              gap: 14,
            }}>

              {/* Product image */}
              <div style={{
                background: '#fff',
                border: '1px solid #E2E8F0',
                borderRadius: 12,
                padding: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 170,
                flexShrink: 0,
              }}>
                <Image
                  src={imgUrl}
                  alt={p.name}
                  width={200}
                  height={150}
                  style={{ objectFit: 'contain', width: '100%', height: '100%' }}
                  unoptimized
                />
              </div>

              {/* Stock / delivery badges */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                <span className={`spill spill-${delivery.cls}`}>{delivery.stock}</span>
                <span className={`spill spill-${delivery.cls}`}>{delivery.delivery}</span>
              </div>

              {/* Price block */}
              <div style={{
                background: '#F7F9FC',
                border: '1px solid #E2E8F0',
                borderRadius: 10,
                padding: '12px 14px',
                flexShrink: 0,
              }}>
                <div style={{ fontSize: 11, color: '#94A3B8', textDecoration: 'line-through', marginBottom: 2 }}>
                  {yen(p.price)}
                </div>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#CC0011', lineHeight: 1 }}>
                  {yen(discounted)}
                </div>
                <div style={{ fontSize: 11, color: '#6B7C93', marginTop: 3 }}>
                  {t(lang, 'taxIncluded')}
                </div>
                <div style={{
                  marginTop: 8,
                  display: 'inline-block',
                  background: '#ECFDF5',
                  color: '#047857',
                  borderRadius: 6,
                  padding: '3px 8px',
                  fontSize: 11,
                  fontWeight: 700,
                }}>
                  {Math.round(discount * 100)}% {lang === 'ja' ? '法人割引' : 'corporate discount'}
                </div>
              </div>

              {/* Compatibility warnings */}
              {warnings.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flexShrink: 0 }}>
                  {warnings.map((w, i) => (
                    <div key={i} style={{
                      fontSize: 11,
                      lineHeight: 1.45,
                      background: w.level === 'error' ? '#FFF0F1' : '#FFFBEB',
                      color: w.level === 'error' ? '#CC0011' : '#92400E',
                      border: `1px solid ${w.level === 'error' ? '#FFD6D9' : '#FDE68A'}`,
                      borderRadius: 7,
                      padding: '6px 9px',
                    }}>
                      {w.level === 'error' ? '❌' : '⚠️'} {w.label}
                    </div>
                  ))}
                </div>
              )}

              {/* Push buttons to bottom of left column */}
              <div style={{ flex: 1, minHeight: 12 }} />

              {/* Action buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0 }}>
                <button className="btn btn-primary btn-full" onClick={handleAddToCart}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                  </svg>
                  {t(lang, 'addToCart')}
                </button>
                <button className="btn btn-secondary btn-full" onClick={handleViewFullSpecs}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                  </svg>
                  {lang === 'ja' ? '詳細・カスタマイズ' : 'Full Specs & Configure'}
                </button>
                <button
                  className="btn btn-ghost btn-full btn-sm"
                  onClick={handleCompare}
                  style={inCompare ? { color: '#047857', borderColor: '#047857' } : {}}
                >
                  {inCompare
                    ? (lang === 'ja' ? '✓ 比較中' : '✓ In compare')
                    : t(lang, 'compare')}
                </button>
              </div>
            </div>

            {/* RIGHT COLUMN — description + spec table */}
            <div style={{
              overflowY: 'auto',
              padding: '22px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}>

              {/* Description */}
              <p style={{
                margin: 0,
                fontSize: 13.5,
                color: '#6B7C93',
                lineHeight: 1.75,
                background: '#F7F9FC',
                border: '1px solid #E2E8F0',
                borderRadius: 10,
                padding: '12px 16px',
                flexShrink: 0,
              }}>
                {p.desc}
              </p>

              {/* Section divider */}
              <div style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '.06em',
                textTransform: 'uppercase',
                color: '#6B7C93',
                paddingBottom: 6,
                borderBottom: '2px solid #E2E8F0',
                flexShrink: 0,
              }}>
                {lang === 'ja' ? '製品仕様' : 'Specifications'}
              </div>

              {/* Spec table */}
              <table className="spec-table" style={{ marginBottom: 0 }}>
                <tbody>
                  {Object.entries(p.specs).map(([key, val]) => (
                    <tr key={key}>
                      <th style={{ width: '36%', fontSize: 12 }}>{key}</th>
                      <td style={{ fontSize: 12.5 }}>{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Footer — brand badge */}
              <div style={{
                paddingTop: 12,
                borderTop: '1px solid #E2E8F0',
                marginTop: 'auto',
                flexShrink: 0,
              }}>
                <span className="badge badge-gray">{p.brand}</span>
              </div>
            </div>

          </div>
        </div>
    </div>
  );
}
