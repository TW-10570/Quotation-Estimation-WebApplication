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
    currentPage, isLoggedIn, showCompareDrawer, showLoginModal,
    showQuoteModal, toastMsg,
  } = useAppStore();

  const showTopbar = isLoggedIn && currentPage !== 'login';
  const showWizard = isLoggedIn && !['login', 'dashboard', 'quotation'].includes(currentPage);

  return (
    <>
      {showTopbar && <Topbar />}
      {showCompareDrawer && <CompareDrawer />}
      {showLoginModal && <LoginModal />}
      {showQuoteModal && <QuoteCreateModal />}
      {toastMsg && <Toast msg={toastMsg} />}

      {currentPage === 'login' && <LoginPage />}
      {currentPage === 'dashboard' && (
        <div id="dashboard" className="page-anim">
          <div className="container" style={{ paddingTop: 24 }}>
            <DashboardPage />
          </div>
        </div>
      )}
      {currentPage === 'index' && (
        <div className="page-anim">
          <div className="container" style={{ paddingTop: 24 }}>
            {showWizard && <WizardBreadcrumb />}
            <IndexPage />
          </div>
        </div>
      )}
      {currentPage === 'products' && (
        <div className="page-anim">
          <div className="container" style={{ paddingTop: 24 }}>
            {showWizard && <WizardBreadcrumb />}
            <ProductsPage />
          </div>
        </div>
      )}
      {currentPage === 'specs' && (
        <div className="page-anim">
          <div className="container" style={{ paddingTop: 24 }}>
            {showWizard && <WizardBreadcrumb />}
            <SpecsPage />
          </div>
        </div>
      )}
      {currentPage === 'cart' && (
        <div className="page-anim">
          <div className="container" style={{ paddingTop: 24 }}>
            {showWizard && <WizardBreadcrumb />}
            <CartPage />
          </div>
        </div>
      )}
      {currentPage === 'complete' && (
        <div className="completion-bg page-anim">
          <div className="container" style={{ paddingTop: 24 }}>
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
    </>
  );
}
