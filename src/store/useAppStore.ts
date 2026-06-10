'use client';
import { create } from 'zustand';
import { Product, CartItem, Lang, Page, ViewMode, ReadinessStatus } from '@/types';
import { products as allProducts } from '@/data/products';

interface AppState {
  lang: Lang;
  isLoggedIn: boolean;
  currentPage: Page;
  filteredProducts: Product[];
  selectedProduct: Product;
  cart: CartItem[];
  quoteCreated: boolean;
  readinessStatus: ReadinessStatus;
  currentView: ViewMode;
  compareItems: Product[];
  indexCategory: string;
  quotationAccepted: boolean;
  toastMsg: string;
  showLoginModal: boolean;
  showQuoteModal: boolean;
  showCompareDrawer: boolean;

  setLang: (lang: Lang) => void;
  login: () => void;
  logout: () => void;
  setPage: (page: Page) => void;
  setFilteredProducts: (products: Product[]) => void;
  setSelectedProduct: (product: Product) => void;
  addToCart: (item: CartItem) => void;
  removeCartItem: (idx: number) => void;
  updateCartQty: (idx: number, delta: number) => void;
  setCart: (cart: CartItem[]) => void;
  setQuoteCreated: (v: boolean) => void;
  setReadinessStatus: (s: ReadinessStatus) => void;
  setCurrentView: (v: ViewMode) => void;
  addToCompare: (p: Product) => void;
  removeFromCompare: (id: number) => void;
  clearCompare: () => void;
  setIndexCategory: (cat: string) => void;
  setQuotationAccepted: (v: boolean) => void;
  showToast: (msg: string) => void;
  setShowLoginModal: (v: boolean) => void;
  setShowQuoteModal: (v: boolean) => void;
  setShowCompareDrawer: (v: boolean) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  lang: 'en',
  isLoggedIn: false,
  currentPage: 'login',
  filteredProducts: [...allProducts],
  selectedProduct: allProducts[0],
  cart: [],
  quoteCreated: false,
  readinessStatus: 'idle',
  currentView: 'grid',
  compareItems: [],
  indexCategory: 'all',
  quotationAccepted: false,
  toastMsg: '',
  showLoginModal: false,
  showQuoteModal: false,
  showCompareDrawer: false,

  setLang: (lang) => set({ lang }),
  login: () => set({ isLoggedIn: true, currentPage: 'dashboard' }),
  logout: () => set({ isLoggedIn: false, currentPage: 'login', quoteCreated: false }),
  setPage: (page) => set({ currentPage: page }),
  setFilteredProducts: (products) => set({ filteredProducts: products }),
  setSelectedProduct: (product) => set({ selectedProduct: product }),
  addToCart: (item) => set((s) => ({ cart: [...s.cart, item], quoteCreated: false })),
  removeCartItem: (idx) => set((s) => {
    const cart = [...s.cart];
    cart.splice(idx, 1);
    return { cart, quoteCreated: false, readinessStatus: 'idle' };
  }),
  updateCartQty: (idx, delta) => set((s) => {
    const cart = s.cart.map((item, i) => {
      if (i !== idx) return item;
      const qty = Math.max(1, item.qty + delta);
      return { ...item, qty, amount: item.unit * qty };
    });
    return { cart, quoteCreated: false, readinessStatus: 'idle' };
  }),
  setCart: (cart) => set({ cart }),
  setQuoteCreated: (v) => set({ quoteCreated: v }),
  setReadinessStatus: (s) => set({ readinessStatus: s }),
  setCurrentView: (v) => set({ currentView: v }),
  addToCompare: (p) => set((s) => {
    if (s.compareItems.some(x => x.id === p.id)) return s;
    let items = [...s.compareItems, p];
    if (items.length > 3) items = items.slice(1);
    return { compareItems: items };
  }),
  removeFromCompare: (id) => set((s) => ({ compareItems: s.compareItems.filter(x => x.id !== id) })),
  clearCompare: () => set({ compareItems: [] }),
  setIndexCategory: (cat) => set({ indexCategory: cat }),
  setQuotationAccepted: (v) => set({ quotationAccepted: v }),
  showToast: (msg) => {
    set({ toastMsg: msg });
    setTimeout(() => set({ toastMsg: '' }), 2200);
  },
  setShowLoginModal: (v) => set({ showLoginModal: v }),
  setShowQuoteModal: (v) => set({ showQuoteModal: v }),
  setShowCompareDrawer: (v) => set({ showCompareDrawer: v }),
}));
