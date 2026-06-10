'use client';
import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/lib/i18n';
import { products as allProducts } from '@/data/products';
import { yen, getDiscountedPrice, getImgUrl, getCpuGroup, getGpuGroup, getDelivery } from '@/lib/utils';
import { Product } from '@/types';
import ProductDetailModal from '@/components/modals/ProductDetailModal';

const MATRIX_CATS = ['Desktop', 'Laptop', 'Server'];

const CPU_GROUPS = [
  'Core i9 / Ultra 9',
  'Core i7 / Ultra 7',
  'Core i5 / Ultra 5',
  'Core i3',
  'Ryzen AI / 9',
  'Ryzen 7',
  'Ryzen 5',
  'Other CPU',
];

const CHASSIS_ORDER: Record<string, string[]> = {
  Desktop: ['Tower', 'Slim', 'Compact'],
  Laptop: ['Notebook'],
  Server: ['Server'],
};

const CHASSIS_ICONS: Record<string, string> = {
  Tower: '🖥️', Slim: '🖥️', Compact: '🖥️', Notebook: '💻', Server: '🗄️',
};

function getChassis(p: Product): string {
  const n = (p.name || '').toLowerCase();
  const d = (p.desc || '').toLowerCase();
  if (p.category === 'Laptop') return 'Notebook';
  if (p.category === 'Server') return 'Server';
  if (n.includes('cps') || d.includes('スリム型')) return 'Slim';
  if (n.includes('ck7') || d.includes('コンパクト')) return 'Compact';
  return 'Tower';
}

// ─── filter helpers ────────────────────────────────────────────────────────────

function getSeries(p: Product): string {
  if (p.name.includes('GALLERIA')) return 'GALLERIA';
  if (p.name.includes('THIRDWAVE')) return 'THIRDWAVE';
  if (p.name.includes('LIMIT') || p.name.includes('Limit')) return 'LIMIT';
  return 'Other';
}

function getCpuBrand(p: Product): string {
  const cpu = p.specs['CPU'] || '';
  if (cpu.includes('AMD') || cpu.includes('Ryzen')) return 'AMD';
  if (cpu.includes('インテル') || cpu.includes('Intel') || cpu.includes('Core')) return 'Intel';
  return 'Other';
}

function getMemoryCap(p: Product): string {
  const mem = (p.specs['メモリ'] || '').toLowerCase();
  if (mem.includes('128gb')) return '128GB';
  if (mem.includes('64gb'))  return '64GB';
  if (mem.includes('32gb'))  return '32GB';
  if (mem.includes('16gb'))  return '16GB';
  if (mem.includes('8gb'))   return '8GB';
  return '';
}

function getSsdCap(p: Product): string {
  const ssd = (p.specs['SSD'] || p.specs['ストレージ容量'] || '').toLowerCase();
  if (ssd.includes('4tb'))   return '4TB';
  if (ssd.includes('2tb'))   return '2TB';
  if (ssd.includes('1tb'))   return '1TB';
  if (ssd.includes('512gb') || ssd.includes('500gb')) return '500GB / 512GB';
  if (ssd.includes('256gb')) return '256GB';
  return '';
}

function getDisplaySize(p: Product): string {
  const disp = p.specs['ディスプレイ'] || '';
  if (disp.includes('14インチ') || disp.includes('14 inch') || disp.includes('14"')) return '14"';
  if (disp.includes('15.6') || disp.includes('16インチ') || disp.includes('16"')) return '15.6" / 16"';
  if (disp.includes('17')) return '17"+';
  return '';
}

function getWifi(p: Product): string {
  const w = (p.specs['無線LAN'] || '').toLowerCase();
  if (w.includes('wi-fi 7') || w.includes('wifi 7')) return 'Wi-Fi 7';
  if (w.includes('6e')) return 'Wi-Fi 6E';
  if (w.includes('6'))  return 'Wi-Fi 6';
  if (w === '' || w.includes('なし') || w.includes('none')) return 'None';
  return 'Other';
}

function getOs(p: Product): string {
  const os = p.specs['OS'] || '';
  if (os.includes('Pro'))     return 'Windows 11 Pro';
  if (os.includes('Home'))    return 'Windows 11 Home';
  if (os.includes('Windows')) return 'Windows';
  return os || 'Other';
}

function getStockStatus(p: Product): string {
  const s = p.specs['在庫'] || '';
  if (s.includes('翌日出荷')) return 'ships_next';
  if (s.includes('在庫なし') || s.includes('販売終了')) return 'unavailable';
  return 'available';
}

