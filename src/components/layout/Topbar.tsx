'use client';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/lib/i18n';

export default function Topbar() {
  const {
    lang, setLang, currentPage, setPage, cart, compareItems,
    setShowCompareDrawer, showCompareDrawer, logout,
  } = useAppStore();

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const wizardPages = ['index', 'products', 'specs', 'cart', 'complete'];

  function navClick(page: string) {
    if (page === 'dashboard') setPage('dashboard');
    else if (page === 'index') setPage('index');
    else if (page === 'products') { setPage('products'); }
    else if (page === 'cart') setPage('cart');
  }

  return (
    <div className="topbar">
      {/* Brand */}
      <button
        className="brand"
        style={{ background: 'none', border: 0 }}
        onClick={() => setPage('dashboard')}
      >
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="8" fill="#CC0011" />
          <path d="M8 22 L16 10 L24 22" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M12 18 L20 18" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <div className="brand-divider" />
        <div className="brand-thirdwave">
          <div className="brand-thirdwave-name">THIRDWAVE</div>
          <div className="brand-products-pill">
            <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
              <rect x="1" y="1" width="3.5" height="3.5" rx="1" fill="white" />
              <rect x="5.5" y="1" width="3.5" height="3.5" rx="1" fill="white" />
              <rect x="1" y="5.5" width="3.5" height="3.5" rx="1" fill="white" />
              <rect x="5.5" y="5.5" width="3.5" height="3.5" rx="1" fill="white" />
            </svg>
            Products
          </div>
        </div>
      </button>

      {/* Nav tabs */}
      <nav className="nav-tabs">
        <button
          className={`nav-tab${currentPage === 'dashboard' ? ' active' : ''}`}
          onClick={() => navClick('dashboard')}
        >
          {t(lang, 'navDashboard')}
        </button>
        <button
          className={`nav-tab${wizardPages.includes(currentPage) ? ' active' : ''}`}
          onClick={() => navClick('index')}
        >
          {t(lang, 'navSelectProduct')}
        </button>
        <button
          className={`nav-tab${currentPage === 'cart' ? ' active' : ''}`}
          onClick={() => navClick('cart')}
        >
          {t(lang, 'navCart')}
          {cartCount > 0 && <b>{cartCount}</b>}
        </button>
      </nav>

      {/* Right controls */}
      <div className="row" style={{ gap: 8, flexWrap: 'nowrap' }}>
        {/* Compare button */}
        {compareItems.length > 0 && (
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setShowCompareDrawer(!showCompareDrawer)}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="1" y="4" width="6" height="10" rx="1" />
              <rect x="9" y="1" width="6" height="13" rx="1" />
            </svg>
            {t(lang, 'compareTitle')} ({compareItems.length})
          </button>
        )}

        {/* Cart */}
        <button className="cart-btn" onClick={() => setPage('cart')}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          {t(lang, 'navCart')}
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>

        {/* Language toggle */}
        <div className="lang-toggle">
          <button
            className={`lang-btn${lang === 'en' ? ' active' : ''}`}
            onClick={() => setLang('en')}
          >EN</button>
          <button
            className={`lang-btn${lang === 'ja' ? ' active' : ''}`}
            onClick={() => setLang('ja')}
          >JA</button>
        </div>

        {/* Logout */}
        <button
          className="btn btn-ghost btn-sm"
          onClick={logout}
          title="Sign out"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
