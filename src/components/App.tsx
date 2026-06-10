'use client';
import { useAppStore } from '@/store/useAppStore';
import Topbar from './layout/Topbar';
import WizardBreadcrumb from './layout/WizardBreadcrumb';
import CompareDrawer from './layout/CompareDrawer';
import Toast from './modals/Toast';
import LoginModal from './modals/LoginModal';
import QuoteCreateModal from './modals/QuoteCreateModal';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import IndexPage from './pages/IndexPage';
import ProductsPage from './pages/ProductsPage';
import SpecsPage from './pages/SpecsPage';
import CartPage from './pages/CartPage';
import CompletePage from './pages/CompletePage';
import QuotationPage from './pages/QuotationPage';

export default function App() {
  const {
    currentPage, isLoggedIn,
    showCompareDrawer, showLoginModal, showQuoteModal, toastMsg,
  } = useAppStore();

  const showWizard = isLoggedIn && !['login', 'dashboard', 'quotation'].includes(currentPage);

  /* ── Fixed overlays (position:fixed — sit above everything regardless of DOM order) ── */
  const overlays = (
    <>
      {showCompareDrawer && <CompareDrawer />}
      {showLoginModal    && <LoginModal />}
      {showQuoteModal    && <QuoteCreateModal />}
      {toastMsg          && <Toast msg={toastMsg} />}
    </>
  );

  /* ── Login page: full-screen, own layout, no shell ── */
  if (!isLoggedIn || currentPage === 'login') {
    return (
      <>
        {overlays}
        <LoginPage />
      </>
    );
  }

  /* ── Authenticated shell: topbar is fixed height, app-main scrolls ── */
  return (
    <div className="app-shell">
      {overlays}
      <Topbar />

      <div className="app-main">

        {currentPage === 'dashboard' && (
          <div id="dashboard" className="page-anim">
            <div className="container" style={{ paddingTop: 20, paddingBottom: 32 }}>
              <DashboardPage />
            </div>
          </div>
        )}

        {currentPage === 'index' && (
          <div className="page-anim" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="container" style={{ paddingTop: 20 }}>
              {showWizard && <WizardBreadcrumb />}
              <IndexPage />
            </div>
          </div>
        )}

        {currentPage === 'products' && (
          <div className="page-anim">
            <div className="container" style={{ paddingTop: 20, paddingBottom: 32 }}>
              {showWizard && <WizardBreadcrumb />}
              <ProductsPage />
            </div>
          </div>
        )}

        {currentPage === 'specs' && (
          <div className="page-anim">
            <div className="container" style={{ paddingTop: 20, paddingBottom: 32 }}>
              {showWizard && <WizardBreadcrumb />}
              <SpecsPage />
            </div>
          </div>
        )}

        {currentPage === 'cart' && (
          <div className="page-anim">
            <div className="container" style={{ paddingTop: 20, paddingBottom: 32 }}>
              {showWizard && <WizardBreadcrumb />}
              <CartPage />
            </div>
          </div>
        )}

        {currentPage === 'complete' && (
          <div className="completion-bg page-anim">
            <div className="container" style={{ paddingTop: 20, paddingBottom: 32 }}>
              {showWizard && <WizardBreadcrumb />}
              <CompletePage />
            </div>
          </div>
        )}

        {currentPage === 'quotation' && (
          <div className="quote-bg page-anim">
            <QuotationPage />
          </div>
        )}

      </div>
    </div>
  );
}
