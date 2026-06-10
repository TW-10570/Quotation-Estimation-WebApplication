'use client';
import { useState } from 'react';
import Image from 'next/image';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/lib/i18n';
import { products as allProducts } from '@/data/products';
import { yen } from '@/lib/utils';

// Categories that have a CPU×GPU matrix
const MATRIX_CATEGORIES = ['Desktop', 'Laptop', 'Server'];

// Main featured categories — shown as large dark photo cards
const MAIN_CATS = [
  {
    key: 'Desktop',
    labelJa: 'デスクトップ',
    labelEn: 'Desktop',
    img: 'https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwe9aba79d/img/large/pc/2024/x3_wh_1.png?sw=600',
  },
  {
    key: 'Laptop',
    labelJa: 'ノートパソコン',
    labelEn: 'Laptop',
    img: 'https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw43872181/img/large/pc/2025/limit-dx-ax_02_800.png?sw=600',
  },
  {
    key: 'Server',
    labelJa: 'ワークステーション',
    labelEn: 'Workstation',
    img: 'https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwe313b252/img/large/pc/2025/case_ge-gd_main.png?sw=600',
  },
];

// Secondary categories — shown as small chips
const SECONDARY_CATS = [
  { key: 'Storage',     icon: '💾' },
  { key: 'Memory',      icon: '🧠' },
  { key: 'CPU',         icon: '⚡' },
  { key: 'Motherboard', icon: '🔧' },
  { key: 'Monitor',     icon: '🖥' },
  { key: 'Network',     icon: '📡' },
  { key: 'Accessory',   icon: '🖱️' },
];