function getPriceBracket(p: Product): string {
  const price = getDiscountedPrice(p);
  if (price < 100000) return 'u100k';
  if (price < 150000) return 'u150k';
  if (price < 250000) return 'u250k';
  return 'over250k';
}

type FilterMap = Record<string, Set<string>>;
type SelectedCell = { chassis: string; cpu: string; gpu: string };

function emptyFilters(): FilterMap {
  return {
    series: new Set(), cpuBrand: new Set(), cpuGrade: new Set(),
    gpu: new Set(), memory: new Set(), ssd: new Set(),
    display: new Set(), wifi: new Set(), os: new Set(),
    stock: new Set(), price: new Set(),
  };
}

// ─── main component ────────────────────────────────────────────────────────────

export default function IndexPage() {
  const {
    lang, indexCategory, setIndexCategory,
    setPage, setFilteredProducts,
    addToCompare, showToast, compareItems,
  } = useAppStore();

  const GPU_GROUPS = useMemo(() =>
    lang === 'ja'
      ? ['RTX 5080', 'RTX 5070', 'RTX 5060 Ti', 'RTX 5060', 'RTX 5050', 'RTX 3050', 'Radeon RX', '内蔵GPU', 'その他GPU']
      : ['RTX 5080', 'RTX 5070', 'RTX 5060 Ti', 'RTX 5060', 'RTX 5050', 'RTX 3050', 'Radeon RX', 'Integrated', 'Other GPU'],
    [lang]
  );

  const activeCat = MATRIX_CATS.includes(indexCategory) ? indexCategory : 'Desktop';
  const isLaptop  = activeCat === 'Laptop';

  const [filters, setFilters]           = useState<FilterMap>(emptyFilters());
  const [selectedCell, setSelectedCell] = useState<SelectedCell | null>(null);
  const [viewMode, setViewMode]         = useState<'grid' | 'list'>('grid');
  const [searchQ, setSearchQ]           = useState('');
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [openSections, setOpenSections] = useState<Set<string>>(
    new Set(['series', 'cpuGrade', 'gpu', 'memory', 'ssd', 'stock', 'price'])
  );

  useEffect(() => {
    setFilters(emptyFilters());
    setSelectedCell(null);
    setSearchQ('');
  }, [activeCat]);

  const catProducts = useMemo(
    () => allProducts.filter(p => p.category === activeCat),
    [activeCat]
  );

  const filteredCatProducts = useMemo(() => {
    return catProducts.filter(p => {
      const check = (set: Set<string>, val: string) => set.size === 0 || set.has(val);
      return (
        check(filters.series,   getSeries(p)) &&
        check(filters.cpuBrand, getCpuBrand(p)) &&
        check(filters.cpuGrade, getCpuGroup(p)) &&
        check(filters.gpu,      getGpuGroup(p, lang)) &&
        check(filters.memory,   getMemoryCap(p)) &&
        check(filters.ssd,      getSsdCap(p)) &&
        (isLaptop ? check(filters.display, getDisplaySize(p)) : true) &&
        check(filters.wifi,     getWifi(p)) &&
        check(filters.os,       getOs(p)) &&
        check(filters.stock,    getStockStatus(p)) &&
        check(filters.price,    getPriceBracket(p))
      );
    });
  }, [catProducts, filters, lang, isLaptop]);

  const activeFilterCount = Object.values(filters).reduce((n, s) => n + s.size, 0);

  function toggleFilter(key: string, value: string) {
    setFilters(prev => {
      const next = { ...prev, [key]: new Set(prev[key]) };
      next[key].has(value) ? next[key].delete(value) : next[key].add(value);
      return next;
    });
  }

  function clearFilters() { setFilters(emptyFilters()); }

  function toggleSection(key: string) {
    setOpenSections(prev => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  }

  function unique<T>(arr: T[]): T[] { return [...new Set(arr)].filter(Boolean) as T[]; }

  const opts = useMemo(() => ({
    series:   unique(catProducts.map(getSeries)),
    cpuBrand: unique(catProducts.map(getCpuBrand)),
    cpuGrade: unique(catProducts.map(getCpuGroup)),
    gpu:      unique(catProducts.map(p => getGpuGroup(p, lang))),
    memory:   ['8GB','16GB','32GB','64GB','128GB'].filter(v => catProducts.some(p => getMemoryCap(p) === v)),
    ssd:      ['256GB','500GB / 512GB','1TB','2TB','4TB'].filter(v => catProducts.some(p => getSsdCap(p) === v)),
    display:  unique(catProducts.map(getDisplaySize)),
    wifi:     unique(catProducts.map(getWifi)),
    os:       unique(catProducts.map(getOs)),
  }), [catProducts, lang]);

  const priceBrackets = [
    { key: 'u100k',    label: lang === 'ja' ? '¥10万未満'   : 'Under ¥100K' },
    { key: 'u150k',    label: lang === 'ja' ? '¥10万〜15万' : '¥100K – ¥150K' },
    { key: 'u250k',    label: lang === 'ja' ? '¥15万〜25万' : '¥150K – ¥250K' },
    { key: 'over250k', label: lang === 'ja' ? '¥25万以上'   : '¥250K+' },
  ].filter(b => catProducts.some(p => getPriceBracket(p) === b.key));

  const stockOpts = [
    { key: 'ships_next',  label: lang === 'ja' ? '翌日出荷' : 'Ships next day' },
    { key: 'unavailable', label: lang === 'ja' ? '在庫なし / 販売終了' : 'Out of stock / Discontinued' },
    { key: 'available',   label: lang === 'ja' ? '在庫あり' : 'In Stock' },
  ].filter(o => catProducts.some(p => getStockStatus(p) === o.key));

  const wifiLabels: Record<string, string> = {
    'Wi-Fi 7':  lang === 'ja' ? 'Wi-Fi 7 対応' : 'Wi-Fi 7',
    'Wi-Fi 6E': lang === 'ja' ? 'Wi-Fi 6E 対応' : 'Wi-Fi 6E',
    'Wi-Fi 6':  lang === 'ja' ? 'Wi-Fi 6 対応' : 'Wi-Fi 6',
    'None':     lang === 'ja' ? '無線LAN なし' : 'No Wi-Fi',
    'Other':    lang === 'ja' ? 'その他' : 'Other',
  };

  const selectedCellProducts = useMemo(() => {
    if (!selectedCell) return [];
    return filteredCatProducts.filter(p =>
      getChassis(p) === selectedCell.chassis &&
      getCpuGroup(p) === selectedCell.cpu &&
      getGpuGroup(p, lang) === selectedCell.gpu
    );
  }, [selectedCell, filteredCatProducts, lang]);

  const selectedCellTotal = useMemo(() => {
    if (!selectedCell) return 0;
    return catProducts.filter(p =>
      getChassis(p) === selectedCell.chassis &&
      getCpuGroup(p) === selectedCell.cpu &&
      getGpuGroup(p, lang) === selectedCell.gpu
    ).length;
  }, [selectedCell, catProducts, lang]);

  function handleCellSelect(chassis: string, cpu: string, gpu: string) {
    setSelectedCell(prev =>
      prev && prev.chassis === chassis && prev.cpu === cpu && prev.gpu === gpu
        ? null
        : { chassis, cpu, gpu }
    );
  }

  function handleProductClick(p: Product) { setModalProduct(p); }

  function handleAddCompare(p: Product) {
    if (compareItems.length >= 3 && !compareItems.find(x => x.id === p.id)) {
      showToast(t(lang, 'compareMax')); return;
    }
    addToCompare(p);
    showToast(t(lang, 'compareAdded'));
  }

  function handleCatChange(cat: string) {
    setIndexCategory(cat);
    setFilteredProducts(allProducts.filter(p => p.category === cat));
  }

  const searchResults = useMemo(() => {
    if (!searchQ.trim()) return [];
    const q = searchQ.toLowerCase();
    return filteredCatProducts.filter(p =>
      p.name.toLowerCase().includes(q) ||
      Object.values(p.specs).some(v => v.toLowerCase().includes(q))
    ).slice(0, 8);
  }, [searchQ, filteredCatProducts]);

  const catLabel = (cat: string) =>
    cat === 'Desktop' ? t(lang, 'catDesktop')
    : cat === 'Laptop' ? t(lang, 'catLaptop')
    : lang === 'ja' ? 'サーバー' : 'Server';

  const chassisLabel = (ch: string) =>
    lang === 'ja'
      ? ({ Tower: 'タワー型', Slim: 'スリム型', Compact: 'コンパクト型', Notebook: 'ノートPC', Server: 'サーバー' } as Record<string,string>)[ch] || ch
      : ch;

  // ── FilterSection (inline function — reads filter state via closure) ─────────
  function FilterSection({ fkey, title, items, labelFn }: {
    fkey: string; title: string; items: string[]; labelFn?: (v: string) => string;
  }) {
    if (items.length === 0) return null;
    const open = openSections.has(fkey);
    return (
      <div className="filter-section" style={{ marginTop: 10 }}>
        <button
          className="filter-section-title"
          style={{ width: '100%', background: 'none', border: 0, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', padding: 0 }}
          onClick={() => toggleSection(fkey)}
        >
          <span>{title}</span>
          <span style={{ color: 'var(--muted)', fontSize: 12 }}>{open ? '▲' : '▼'}</span>
        </button>
        {open && items.map(v => {
          const label  = labelFn ? labelFn(v) : v;
          const active = filters[fkey]?.has(v);
          const count  = catProducts.filter(p => {
            if (fkey === 'series')   return getSeries(p) === v;
            if (fkey === 'cpuBrand') return getCpuBrand(p) === v;
            if (fkey === 'cpuGrade') return getCpuGroup(p) === v;
            if (fkey === 'gpu')      return getGpuGroup(p, lang) === v;
            if (fkey === 'memory')   return getMemoryCap(p) === v;
            if (fkey === 'ssd')      return getSsdCap(p) === v;
            if (fkey === 'display')  return getDisplaySize(p) === v;
            if (fkey === 'wifi')     return getWifi(p) === v;
            if (fkey === 'os')       return getOs(p) === v;
            if (fkey === 'stock')    return getStockStatus(p) === v;
            if (fkey === 'price')    return getPriceBracket(p) === v;
            return false;
          }).length;
          return (
            <label key={v} className="check-item" style={{ opacity: count === 0 ? 0.4 : 1 }}>
              <input type="checkbox" checked={!!active} onChange={() => toggleFilter(fkey, v)} style={{ accentColor: 'var(--red)' }} />
              <span style={{ flex: 1 }}>{label}</span>
              <span style={{ fontSize: 11, color: 'var(--subtle)', marginLeft: 4 }}>({count})</span>
            </label>
          );
        })}
      </div>
    );
  }

  const chassisTypes = (CHASSIS_ORDER[activeCat] || ['Tower']).filter(ch =>
    catProducts.some(p => getChassis(p) === ch)
  );

  return (
    <>
      {/* ── Page header ── */}
      <div className="page-hd">
        <div className="page-hd-row">
          <div>
            <div className="eyebrow">{t(lang, 'indexEyebrow')}</div>
            <h1>{t(lang, 'indexTitle')} — {catLabel(activeCat)}</h1>
            <p>{t(lang, 'indexSub')}</p>
          </div>
          <button
            className="btn btn-secondary"
            onClick={() => { setFilteredProducts(filteredCatProducts); setPage('products'); }}
          >
            {t(lang, 'viewAllInCategory')} ({filteredCatProducts.length}) →
          </button>
        </div>
      </div>

      {/* ── 3-column layout ── */}
      <div className="index-layout-v3">

        {/* ─────────── COLUMN 1: Sidebar ─────────── */}
        <div className="card sidebar" style={{ padding: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h2 style={{ fontSize: 15, margin: 0 }}>{t(lang, 'filterTitle')}</h2>
            {activeFilterCount > 0 && (
              <button className="btn btn-ghost btn-sm" style={{ fontSize: 11, padding: '4px 8px' }} onClick={clearFilters}>
                {lang === 'ja' ? 'クリア' : 'Clear'} ({activeFilterCount})
              </button>
            )}
          </div>

          {activeFilterCount > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 10 }}>
              {Object.entries(filters).flatMap(([key, set]) =>
                [...set].map(val => (
                  <button
                    key={`${key}:${val}`}
                    onClick={() => toggleFilter(key, val)}
                    style={{
                      background: 'var(--red-light)', color: 'var(--red)',
                      border: '1px solid var(--red-mid)', borderRadius: 999,
                      fontSize: 10, fontWeight: 600, padding: '2px 8px', cursor: 'pointer',
                    }}
                  >
                    {val} ✕
                  </button>
                ))
              )}
            </div>
          )}

          <div className="filter-section">
            <div className="filter-section-title">{t(lang, 'filterCategory')}</div>
            {MATRIX_CATS.map(cat => (
              <label key={cat} className="check-item">
                <input type="radio" name="matrixCat" checked={activeCat === cat} onChange={() => handleCatChange(cat)} />
                <span style={{ flex: 1 }}>{catLabel(cat)}</span>
                <span style={{ fontSize: 11, color: 'var(--subtle)' }}>({allProducts.filter(p => p.category === cat).length})</span>
              </label>
            ))}
          </div>

          <FilterSection fkey="series"   title={lang === 'ja' ? 'シリーズ' : 'Series'}          items={opts.series} />
          <FilterSection fkey="cpuBrand" title={lang === 'ja' ? 'CPUブランド' : 'CPU Brand'}     items={opts.cpuBrand} />
          <FilterSection fkey="cpuGrade" title={lang === 'ja' ? 'CPUグレード' : 'CPU Grade'}     items={opts.cpuGrade} />
          <FilterSection fkey="gpu"      title={lang === 'ja' ? 'グラフィック (GPU)' : 'Graphics (GPU)'} items={opts.gpu} />
          <FilterSection fkey="memory"   title={lang === 'ja' ? 'メモリ容量' : 'Memory Capacity'} items={opts.memory} />
          <FilterSection fkey="ssd"      title={lang === 'ja' ? 'SSD容量' : 'SSD Capacity'}      items={opts.ssd} />
          {isLaptop && (
            <FilterSection fkey="display" title={lang === 'ja' ? '画面サイズ' : 'Screen Size'} items={opts.display.filter(Boolean)} />
          )}
          <FilterSection fkey="wifi"  title={lang === 'ja' ? '無線LAN' : 'Wi-Fi'}                items={opts.wifi.filter(Boolean)} labelFn={v => wifiLabels[v] || v} />
          <FilterSection fkey="os"    title={lang === 'ja' ? 'OS' : 'Operating System'}           items={opts.os.filter(Boolean)} />
          <FilterSection fkey="stock" title={lang === 'ja' ? '在庫 / 出荷' : 'Stock / Shipping'} items={stockOpts.map(o => o.key)} labelFn={v => stockOpts.find(o => o.key === v)?.label || v} />
          <FilterSection fkey="price" title={lang === 'ja' ? '価格帯 (税込)' : 'Price Range (incl. tax)'} items={priceBrackets.map(b => b.key)} labelFn={v => priceBrackets.find(b => b.key === v)?.label || v} />

          <button
            className="btn btn-ghost btn-sm btn-full"
            style={{ marginTop: 14 }}
            onClick={() => { setFilteredProducts(filteredCatProducts); setPage('products'); }}
          >
            {t(lang, 'viewAllInCategory')} →
          </button>
        </div>

        {/* ─────────── COLUMN 2: Chassis matrices ─────────── */}
        <div className="chassis-matrices-col">

          {/* Direct search */}
          <div className="card direct-search-card">
            <div style={{ display: 'flex', gap: 10 }}>
              <input
                type="text"
                className="inp"
                placeholder={`${t(lang, 'searchPlaceholder')} (${catLabel(activeCat)})`}
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                style={{ flex: 1 }}
              />
              <button className="btn btn-primary" onClick={() => {
                if (searchResults.length > 0) { setFilteredProducts(searchResults); setPage('products'); }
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
                    onClick={() => setModalProduct(p)}
                  >
                    <span style={{ fontSize: 12 }}>{p.icon}</span>
                    <span style={{ flex: 1, textAlign: 'left', fontSize: 12 }}>{p.name}</span>
                    <span style={{ color: 'var(--red)', fontWeight: 700, fontSize: 12 }}>{yen(getDiscountedPrice(p))}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Empty state */}
          {chassisTypes.length === 0 && (
            <div className="chassis-section" style={{ padding: '48px 24px', textAlign: 'center', color: 'var(--muted)', fontSize: 14 }}>
              {lang === 'ja' ? 'このカテゴリに製品がまだ登録されていません。' : 'No products in this category yet.'}
            </div>
          )}

          {/* One matrix section per chassis type */}
          {chassisTypes.map(chassis => {
            const chassisAllProds      = catProducts.filter(p => getChassis(p) === chassis);
            const chassisFilteredProds = filteredCatProducts.filter(p => getChassis(p) === chassis);
            const cpuRows = CPU_GROUPS.filter(cpu =>
              chassisAllProds.some(p => getCpuGroup(p) === cpu)
            );
            const gpuCols = GPU_GROUPS.filter(gpu =>
              chassisAllProds.some(p => getGpuGroup(p, lang) === gpu)
            );

            return (
              <div key={chassis} className="chassis-section">
                {/* Header */}
                <div className="chassis-section-hd">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 18 }}>{CHASSIS_ICONS[chassis] || '🖥️'}</span>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: '#fff', letterSpacing: '-.1px' }}>
                        {chassisLabel(chassis)}
                      </div>
                      <div style={{ fontSize: 10.5, color: '#94A3B8', marginTop: 1 }}>
                        {lang === 'ja' ? 'CPU × GPU マトリクス' : 'CPU × GPU Matrix'}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                    {activeFilterCount > 0 && (
                      <span className="badge badge-amber">
                        {chassisFilteredProds.length} / {chassisAllProds.length} {t(lang, 'products')}
                      </span>
                    )}
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: 4,
                      background: 'rgba(204,0,17,.22)', color: '#FCA5A5',
                      borderRadius: 999, padding: '3px 9px', fontSize: 11, fontWeight: 600,
                    }}>
                      {chassisAllProds.length} {t(lang, 'products')}
                    </span>
                  </div>
                </div>

                {/* Matrix table */}
                <div className="matrix-wrap" style={{ maxHeight: 'none', overflowX: 'auto', overflowY: 'visible' }}>
                  <table className="matrix-table">
                    <thead>
                      <tr>
                        <th style={{ minWidth: 120 }}>
                          {t(lang, 'matrixCpuLabel')} \ {t(lang, 'matrixGpuLabel')}
                        </th>
                        {gpuCols.map(g => <th key={g}>{g}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {cpuRows.map(cpu => (
                        <tr key={cpu}>
                          <td className="matrix-row-head">{cpu}</td>
                          {gpuCols.map(gpu => {
                            const visible  = chassisFilteredProds.filter(p => getCpuGroup(p) === cpu && getGpuGroup(p, lang) === gpu);
                            const totalAll = chassisAllProds.filter(p => getCpuGroup(p) === cpu && getGpuGroup(p, lang) === gpu).length;
                            const isSelected = !!(selectedCell &&
                              selectedCell.chassis === chassis &&
                              selectedCell.cpu    === cpu &&
                              selectedCell.gpu    === gpu);
                            return (
                              <td
                                key={gpu}
                                onClick={() => totalAll > 0 && handleCellSelect(chassis, cpu, gpu)}
                                style={{
                                  cursor: totalAll > 0 ? 'pointer' : 'default',
                                  background: isSelected ? 'rgba(204,0,17,.06)' : undefined,
                                  outline: isSelected ? '2px solid var(--red)' : undefined,
                                  outlineOffset: '-2px',
                                  opacity: activeFilterCount > 0 && visible.length === 0 && totalAll > 0 ? 0.3 : 1,
                                  transition: 'background .12s',
                                }}
                              >
                                {visible.map(p => (
                                  <div
                                    key={p.id}
                                    className="matrix-product"
                                    onClick={e => { e.stopPropagation(); handleProductClick(p); }}
                                    title={p.name}
                                  >
                                    <b>{p.name.substring(0, 22)}</b>
                                    <span>{yen(getDiscountedPrice(p))}</span>
                                  </div>
                                ))}
                                {totalAll > 0 && visible.length === 0 && (
                                  <div className="matrix-empty">
                                    {activeFilterCount > 0 ? '✕' : '—'}
                                  </div>
                                )}
                                {totalAll === 0 && (
                                  <div className="matrix-empty">—</div>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Hint bar */}
                <div style={{ padding: '7px 18px', background: '#F8FAFC', borderTop: '1px solid var(--line)', fontSize: 11, color: 'var(--subtle)' }}>
                  {lang === 'ja'
                    ? 'セルをクリック → 下の製品リストに表示 ｜ 製品カードをクリック → 詳細ポップアップ'
                    : 'Click a cell → product list below  ·  Click a product card → detail popup'}
                </div>
              </div>
            );
          })}

          {/* ─────────── Product list — below all matrices ─────────── */}
          {(() => {
            const listProds = selectedCell ? selectedCellProducts : filteredCatProducts;
            return (
              <div className="result-panel">

                {/* Header */}
                <div className="result-panel-hd" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', flex: 1, minWidth: 0 }}>
                    <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--dark)', whiteSpace: 'nowrap' }}>
                      {lang === 'ja' ? '製品一覧' : 'Products'}
                    </span>
                    <span style={{
                      background: selectedCell ? 'var(--red-light)' : 'var(--surface)',
                      color: selectedCell ? 'var(--red)' : 'var(--muted)',
                      border: `1px solid ${selectedCell ? 'var(--red-mid)' : 'var(--line)'}`,
                      borderRadius: 999, padding: '2px 9px', fontSize: 11, fontWeight: 600,
                    }}>
                      {listProds.length} {t(lang, 'products')}
                      {activeFilterCount > 0 && !selectedCell && ` / ${catProducts.length}`}
                    </span>
                    {/* Cell filter chip */}
                    {selectedCell && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 6, padding: '2px 8px', fontSize: 11 }}>
                        <span style={{ color: 'var(--muted)', fontWeight: 600 }}>{selectedCell.cpu}</span>
                        <span style={{ color: 'var(--subtle)' }}>×</span>
                        <span style={{ color: 'var(--muted)', fontWeight: 600 }}>{selectedCell.gpu}</span>
                        <button
                          style={{ background: 'none', border: 0, cursor: 'pointer', color: 'var(--subtle)', fontSize: 12, padding: 0, lineHeight: 1, marginLeft: 2 }}
                          onClick={() => setSelectedCell(null)}
                          title={lang === 'ja' ? '全製品を表示' : 'Show all products'}
                        >✕</button>
                      </span>
                    )}
                  </div>

                  {/* View toggle + export */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                    <div style={{ display: 'flex', border: '1px solid var(--line)', borderRadius: 8, overflow: 'hidden', background: 'var(--surface)' }}>
                      <button
                        onClick={() => setViewMode('grid')}
                        title={lang === 'ja' ? 'グリッド表示' : 'Grid view'}
                        style={{
                          border: 0, padding: '6px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center',
                          background: viewMode === 'grid' ? 'var(--red)' : 'transparent',
                          color: viewMode === 'grid' ? '#fff' : 'var(--muted)',
                          transition: 'all .14s',
                        }}
                      >
                        {/* grid icon */}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
                          <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
                        </svg>
                      </button>
                      <button
                        onClick={() => setViewMode('list')}
                        title={lang === 'ja' ? 'リスト表示' : 'List view'}
                        style={{
                          border: 0, borderLeft: '1px solid var(--line)', padding: '6px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center',
                          background: viewMode === 'list' ? 'var(--red)' : 'transparent',
                          color: viewMode === 'list' ? '#fff' : 'var(--muted)',
                          transition: 'all .14s',
                        }}
                      >
                        {/* list icon */}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/>
                          <line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
                        </svg>
                      </button>
                    </div>
                    <button
                      className="btn btn-secondary btn-sm"
                      style={{ fontSize: 12 }}
                      onClick={() => { setFilteredProducts(listProds); setPage('products'); }}
                    >
                      {lang === 'ja' ? '製品ページへ →' : 'Open in Products →'}
                    </button>
                  </div>
                </div>

                {/* Body */}
                <div className="result-panel-body" style={{ maxHeight: 'none', padding: 16 }}>

                  {/* No products state */}
                  {listProds.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '40px 16px', color: 'var(--subtle)' }}>
                      <div style={{ fontSize: 22, marginBottom: 10 }}>🔍</div>
                      <div style={{ fontSize: 13, lineHeight: 1.7 }}>
                        {lang === 'ja' ? '現在のフィルターに一致する製品がありません。' : 'No products match the current filters.'}
                      </div>
                      {activeFilterCount > 0 && (
                        <button className="btn btn-ghost btn-sm" style={{ marginTop: 12 }} onClick={clearFilters}>
                          {lang === 'ja' ? 'フィルターをクリア' : 'Clear filters'}
                        </button>
                      )}
                    </div>
                  )}

                  {/* ── GRID VIEW ── */}
                  {viewMode === 'grid' && listProds.length > 0 && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 12 }}>
                      {listProds.map(p => {
                        const discounted = getDiscountedPrice(p);
                        const imgUrl     = getImgUrl(p.category, p.id);
                        const delivery   = getDelivery(p, lang);
                        return (
                          <div
                            key={p.id}
                            onClick={() => handleProductClick(p)}
                            style={{
                              background: '#fff', border: '1px solid var(--line)', borderRadius: 14,
                              overflow: 'hidden', cursor: 'pointer', display: 'flex', flexDirection: 'column',
                              transition: 'all .16s', boxShadow: '0 4px 14px rgba(13,27,42,.06)',
                            }}
                            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-3px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 28px rgba(13,27,42,.13)'; (e.currentTarget as HTMLDivElement).style.borderColor = '#CBD5E1'; }}
                            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = ''; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 14px rgba(13,27,42,.06)'; (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--line)'; }}
                          >
                            {/* Image */}
                            <div style={{ height: 130, background: 'linear-gradient(180deg,#fff,#F8FAFC)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 8, flexShrink: 0 }}>
                              <Image src={imgUrl} alt={p.name} width={160} height={120} style={{ objectFit: 'contain', width: '100%', height: '100%' }} unoptimized />
                            </div>
                            {/* Body */}
                            <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', flex: 1, gap: 5 }}>
                              <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--dark)', lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' as const, overflow: 'hidden' }}>
                                {p.name}
                              </div>
                              <span className={`spill spill-${delivery.cls}`} style={{ fontSize: 9.5, alignSelf: 'flex-start' }}>{delivery.stock}</span>
                              <div style={{ fontSize: 11, color: 'var(--subtle)', textDecoration: 'line-through' }}>{yen(p.price)}</div>
                              <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--red)', lineHeight: 1 }}>{yen(discounted)}</div>
                              <div style={{ marginTop: 'auto', paddingTop: 6, display: 'flex', flexDirection: 'column', gap: 4 }}>
                                <button
                                  className="btn btn-primary btn-sm btn-full"
                                  style={{ fontSize: 11 }}
                                  onClick={e => { e.stopPropagation(); handleProductClick(p); }}
                                >
                                  {t(lang, 'viewDetails')}
                                </button>
                                <button
                                  className="btn btn-ghost btn-sm btn-full"
                                  style={{ fontSize: 11 }}
                                  onClick={e => { e.stopPropagation(); handleAddCompare(p); }}
                                >
                                  {t(lang, 'compare')}
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* ── LIST VIEW ── */}
                  {viewMode === 'list' && listProds.length > 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {listProds.map(p => {
                        const discounted = getDiscountedPrice(p);
                        const imgUrl     = getImgUrl(p.category, p.id);
                        const delivery   = getDelivery(p, lang);
                        return (
                          <div
                            key={p.id}
                            onClick={() => handleProductClick(p)}
                            style={{
                              display: 'grid', gridTemplateColumns: '88px 1fr auto',
                              background: '#fff', border: '1px solid var(--line)', borderRadius: 12,
                              overflow: 'hidden', cursor: 'pointer', transition: 'all .15s',
                              boxShadow: '0 2px 8px rgba(13,27,42,.05)',
                            }}
                            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateX(3px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 24px rgba(13,27,42,.11)'; (e.currentTarget as HTMLDivElement).style.borderColor = '#CBD5E1'; }}
                            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = ''; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 2px 8px rgba(13,27,42,.05)'; (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--line)'; }}
                          >
                            {/* Thumbnail */}
                            <div style={{ background: 'linear-gradient(180deg,#fff,#F8FAFC)', borderRight: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 8 }}>
                              <Image src={imgUrl} alt={p.name} width={72} height={60} style={{ objectFit: 'contain', width: '100%', height: '100%' }} unoptimized />
                            </div>
                            {/* Info */}
                            <div style={{ padding: '10px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 4, minWidth: 0 }}>
                              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--dark)', lineHeight: 1.3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {p.name}
                              </div>
                              <div style={{ fontSize: 11.5, color: 'var(--muted)', lineHeight: 1.4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {p.desc}
                              </div>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 2 }}>
                                <span className={`spill spill-${delivery.cls}`} style={{ fontSize: 10 }}>{delivery.stock}</span>
                                <span className={`spill spill-${delivery.cls}`} style={{ fontSize: 10 }}>{delivery.delivery}</span>
                              </div>
                            </div>
                            {/* Price + actions */}
                            <div style={{ padding: '10px 14px', borderLeft: '1px solid var(--line)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-end', gap: 6, minWidth: 150 }} onClick={e => e.stopPropagation()}>
                              <div style={{ fontSize: 11, color: 'var(--subtle)', textDecoration: 'line-through' }}>{yen(p.price)}</div>
                              <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--red)', lineHeight: 1 }}>{yen(discounted)}</div>
                              <button className="btn btn-primary btn-sm" style={{ fontSize: 11 }} onClick={() => handleProductClick(p)}>
                                {t(lang, 'viewDetails')}
                              </button>
                              <button className="btn btn-ghost btn-sm" style={{ fontSize: 11 }} onClick={() => handleAddCompare(p)}>
                                {t(lang, 'compare')}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                </div>
              </div>
            );
          })()}

        </div>{/* end chassis-matrices-col */}

      </div>

      {/* Product detail modal */}
      {modalProduct && (
        <ProductDetailModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
        />
      )}
    </>
  );
}
