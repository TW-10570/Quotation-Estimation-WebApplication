'use client';
import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/lib/i18n';
import { products as allProducts } from '@/data/products';
import { yen, getDiscountedPrice } from '@/lib/utils';

const CATEGORIES = [
  { key: 'Desktop', icon: '🖥️', descKey: 'catDesktopDesc' },
  { key: 'Laptop', icon: '💻', descKey: 'catLaptopDesc' },
  { key: 'Storage', icon: '💾', descKey: 'catStorageDesc' },
  { key: 'Memory', icon: '🧠', descKey: 'catMemoryDesc' },
  { key: 'CPU', icon: '⚡', descKey: 'catCpuDesc' },
  { key: 'Motherboard', icon: '🔧', descKey: 'catMbDesc' },
  { key: 'Monitor', icon: '🖥', descKey: 'catMonitorDesc' },
  { key: 'Network', icon: '📡', descKey: 'catNetworkDesc' },
  { key: 'Accessory', icon: '🖱️', descKey: 'catAccessoryDesc' },
];

export default function DashboardPage() {
  const { lang, cart, setPage, setFilteredProducts, setIndexCategory } = useAppStore();
  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState(allProducts.slice(0, 0));
  const [searched, setSearched] = useState(false);

  const cartTotal = cart.reduce((s, i) => s + i.amount, 0);
  const cartItems = cart.reduce((s, i) => s + i.qty, 0);

  function doSearch() {
    if (!search.trim()) return;
    const q = search.toLowerCase();
    const results = allProducts.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      Object.values(p.specs).some(v => v.toLowerCase().includes(q))
    );
    setSearchResults(results);
    setSearched(true);
    setFilteredProducts(results);
    setPage('products');
  }

  function handleCategoryClick(cat: string) {
    const filtered = allProducts.filter(p => p.category === cat);
    setFilteredProducts(filtered);
    setIndexCategory(cat);
    setPage('products');
  }

  const totalProducts = allProducts.length;
  const categories = [...new Set(allProducts.map(p => p.category))].length;
  const inStock = allProducts.filter(p => {
    const s = p.specs['在庫'] || p.specs['Stock'] || '';
    return s.includes('在庫あり') || s.includes('In Stock');
  }).length;

  return (
    <>
      {/* Page header */}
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
              <div className="cb-sub">
                {cartItems} {t(lang, 'cartPersistItems')} · {yen(cartTotal)}
              </div>
            </div>
          </div>
          <div className="cb-actions">
            <button className="btn btn-secondary btn-sm" onClick={() => setPage('cart')}>
              {t(lang, 'viewCart')}
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => setPage('cart')}>
              {t(lang, 'createQuotation')}
            </button>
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
        <div className="search-grid" style={{ marginTop: 14, gap: 10 }}>
          {['Desktop', 'Laptop', 'Storage'].map(cat => {
            const count = allProducts.filter(p => p.category === cat).length;
            return (
              <button
                key={cat}
                className="btn btn-secondary"
                style={{ justifyContent: 'flex-start', gap: 8, fontSize: 13, padding: '10px 14px' }}
                onClick={() => handleCategoryClick(cat)}
              >
                {cat === 'Desktop' ? '🖥️' : cat === 'Laptop' ? '💻' : '💾'} {t(lang, `cat${cat}`)} ({count})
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
          <div className="kpi-val">{categories}</div>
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

      {/* Category grid */}
      <div style={{ marginTop: 28, marginBottom: 8 }}>
        <div className="eyebrow">{t(lang, 'browseByCategoryEyebrow')}</div>
        <h2>{t(lang, 'browseByCategoryTitle')}</h2>
      </div>
      <div className="visual-choice-grid" style={{ marginTop: 16 }}>
        {CATEGORIES.slice(0, 6).map(cat => {
          const count = allProducts.filter(p => p.category === cat.key).length;
          return (
            <button
              key={cat.key}
              className="visual-choice"
              onClick={() => handleCategoryClick(cat.key)}
            >
              <div className="vc-icon">{cat.icon}</div>
              <div>
                <div className="vc-title">{t(lang, `cat${cat.key}`)}</div>
                <div className="vc-sub">{t(lang, cat.descKey)}</div>
                <div className="vc-count">{count} {t(lang, 'products')}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom actions */}
      <div style={{ display: 'flex', gap: 12, marginTop: 28, marginBottom: 32, flexWrap: 'wrap' }}>
        <button className="btn btn-primary btn-lg" onClick={() => setPage('index')}>
          {t(lang, 'startWizard')}
        </button>
        <button className="btn btn-secondary btn-lg" onClick={() => { setFilteredProducts(allProducts); setPage('products'); }}>
          {t(lang, 'browseAll')}
        </button>
      </div>
    </>
  );
}
