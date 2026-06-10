export interface Product {
  id: number;
  name: string;
  category: string;
  spec: string;
  brand: string;
  priceRange: string;
  price: number;
  url: string;
  icon: string;
  desc: string;
  specs: Record<string, string>;
}

export interface CartItem {
  cartId: number;
  productId: number;
  name: string;
  icon: string;
  config: string;
  qty: number;
  unit: number;
  amount: number;
  compatWarnings: CompatWarning[];
}

export interface CompatWarning {
  label: string;
  desc: string;
  rec: string;
  level?: 'warn' | 'error';
}

export type Lang = 'en' | 'ja';
export type Page = 'login' | 'dashboard' | 'index' | 'products' | 'specs' | 'cart' | 'complete' | 'quotation';
export type ViewMode = 'grid' | 'list';
export type ReadinessStatus = 'idle' | 'checking' | 'ready' | 'warn';

export interface DeliveryInfo {
  stock: string;
  delivery: string;
  conf: string;
  cls: string;
}

export interface CompareScore {
  total: number;
  performance: number;
  memory: number;
  storage: number;
  value: number;
  stockShip: number;
  compat: number;
  breakdown: { key: string; val: number; max: number }[];
}
