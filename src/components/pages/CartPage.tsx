'use client';
import Image from 'next/image';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/lib/i18n';
import { yen, getImgUrl } from '@/lib/utils';
import { products as allProducts } from '@/data/products';

export default function CartPage() {
  const {
    lang, cart, removeCartItem, updateCartQty, setPage,
    setShowQuoteModal, setQuoteCreated, showToast,
  } = useAppStore();

  const subtotal = cart.reduce((s, i) => s + i.amount, 0);
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const totalDiscount = cart.reduce((s, i) => {
    const orig = allProducts.find(p => p.id === i.productId);
    return orig ? s + (orig.price - i.unit) * i.qty : s;
  }, 0);

  function handleCreateQuotation() {
    setShowQuoteModal(true);
    setTimeout(() => {
      setShowQuoteModal(false);
      setQuoteCreated(true);
      setPage('complete');
    }, 1600);
  }

  if (cart.length === 0) {
    return (
      <>
        <div className="page-hd">
          <div className="page-hd-row">
            <div>
              <div className="eyebrow">{t(lang, 'cartEyebrow')}</div>
              <h1>{t(lang, 'cartTitle')}</h1>
            </div>
          </div>
        </div>
        <div className="card card-lg" style={{ textAlign: 'center', padding: '60px 40px' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🛒</div>
          <h2 style={{ marginBottom: 10 }}>{t(lang, 'cartEmpty')}</h2>
          <p style={{ color: 'var(--muted)', marginBottom: 24 }}>{t(lang, 'cartEmptySub')}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <button className="btn btn-primary" onClick={() => setPage('products')}>
              {t(lang, 'browseProducts')}
            </button>
            <button className="btn btn-secondary" onClick={() => setPage('dashboard')}>
              {t(lang, 'goToDashboard')}
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="page-hd">
        <div className="page-hd-row">
          <div>
            <div className="eyebrow">{t(lang, 'cartEyebrow')}</div>
            <h1>{t(lang, 'cartTitle')}</h1>
            <p>{totalQty} {t(lang, 'cartItemCount')}</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-secondary" onClick={() => setPage('products')}>
              {t(lang, 'continueShopping')}
            </button>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 16, alignItems: 'start' }}>
        {/* Cart items */}
        <div className="card card-md">
          {cart.map((item, idx) => {
            const product = allProducts.find(p => p.id === item.productId);
            const imgUrl = product ? getImgUrl(product.category, product.id) : '';
            return (
              <div key={item.cartId} className="cart-item">
                <div className="cart-img">
                  {imgUrl && (
                    <Image src={imgUrl} alt={item.name} width={64} height={56} style={{ objectFit: 'contain', width: '100%', height: '100%' }} unoptimized />
                  )}
                </div>
                <div>
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-config">{item.config}</div>

                  {/* Compat warnings */}
                  {item.compatWarnings && item.compatWarnings.length > 0 && (
                    <div style={{ marginBottom: 10 }}>
                      {item.compatWarnings.map((w, wi) => (
                        <div key={wi} style={{
                          fontSize: 11.5,
                          color: w.level === 'error' ? 'var(--red)' : '#92400E',
                          background: w.level === 'error' ? 'var(--red-light)' : '#FFFBEB',
                          borderRadius: 6,
                          padding: '4px 8px',
                          marginBottom: 4,
                          display: 'flex',
                          gap: 5,
                        }}>
                          <span>{w.level === 'error' ? '❌' : '⚠️'}</span>
                          {w.label}
                        </div>
                      ))}
                    </div>
                  )}

                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div className="qty-ctrl">
                      <button onClick={() => updateCartQty(idx, -1)}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateCartQty(idx, 1)}>+</button>
                    </div>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => { removeCartItem(idx); showToast(t(lang, 'removedFromCart')); }}
                    >
                      {t(lang, 'remove')}
                    </button>
                  </div>
                </div>
                <div style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                  <div className="cart-unit">{yen(item.unit)}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>
                    × {item.qty} = <strong>{yen(item.amount)}</strong>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order summary */}
        <div className="card card-md" style={{ position: 'sticky', top: 72 }}>
          <h3 style={{ marginBottom: 16 }}>{t(lang, 'orderSummary')}</h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
              <span style={{ color: 'var(--muted)' }}>{t(lang, 'subtotal')}</span>
              <span>{yen(subtotal + totalDiscount)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
              <span style={{ color: 'var(--green)' }}>{t(lang, 'discount')}</span>
              <span style={{ color: 'var(--green)' }}>− {yen(totalDiscount)}</span>
            </div>
            <hr style={{ border: 'none', borderTop: '1px solid var(--line)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, fontWeight: 700 }}>
              <span>{t(lang, 'total')}</span>
              <span style={{ color: 'var(--red)' }}>{yen(subtotal)}</span>
            </div>
            <div style={{ fontSize: 11, color: 'var(--muted)' }}>
              {t(lang, 'taxIncluded')} · {totalQty} {t(lang, 'cartItemCount')}
            </div>
          </div>

          <button className="btn btn-primary btn-full btn-lg" onClick={handleCreateQuotation}>
            {t(lang, 'createQuotation')}
          </button>
          <button
            className="btn btn-secondary btn-full"
            style={{ marginTop: 10 }}
            onClick={() => setPage('products')}
          >
            {t(lang, 'continueShopping')}
          </button>

          {/* Total row summary */}
          <div className="cart-total-row" style={{ marginTop: 16 }}>
            <div className="cart-total-cell">
              <span>{t(lang, 'cartTotalItems')}</span>
              <b>{totalQty}</b>
            </div>
            <div className="cart-total-cell">
              <span>{t(lang, 'cartTotalDiscount')}</span>
              <b style={{ color: 'var(--green)' }}>−{yen(totalDiscount)}</b>
            </div>
            <div className="cart-total-cell total-cell">
              <span>{t(lang, 'cartGrandTotal')}</span>
              <b>{yen(subtotal)}</b>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
