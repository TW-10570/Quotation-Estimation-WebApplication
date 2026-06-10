'use client';
import { useState, useMemo } from 'react';
import Image from 'next/image';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/lib/i18n';
import { products as allProducts } from '@/data/products';
import { yen, getDiscountedPrice, getImgUrl, getCpuGroup, getGpuGroup, getDelivery } from '@/lib/utils';

const CPU_GROUPS = ['Core i9', 'Core i7', 'Core i5', 'Core i3', 'Ryzen 9', 'Ryzen 7', 'Ryzen 5', 'Other'];
const GPU_GROUPS = ['RTX 4090/4080', 'RTX 4070/4060', 'RTX 3080/3070', 'RX 7900/7800', 'GTX/RX 6000', 'Integrated', 'None/N/A'];

export default function IndexPage() {
  const { lang, setPage, setSelectedProduct, setFilteredProducts, addToCompare, showToast, compareItems } = useAppStore();
  const [selectedCat, setSelectedCat] = useState<'Desktop' | 'Laptop'>('Desktop');
  const [selectedCpuGroup, setSelectedCpuGroup] = useState<string | null>(null);
  const [selectedGpuGroup, setSelectedGpuGroup] = useState<string | null>(null);
  const [panelProducts, setPanelProducts] = useState(allProducts.filter(p => p.category === 'Desktop'));
  const [showPanel, setShowPanel] = useState(false);
  const [searchQ, setSearchQ] = useState('');

  const pcProducts = useMemo(() =>
    allProducts.filter(p => p.category === selectedCat),
    [selectedCat]
  );

  function getCellProducts(cpu: string, gpu: string) {
    return pcProducts.filter(p => getCpuGroup(p) === cpu && getGpuGroup(p, lang) === gpu);
  }

  function handleCellClick(cpu: string, gpu: string) {
    const prods = getCellProducts(cpu, gpu);
    if (prods.length === 0) return;
    setPanelProducts(prods);
    setShowPanel(true);
  }

  function handleProductClick(p: typeof allProducts[0]) {
    setSelectedProduct(p);
    setFilteredProducts(allProducts.filter(c => c.category === p.category));
    setPage('specs');
  }

  function handleAddCompare(p: typeof allProducts[0]) {
    if (compareItems.length >= 3 && !compareItems.find(x => x.id === p.id)) {
      showToast(t(lang, 'compareMax'));
      return;
    }
    addToCompare(p);
    showToast(t(lang, 'compareAdded'));
  }

  const searchResults = useMemo(() => {
    if (!searchQ.trim()) return [];
    const q = searchQ.toLowerCase();
    return allProducts.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      Object.values(p.specs).some(v => v.toLowerCase().includes(q))
    ).slice(0, 8);
  }, [searchQ]);

  return (
    <>
      <div className="page-hd">
        <div className="page-hd-row">
          <div>
            <div className="eyebrow">{t(lang, 'indexEyebrow')}</div>
            <h1>{t(lang, 'indexTitle')}</h1>
            <p>{t(lang, 'indexSub')}</p>
          </div>
          <button className="btn btn-secondary" onClick={() => { setFilteredProducts(allProducts); setPage('products'); }}>
            {t(lang, 'browseAll')}
          </button>
        </div>
      </div>

      <div className="index-layout">
        {/* Sidebar */}
        <div className="card sidebar">
          <h2 style={{ marginBottom: 12 }}>{t(lang, 'filterTitle')}</h2>
          {/* Category */}
          <div className="filter-section">
            <div className="filter-section-title">{t(lang, 'filterCategory')}</div>
            {(['Desktop', 'Laptop'] as const).map(cat => (
              <label key={cat} className="check-item">
                <input
                  type="radio"
                  name="cat"
                  checked={selectedCat === cat}
                  onChange={() => { setSelectedCat(cat); setShowPanel(false); }}
                />
                <span>{t(lang, `cat${cat}`)}</span>
              </label>
            ))}
          </div>
          {/* CPU filter */}
          <div className="filter-section" style={{ marginTop: 10 }}>
            <div className="filter-section-title">{t(lang, 'filterCpu')}</div>
            {CPU_GROUPS.map(g => (
              <label key={g} className="check-item">
                <input
                  type="radio"
                  name="cpuGroup"
                  checked={selectedCpuGroup === g}
                  onChange={() => setSelectedCpuGroup(selectedCpuGroup === g ? null : g)}
                />
                <span>{g}</span>
              </label>
            ))}
          </div>
          {/* GPU filter */}
          <div className="filter-section" style={{ marginTop: 10 }}>
            <div className="filter-section-title">{t(lang, 'filterGpu')}</div>
            {GPU_GROUPS.map(g => (
              <label key={g} className="check-item">
                <input
                  type="radio"
                  name="gpuGroup"
                  checked={selectedGpuGroup === g}
                  onChange={() => setSelectedGpuGroup(selectedGpuGroup === g ? null : g)}
                />
                <span>{g}</span>
              </label>
            ))}
          </div>
          {/* All products link */}
          <button
            className="btn btn-ghost btn-sm btn-full"
            style={{ marginTop: 14 }}
            onClick={() => { setFilteredProducts(pcProducts); setPage('products'); }}
          >
            {t(lang, 'viewAllInCategory')} →
          </button>
        </div>

        {/* Matrix + result panel */}
        <div className="matrix-stack">
          {/* Direct search */}
          <div className="card direct-search-card">
            <div style={{ display: 'flex', gap: 10 }}>
              <input
                type="text"
                className="inp"
                placeholder={t(lang, 'searchPlaceholder')}
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                style={{ flex: 1 }}
              />
              <button className="btn btn-primary" onClick={() => {
                if (searchResults.length > 0) {
                  setFilteredProducts(searchResults);
                  setPage('products');
                }
              }}>
                {t(lang, 'searchBtn')}
              </button>
            </div>
            {searchResults.length > 0 && (
              <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
                {searchResults.map(p => (
                  <button
                    key={p.id}
                    className="btn btn-ghost btn-sm"
                    style={{ justifyContent: 'flex-start', gap: 8 }}
                    onClick={() => handleProductClick(p)}
                  >
                    <span style={{ fontSize: 12 }}>{p.icon}</span>
                    <span style={{ flex: 1, textAlign: 'left', fontSize: 12 }}>{p.name}</span>
                    <span style={{ color: 'var(--red)', fontWeight: 700, fontSize: 12 }}>{yen(getDiscountedPrice(p))}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Matrix */}
          <div className="matrix-card">
            <div className="matrix-card-hd">
              <div>
                <div className="matrix-title">{t(lang, 'matrixTitle')} — {t(lang, `cat${selectedCat}`)}</div>
                <div className="matrix-sub">{t(lang, 'matrixSub')}</div>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <span className="badge badge-red">{pcProducts.length} {t(lang, 'products')}</span>
              </div>
            </div>
            <div className="matrix-wrap">
              <table className="matrix-table">
                <thead>
                  <tr>
                    <th>{t(lang, 'matrixCpuLabel')} \ {t(lang, 'matrixGpuLabel')}</th>
                    {GPU_GROUPS.map(g => <th key={g}>{g}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {CPU_GROUPS.map(cpu => {
                    const rowHasProducts = GPU_GROUPS.some(gpu => getCellProducts(cpu, gpu).length > 0);
                    if (!rowHasProducts) return null;
                    return (
                      <tr key={cpu}>
                        <td className="matrix-row-head">{cpu}</td>
                        {GPU_GROUPS.map(gpu => {
                          const prods = getCellProducts(cpu, gpu);
                          const filtered = selectedCpuGroup && selectedGpuGroup
                            ? (cpu === selectedCpuGroup && gpu === selectedGpuGroup ? prods : [])
                            : selectedCpuGroup
                            ? (cpu === selectedCpuGroup ? prods : [])
                            : selectedGpuGroup
                            ? (gpu === selectedGpuGroup ? prods : [])
                            : prods;
                          return (
                            <td key={gpu}>
                              {filtered.map(p => (
                                <div
                                  key={p.id}
                                  className="matrix-product"
                                  onClick={() => handleCellClick(cpu, gpu)}
                                >
                                  <b>{p.name.substring(0, 22)}</b>
                                  <span>{yen(getDiscountedPrice(p))}</span>
                                </div>
                              ))}
                              {filtered.length === 0 && prods.length === 0 && (
                                <div className="matrix-empty">—</div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Result panel */}
          {showPanel && (
            <div className="index-result-panel">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <h3>{t(lang, 'matchingProducts')} ({panelProducts.length})</h3>
                <button className="btn btn-ghost btn-sm" onClick={() => setShowPanel(false)}>✕</button>
              </div>
              <div className="product-grid">
                {panelProducts.map(p => {
                  const discounted = getDiscountedPrice(p);
                  const delivery = getDelivery(p, lang);
                  const imgUrl = getImgUrl(p.category, p.id);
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
                        <div className="stock-row">
                          <span className={`spill spill-${delivery.cls}`}>{delivery.stock}</span>
                          <span className={`spill spill-${delivery.cls}`}>{delivery.delivery}</span>
                        </div>
                        <div className="product-price-orig">{yen(p.price)}</div>
                        <div className="product-price">{yen(discounted)}</div>
                        <div className="product-actions">
                          <button className="btn btn-primary" onClick={() => handleProductClick(p)}>
                            {t(lang, 'viewDetails')}
                          </button>
                          <button className="btn btn-secondary" onClick={() => handleAddCompare(p)}>
                            {t(lang, 'compare')}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
