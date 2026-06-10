'use client';
import { useState, useMemo } from 'react';
import Image from 'next/image';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/lib/i18n';
import { yen, getDiscountedPrice, getImgUrl, getBaseCompatWarnings, getCaseSize, getDelivery } from '@/lib/utils';
import { CartItem, CompatWarning } from '@/types';

const STORAGE_OPTIONS = ['256GB SSD', '512GB SSD', '1TB SSD', '2TB SSD', '4TB SSD'];
const MEMORY_OPTIONS = ['8GB', '16GB', '32GB', '64GB', '128GB'];
const WARRANTY_OPTIONS = ['1年保証', '3年保証', '5年保証'];
const OS_OPTIONS = ['Windows 11 Home', 'Windows 11 Pro', 'なし / None'];

export default function SpecsPage() {
  const {
    lang, selectedProduct: product, filteredProducts, setSelectedProduct, setPage,
    addToCart, cart, showToast, addToCompare, compareItems,
  } = useAppStore();

  const [customStorage, setCustomStorage] = useState('');
  const [customMemory, setCustomMemory] = useState('');
  const [customWarranty, setCustomWarranty] = useState('');
  const [customOs, setCustomOs] = useState('');
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');

  const discounted = getDiscountedPrice(product);
  const imgUrl = getImgUrl(product.category, product.id);
  const delivery = getDelivery(product, lang);

  const compatWarnings: CompatWarning[] = useMemo(
    () => getBaseCompatWarnings(product, lang),
    [product, lang]
  );

  const totalUnit = useMemo(() => {
    let price = discounted;
    if (customStorage === '4TB SSD') price += 30000;
    else if (customStorage === '2TB SSD') price += 15000;
    if (customMemory === '64GB') price += 20000;
    else if (customMemory === '128GB') price += 45000;
    if (customWarranty === '3年保証') price += 8000;
    else if (customWarranty === '5年保証') price += 18000;
    return price;
  }, [discounted, customStorage, customMemory, customWarranty]);

  function buildConfig(): string {
    const parts: string[] = [];
    if (customStorage) parts.push(`Storage: ${customStorage}`);
    if (customMemory) parts.push(`Memory: ${customMemory}`);
    if (customWarranty) parts.push(`Warranty: ${customWarranty}`);
    if (customOs) parts.push(`OS: ${customOs}`);
    if (note) parts.push(`Note: ${note}`);
    return parts.length > 0 ? parts.join(' | ') : t(lang, 'standardConfig');
  }

  function handleAddToCart() {
    const config = buildConfig();
    const cartItem: CartItem = {
      cartId: Date.now(),
      productId: product.id,
      name: product.name,
      icon: product.icon,
      config,
      qty,
      unit: totalUnit,
      amount: totalUnit * qty,
      compatWarnings,
    };
    addToCart(cartItem);
    showToast(t(lang, 'addedToCart'));
    setPage('cart');
  }

  function handlePreset(preset: string) {
    if (preset === 'basic') {
      setCustomStorage('256GB SSD');
      setCustomMemory('8GB');
      setCustomWarranty('1年保証');
    } else if (preset === 'standard') {
      setCustomStorage('512GB SSD');
      setCustomMemory('16GB');
      setCustomWarranty('1年保証');
    } else if (preset === 'pro') {
      setCustomStorage('1TB SSD');
      setCustomMemory('32GB');
      setCustomWarranty('3年保証');
    } else if (preset === 'enterprise') {
      setCustomStorage('2TB SSD');
      setCustomMemory('64GB');
      setCustomWarranty('5年保証');
    }
  }

  // Sibling products for navigation
  const siblings = filteredProducts.filter(p => p.category === product.category);
  const currentIdx = siblings.findIndex(p => p.id === product.id);

  return (
    <>
      <div className="page-hd">
        <div className="page-hd-row">
          <div>
            <div className="eyebrow">{t(lang, 'specsEyebrow')}</div>
            <h1 style={{ fontSize: 22 }}>{product.name}</h1>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {currentIdx > 0 && (
              <button className="btn btn-secondary btn-sm" onClick={() => setSelectedProduct(siblings[currentIdx - 1])}>
                ← {t(lang, 'prevProduct')}
              </button>
            )}
            {currentIdx < siblings.length - 1 && (
              <button className="btn btn-secondary btn-sm" onClick={() => setSelectedProduct(siblings[currentIdx + 1])}>
                {t(lang, 'nextProduct')} →
              </button>
            )}
            <button className="btn btn-ghost btn-sm" onClick={() => setPage('products')}>
              {t(lang, 'backToList')}
            </button>
          </div>
        </div>
      </div>

      <div className="specs-layout">
        {/* Spec table panel */}
        <div className="card card-md">
          {/* Product header */}
          <div className="spec-header-block">
            <div className="spec-img">
              <Image src={imgUrl} alt={product.name} width={130} height={120} style={{ objectFit: 'contain', width: '100%', height: '100%' }} unoptimized />
            </div>
            <div>
              <span className="badge badge-red" style={{ marginBottom: 8 }}>{product.category}</span>
              <h2 style={{ marginBottom: 8 }}>{product.name}</h2>
              <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 12 }}>{product.desc}</p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <span className={`spill spill-${delivery.cls}`}>{delivery.stock}</span>
                <span className={`spill spill-${delivery.cls}`}>{delivery.delivery}</span>
                <span className={`spill spill-${delivery.cls}`}>{delivery.conf}</span>
              </div>
            </div>
          </div>

          {/* Compat warnings */}
          {compatWarnings.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              {compatWarnings.map((w, i) => (
                <div key={i} style={{
                  background: w.level === 'warn' ? '#FFFBEB' : '#FFF0F1',
                  border: `1px solid ${w.level === 'warn' ? '#FDE68A' : 'var(--red-mid)'}`,
                  borderRadius: 'var(--radius-sm)',
                  padding: '10px 14px',
                  marginBottom: 8,
                  fontSize: 13,
                  color: w.level === 'warn' ? '#92400E' : 'var(--red)',
                  display: 'flex',
                  gap: 8,
                  alignItems: 'flex-start',
                }}>
                  <span>{w.level === 'error' ? '❌' : '⚠️'}</span>
                  <span>{w.label}</span>
                </div>
              ))}
            </div>
          )}

          {/* Spec table */}
          <table className="spec-table">
            <tbody>
              {Object.entries(product.specs).map(([key, val]) => (
                <tr key={key}>
                  <th>{key}</th>
                  <td>{val}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Configuration panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card card-md">
            <h3 style={{ marginBottom: 16 }}>{t(lang, 'configureTitle')}</h3>

            {/* Presets */}
            <div className="custom-section">
              <div className="custom-section-title">{t(lang, 'presets')}</div>
              <div className="auto-presets">
                {['basic', 'standard', 'pro', 'enterprise'].map(preset => (
                  <button key={preset} className="preset-btn" onClick={() => handlePreset(preset)}>
                    {t(lang, `preset${preset.charAt(0).toUpperCase() + preset.slice(1)}`)}
                  </button>
                ))}
              </div>
            </div>

            {/* Options */}
            <div className="custom-section">
              <div className="custom-section-title">{t(lang, 'configOptions')}</div>
              <div className="option-grid">
                <div className="field">
                  <label>{t(lang, 'optStorage')}</label>
                  <select className="inp" value={customStorage} onChange={e => setCustomStorage(e.target.value)}>
                    <option value="">{t(lang, 'defaultSpec')}</option>
                    {STORAGE_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label>{t(lang, 'optMemory')}</label>
                  <select className="inp" value={customMemory} onChange={e => setCustomMemory(e.target.value)}>
                    <option value="">{t(lang, 'defaultSpec')}</option>
                    {MEMORY_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label>{t(lang, 'optWarranty')}</label>
                  <select className="inp" value={customWarranty} onChange={e => setCustomWarranty(e.target.value)}>
                    <option value="">{t(lang, 'defaultSpec')}</option>
                    {WARRANTY_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label>{t(lang, 'optOs')}</label>
                  <select className="inp" value={customOs} onChange={e => setCustomOs(e.target.value)}>
                    <option value="">{t(lang, 'defaultSpec')}</option>
                    {OS_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* Quantity */}
            <div className="custom-section">
              <div className="custom-section-title">{t(lang, 'quantity')}</div>
              <div className="qty-ctrl">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => q + 1)}>+</button>
              </div>
            </div>

            {/* Note */}
            <div className="field" style={{ marginTop: 4 }}>
              <label>{t(lang, 'noteLabel')}</label>
              <input
                type="text"
                className="inp"
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder={t(lang, 'notePlaceholder')}
              />
            </div>

            {/* Price summary */}
            <div className="summary-grid">
              <div className="summary-cell">
                <span>{t(lang, 'unitPrice')}</span>
                <b>{yen(totalUnit)}</b>
              </div>
              <div className="summary-cell highlight">
                <span>{t(lang, 'totalAmount')}</span>
                <b>{yen(totalUnit * qty)}</b>
              </div>
            </div>

            <button
              className="btn btn-primary btn-full btn-lg"
              style={{ marginTop: 16 }}
              onClick={handleAddToCart}
            >
              {t(lang, 'addToCart')}
            </button>
            <button
              className="btn btn-secondary btn-full btn-sm"
              style={{ marginTop: 8 }}
              onClick={() => {
                addToCompare(product);
                showToast(t(lang, 'compareAdded'));
              }}
            >
              {t(lang, 'compare')}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
