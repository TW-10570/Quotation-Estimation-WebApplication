'use client';
import { useState, useMemo } from 'react';
import Image from 'next/image';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/lib/i18n';
import { products as allProducts } from '@/data/products';
import { yen, getDiscountedPrice, getImgUrl, getDelivery } from '@/lib/utils';
import { Product } from '@/types';

const ALL_CATEGORIES = [...new Set(allProducts.map(p => p.category))];
const PRICE_RANGES = ['~¥50K', '¥50K~100K', '¥100K~200K', '¥200K~'];

export default function ProductsPage() {
  const {
    lang, filteredProducts, setFilteredProducts, setSelectedProduct, setPage,
    currentView, setCurrentView, addToCompare, compareItems, showToast,
  } = useAppStore();

  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [selectedPrices, setSelectedPrices] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('name');
  const [searchQ, setSearchQ] = useState('');

  function toggleCat(cat: string) {
    setSelectedCats(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  }

  function togglePrice(range: string) {
    setSelectedPrices(prev =>
      prev.includes(range) ? prev.filter(r => r !== range) : [...prev, range]
    );
  }

  function priceInRange(p: Product, range: string): boolean {
    const price = getDiscountedPrice(p);
    if (range === '~¥50K') return price < 50000;
    if (range === '¥50K~100K') return price >= 50000 && price < 100000;
    if (range === '¥100K~200K') return price >= 100000 && price < 200000;
    if (range === '¥200K~') return price >= 200000;
    return true;
  }

  const displayed = useMemo(() => {
    let list = [...filteredProducts];
    if (selectedCats.length > 0) list = list.filter(p => selectedCats.includes(p.category));
    if (selectedPrices.length > 0) list = list.filter(p => selectedPrices.some(r => priceInRange(p, r)));
    if (searchQ.trim()) {
      const q = searchQ.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        Object.values(p.specs).some(v => v.toLowerCase().includes(q))
      );
    }
    if (sortBy === 'price-asc') list.sort((a, b) => getDiscountedPrice(a) - getDiscountedPrice(b));
    else if (sortBy === 'price-desc') list.sort((a, b) => getDiscountedPrice(b) - getDiscountedPrice(a));
    else list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [filteredProducts, selectedCats, selectedPrices, sortBy, searchQ]);

  function handleProductClick(p: Product) {
    setSelectedProduct(p);
    setPage('specs');
  }

  function handleAddCompare(p: Product) {
    if (compareItems.length >= 3 && !compareItems.find(x => x.id === p.id)) {
      showToast(t(lang, 'compareMax'));
      return;
    }
    addToCompare(p);
    showToast(t(lang, 'compareAdded'));
  }

  function clearFilters() {
    setSelectedCats([]);
    setSelectedPrices([]);
    setSearchQ('');
    setFilteredProducts(allProducts);
  }

  return (
    <>
      <div className="page-hd">
        <div className="page-hd-row">
          <div>
            <div className="eyebrow">{t(lang, 'productsEyebrow')}</div>
            <h1>{t(lang, 'productsTitle')}</h1>
            <p>{t(lang, 'productsSub')}</p>
          </div>
        </div>
      </div>

      <div className="products-layout">
        {/* Sidebar */}
        <div className="card sidebar">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h2>{t(lang, 'filterTitle')}</h2>
            <button className="btn btn-ghost btn-sm" onClick={clearFilters}>{t(lang, 'filterClear')}</button>
          </div>

          {/* Category */}
          <div className="filter-section">
            <div className="filter-section-title">{t(lang, 'filterCategory')}</div>
            {ALL_CATEGORIES.map(cat => (
              <label key={cat} className="check-item">
                <input
                  type="checkbox"
                  checked={selectedCats.includes(cat)}
                  onChange={() => toggleCat(cat)}
                />
                <span>{cat} ({allProducts.filter(p => p.category === cat).length})</span>
              </label>
            ))}
          </div>

          {/* Price */}
          <div className="filter-section" style={{ marginTop: 10 }}>
            <div className="filter-section-title">{t(lang, 'filterPrice')}</div>
            {PRICE_RANGES.map(range => (
              <label key={range} className="check-item">
                <input
                  type="checkbox"
                  checked={selectedPrices.includes(range)}
                  onChange={() => togglePrice(range)}
                />
                <span>{range}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Products area */}
        <div>
          {/* Product header */}
          <div className="product-head">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, flexWrap: 'wrap' }}>
              <div className="product-count">{displayed.length} {t(lang, 'products')}</div>
              <input
                type="text"
                className="inp"
                placeholder={t(lang, 'searchPlaceholder')}
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                style={{ width: 220 }}
              />
              <select className="inp" value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ width: 160 }}>
                <option value="name">{t(lang, 'sortName')}</option>
                <option value="price-asc">{t(lang, 'sortPriceAsc')}</option>
                <option value="price-desc">{t(lang, 'sortPriceDesc')}</option>
              </select>
            </div>
            <div className="view-toggle">
              <button
                className={`vt-btn${currentView === 'grid' ? ' active' : ''}`}
                onClick={() => setCurrentView('grid')}
              >
                <svg viewBox="0 0 16 16"><rect x="1" y="1" width="6" height="6" rx="1" /><rect x="9" y="1" width="6" height="6" rx="1" /><rect x="1" y="9" width="6" height="6" rx="1" /><rect x="9" y="9" width="6" height="6" rx="1" /></svg>
                {t(lang, 'viewGrid')}
              </button>
              <button
                className={`vt-btn${currentView === 'list' ? ' active' : ''}`}
                onClick={() => setCurrentView('list')}
              >
                <svg viewBox="0 0 16 16"><line x1="1" y1="4" x2="15" y2="4" /><line x1="1" y1="8" x2="15" y2="8" /><line x1="1" y1="12" x2="15" y2="12" /></svg>
                {t(lang, 'viewList')}
              </button>
            </div>
          </div>

          {/* Grid view */}
          {currentView === 'grid' && (
            <div className="product-grid">
              {displayed.map(p => {
                const discounted = getDiscountedPrice(p);
                const delivery = getDelivery(p, lang);
                const imgUrl = getImgUrl(p.category, p.id);
                const specEntries = Object.entries(p.specs).slice(0, 3);
                return (
                  <div key={p.id} className="card product-card">
                    <div className="product-img">
                      <Image src={imgUrl} alt={p.name} width={160} height={120} style={{ objectFit: 'contain', width: '100%', height: '100%' }} unoptimized />
                      <div className="product-img-badge">
                        <span className="badge badge-red">{p.category}</span>
                      </div>
                    </div>
                    <div className="product-body">
                      <div className="product-name">{p.name}</div>
                      <div className="product-desc">{p.desc}</div>
                      <div className="product-specs">
                        {specEntries.map(([k, v]) => (
                          <span key={k} className="tag" title={`${k}: ${v}`}>{v.substring(0, 14)}</span>
                        ))}
                      </div>
                      <div className="stock-row">
                        <span className={`spill spill-${delivery.cls}`}>{delivery.stock}</span>
                        <span className={`spill spill-${delivery.cls}`}>{delivery.delivery}</span>
                      </div>
                      <div className="product-price-orig">{yen(p.price)}</div>
                      <div className="product-price">{yen(discounted)}</div>
                      <div className="product-price-note">{t(lang, 'taxIncluded')}</div>
                      <div className="product-actions">
                        <button className="btn btn-primary" onClick={() => handleProductClick(p)}>{t(lang, 'viewDetails')}</button>
                        <button className="btn btn-secondary" onClick={() => handleAddCompare(p)}>{t(lang, 'compare')}</button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* List view */}
          {currentView === 'list' && (
            <div className="product-list">
              {displayed.map(p => {
                const discounted = getDiscountedPrice(p);
                const delivery = getDelivery(p, lang);
                const imgUrl = getImgUrl(p.category, p.id);
                return (
                  <div key={p.id} className="card product-list-row">
                    <div className="plist-img">
                      <Image src={imgUrl} alt={p.name} width={130} height={100} style={{ objectFit: 'contain', width: '100%', height: '100%' }} unoptimized />
                    </div>
                    <div className="plist-body">
                      <span className="badge badge-red" style={{ marginBottom: 6 }}>{p.category}</span>
                      <h3>{p.name}</h3>
                      <div className="desc">{p.desc}</div>
                      <div className="plist-specs">
                        {Object.entries(p.specs).slice(0, 4).map(([k, v]) => (
                          <span key={k} className="tag">{v.substring(0, 18)}</span>
                        ))}
                      </div>
                      <div style={{ marginTop: 6, display: 'flex', gap: 6 }}>
                        <span className={`spill spill-${delivery.cls}`}>{delivery.stock}</span>
                        <span className={`spill spill-${delivery.cls}`}>{delivery.delivery}</span>
                      </div>
                    </div>
                    <div className="plist-actions">
                      <div className="product-price-orig">{yen(p.price)}</div>
                      <div className="product-price">{yen(discounted)}</div>
                      <button className="btn btn-primary btn-sm btn-full" style={{ marginTop: 8 }} onClick={() => handleProductClick(p)}>
                        {t(lang, 'viewDetails')}
                      </button>
                      <button className="btn btn-secondary btn-sm btn-full" onClick={() => handleAddCompare(p)}>
                        {t(lang, 'compare')}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {displayed.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--muted)' }}>
              <p style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{t(lang, 'noProducts')}</p>
              <button className="btn btn-secondary" onClick={clearFilters}>{t(lang, 'filterClear')}</button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