export default function DashboardPage() {
  const { lang, cart, setPage, setFilteredProducts, setIndexCategory } = useAppStore();
  const [search, setSearch] = useState('');

  const cartTotal = cart.reduce((s, i) => s + i.amount, 0);
  const cartItems = cart.reduce((s, i) => s + i.qty, 0);

  function navigateToCategory(cat: string) {
    const filtered = allProducts.filter(p => p.category === cat);
    setFilteredProducts(filtered);
    setIndexCategory(cat);
    if (MATRIX_CATEGORIES.includes(cat)) {
      setPage('index');
    } else {
      setPage('products');
    }
  }

  function doSearch() {
    if (!search.trim()) return;
    const q = search.toLowerCase();
    const results = allProducts.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      Object.values(p.specs).some(v => v.toLowerCase().includes(q))
    );
    setFilteredProducts(results);
    setPage('products');
  }

  const totalProducts = allProducts.length;
  const categoryCount = [...new Set(allProducts.map(p => p.category))].length;
  const inStock = allProducts.filter(p => {
    const s = p.specs['在庫'] || '';
    return s.includes('翌日出荷') || s.includes('In Stock');
  }).length;

  return (
    <>
      <div className="page-hd">
        <div className="page-hd-row">
          <div>
            <div className="eyebrow">{t(lang, 'dashboardEyebrow')}</div>
            <h1>{t(lang, 'dashboardTitle')}</h1>
            <p>{t(lang, 'dashboardSub')}</p>
          </div>
        </div>
      </div>

      {/* Cart persist banner */}
      {cart.length > 0 && (
        <div className="cart-persist-bar">
          <div className="cb-left">
            <div className="cb-icon">🛒</div>
            <div>
              <div className="cb-title">{t(lang, 'cartPersistTitle')}</div>
              <div className="cb-sub">{cartItems} {t(lang, 'cartPersistItems')} · {yen(cartTotal)}</div>
            </div>
          </div>
          <div className="cb-actions">
            <button className="btn btn-secondary btn-sm" onClick={() => setPage('cart')}>{t(lang, 'viewCart')}</button>
            <button className="btn btn-primary btn-sm" onClick={() => setPage('cart')}>{t(lang, 'createQuotation')}</button>
          </div>
        </div>
      )}

      {/* Search hero */}
      <div className="card search-card" style={{ marginBottom: 20 }}>
        <h2>{t(lang, 'searchTitle')}</h2>
        <p className="muted" style={{ marginTop: 6, marginBottom: 18 }}>{t(lang, 'searchSub')}</p>
        <div style={{ display: 'flex', gap: 10 }}>
          <input
            type="text"
            className="inp"
            style={{ flex: 1 }}
            placeholder={t(lang, 'searchPlaceholder')}
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && doSearch()}
          />
          <button className="btn btn-primary" onClick={doSearch}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            {t(lang, 'searchBtn')}
          </button>
        </div>
        {/* Quick-access shortcuts — matrix categories first */}
        <div className="search-grid" style={{ marginTop: 14, gap: 10 }}>
          {['Desktop', 'Laptop', 'Server'].map(cat => {
            const count = allProducts.filter(p => p.category === cat).length;
            const icon = cat === 'Desktop' ? '🖥️' : cat === 'Laptop' ? '💻' : '🗄️';
            return (
              <button
                key={cat}
                className="btn btn-secondary"
                style={{ justifyContent: 'flex-start', gap: 8, fontSize: 13, padding: '10px 14px' }}
                onClick={() => navigateToCategory(cat)}
              >
                {icon} {t(lang, `cat${cat}`)} ({count})
                <span style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--red)', fontWeight: 700 }}>
                  {lang === 'ja' ? 'マトリックス' : 'Matrix'} →
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* KPI row */}
      <div className="kpi-row">
        <div className="card kpi kpi-accent">
          <div className="kpi-label">{t(lang, 'kpiProducts')}</div>
          <div className="kpi-val">{totalProducts}</div>
          <div className="kpi-note">{t(lang, 'kpiProductsNote')}</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">{t(lang, 'kpiCategories')}</div>
          <div className="kpi-val">{categoryCount}</div>
          <div className="kpi-note">{t(lang, 'kpiCategoriesNote')}</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">{t(lang, 'kpiInStock')}</div>
          <div className="kpi-val">{inStock}</div>
          <div className="kpi-note">{t(lang, 'kpiInStockNote')}</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">{t(lang, 'kpiCartItems')}</div>
          <div className="kpi-val">{cartItems}</div>
          <div className="kpi-note">{cartItems > 0 ? yen(cartTotal) : t(lang, 'kpiCartEmpty')}</div>
        </div>
      </div>

      {/* Category showcase */}
      <div style={{ marginTop: 28, marginBottom: 16 }}>
        <div className="eyebrow">{t(lang, 'browseByCategoryEyebrow')}</div>
        <h2 style={{ marginTop: 4 }}>
          {lang === 'ja' ? 'あらゆるビジネスニーズに応えるラインアップ' : 'A lineup for every business need'}
        </h2>
      </div>

      {/* Main 3 category photo cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {MAIN_CATS.map(cat => {
          const count = allProducts.filter(p => p.category === cat.key).length;
          const label = lang === 'ja' ? cat.labelJa : cat.labelEn;
          return (
            <button
              key={cat.key}
              onClick={() => navigateToCategory(cat.key)}
              style={{
                position: 'relative',
                background: 'linear-gradient(160deg, #0D1B2A 0%, #152540 60%, #1A2D45 100%)',
                border: 'none',
                borderRadius: 10,
                overflow: 'hidden',
                cursor: 'pointer',
                padding: 0,
                aspectRatio: '4 / 3',
                display: 'flex',
                flexDirection: 'column',
                textAlign: 'left',
                transition: 'transform .18s, box-shadow .18s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-4px)';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 20px 48px rgba(13,27,42,.35)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.transform = '';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = '';
              }}
            >
              {/* Category label — top left */}
              <div style={{
                position: 'absolute', top: 14, left: 16, zIndex: 2,
                color: '#fff', fontSize: 14, fontWeight: 700, letterSpacing: '-.1px',
                textShadow: '0 1px 4px rgba(0,0,0,.5)',
              }}>
                {label}
              </div>

              {/* Product count badge — top right */}
              <div style={{
                position: 'absolute', top: 12, right: 12, zIndex: 2,
                background: 'rgba(204,0,17,.75)', color: '#fff',
                borderRadius: 999, padding: '2px 8px', fontSize: 10, fontWeight: 700,
              }}>
                {count} {t(lang, 'products')}
              </div>

              {/* Product photo */}
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', padding: '44px 12% 0' }}>
                <Image
                  src={cat.img}
                  alt={label}
                  width={340}
                  height={260}
                  style={{ objectFit: 'contain', objectPosition: 'center bottom', width: '100%', height: '100%', filter: 'drop-shadow(0 8px 24px rgba(0,0,0,.45))' }}
                  unoptimized
                />
              </div>

              {/* Bottom gradient overlay with arrow */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 2,
                background: 'linear-gradient(to top, rgba(13,27,42,.72) 0%, transparent 100%)',
                padding: '20px 16px 12px',
                display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end',
              }}>
                <span style={{ color: 'rgba(255,255,255,.65)', fontSize: 18, fontWeight: 300 }}>→</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Secondary categories — small chips */}
      <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {SECONDARY_CATS.map(cat => {
          const count = allProducts.filter(p => p.category === cat.key).length;
          if (count === 0) return null;
          return (
            <button
              key={cat.key}
              onClick={() => navigateToCategory(cat.key)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: '#fff', border: '1px solid var(--line)',
                borderRadius: 999, padding: '7px 14px',
                fontSize: 12.5, fontWeight: 600, color: 'var(--ink)',
                cursor: 'pointer', transition: 'all .14s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--red)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--red)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--line)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--ink)'; }}
            >
              <span style={{ fontSize: 14 }}>{cat.icon}</span>
              {t(lang, `cat${cat.key}`)}
              <span style={{ color: 'var(--subtle)', fontWeight: 400, fontSize: 11 }}>({count})</span>
            </button>
          );
        })}
      </div>

      {/* Bottom actions */}
      <div style={{ display: 'flex', gap: 12, marginTop: 28, marginBottom: 32, flexWrap: 'wrap' }}>
        <button className="btn btn-primary btn-lg" onClick={() => { setIndexCategory('Desktop'); setPage('index'); }}>
          {t(lang, 'startWizard')}
        </button>
        <button className="btn btn-secondary btn-lg" onClick={() => { setFilteredProducts(allProducts); setPage('products'); }}>
          {t(lang, 'browseAll')}
        </button>
      </div>
    </>
  );
}
