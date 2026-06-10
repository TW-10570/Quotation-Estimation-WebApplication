import { Product, DeliveryInfo, CompatWarning, CompareScore } from '@/types';
import { t } from './i18n';

export const productImages: Record<number, string> = {
  1:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwadd92be6/img/large/pc/2025/case_gem-gd_main.png?sw=400",
  2:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwe313b252/img/large/pc/2025/case_ge-gd_main.png?sw=400",
  3:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwe313b252/img/large/pc/2025/case_ge-gd_main.png?sw=400",
  4:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwe313b252/img/large/pc/2025/case_ge-gd_main.png?sw=400",
  5:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwe9aba79d/img/large/pc/2024/x3_wh_1.png?sw=400",
  6:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwe9aba79d/img/large/pc/2024/x3_wh_1.png?sw=400",
  7:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwe9aba79d/img/large/pc/2024/x3_wh_1.png?sw=400",
  8:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwe9aba79d/img/large/pc/2024/x3_wh_1.png?sw=400",
  9:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw959fe4b8/img/large/pc/2024/x3_bl_1.png?sw=400",
  10:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw959fe4b8/img/large/pc/2024/x3_bl_1.png?sw=400",
  11:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw959fe4b8/img/large/pc/2024/x3_bl_1.png?sw=400",
  12:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw959fe4b8/img/large/pc/2024/x3_bl_1.png?sw=400",
  13:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw90be2910/img/large/pc/2024/rl7c-r35-c5n-copi-01.png?sw=400",
  14:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwd3f1fe52/img/large/pc/2025/dl9r-ig-c4a.png?sw=400",
  15:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwc84aa988/img/large/pc/2025/rl7c-r5x-c5n-main.png?sw=400",
  16:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwa4bf62af/img/large/pc/2026/dx-r5_r7_main.png?sw=400",
  17:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwd9a53325/img/large/pc/2024/f-14rp5s-main-photo-800.png?sw=400",
  18:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwd9a53325/img/large/pc/2024/f-14rp5s-main-photo-800.png?sw=400",
  19:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwa85975fc/img/large/pc/2025/f-14brxa_main.png?sw=400",
  20:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwd9a53325/img/large/pc/2024/f-14rp5s-main-photo-800.png?sw=400",
  21:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw43872181/img/large/pc/2025/limit-dx-ax_02_800.png?sw=400",
  22:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwe24e775d/img/large/pc/2026/dx-15rp_main.png?sw=400",
  23:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw171df152/img/large/pc/2024/cps_01.png?sw=400",
  24:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw85e00fb2/img/large/pc/2022/ck722_01_no_odd.png?sw=400",
  25:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw171df152/img/large/pc/2024/cps_01.png?sw=400",
  26:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwd4911c58/img/large/parts/2025/543960-1.jpg?sw=400",
  27:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw9a31c9ad/img/large/parts/2025/571828-1.jpg?sw=400",
  28:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwe9f8682d/img/large/parts/2026/613594-1.jpg?sw=400",
  29:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw9c33e293/img/large/parts/2024/501672-1.jpg?sw=400",
  30:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw6459c7e4/img/large/parts/2024/451991-1.jpg?sw=400",
  31:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw5bf3d084/img/large/parts/2024/502524-1.jpg?sw=400",
  32:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw60fdc673/img/large/parts/2024/364780-1.jpg?sw=400",
  33:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwcd9b4142/img/large/parts/2025/482025-1.jpg?sw=400",
  34:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw7516becb/img/large/parts/2026/594752-1.jpg?sw=400",
  35:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw6c0995be/img/large/parts/2025/500537-1.jpg?sw=400",
  36:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw67fce79d/img/large/parts/2019/459674-1.jpg?sw=400",
  37:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwe5b7b1bb/img/large/parts/2025/466703-1.jpg?sw=400",
  38:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw449fd53e/img/large/parts/2023/494973-1.jpg?sw=400",
  39:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw533e273f/img/large/parts/2023/494972-1.jpg?sw=400",
  40:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw367072ae/img/large/parts/359125.jpg?sw=400",
  41:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw3e201633/img/large/used/2025/81460000592678-1.jpg?sw=400",
  42:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw2a4e0590/img/large/used/2025/DX-R7.jpg?sw=400",
  43:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw06bce58f/img/large/parts/2020/465757-1.jpg?sw=400",
  44:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw2843facb/img/large/parts/2022/478154-1.jpg?sw=400",
  45:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw5c37ba72/img/large/parts/2026/619890-1.jpg?sw=400",
  46:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw53becee6/img/large/parts/2021/477502.jpg?sw=400",
  47:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwd6135660/img/large/parts/2023/497969-1.jpg?sw=400",
  48:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwfc4449d5/img/large/parts/2021/473551-1.jpg?sw=400",
  49:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dw96f2f858/img/large/used/2026/85200000001643-1.jpg?sw=400",
  50:"https://www.dospara.co.jp/dw/image/v2/BGKW_PRD/on/demandware.static/-/Sites-dospara-catalog-ms/default/dwe6622e34/img/large/used/2026/83280000122774-1.jpg?sw=400",
};

export function getImgUrl(_cat: string, id: number): string {
  return productImages[id] || productImages[1];
}

export function getDiscount(p: Product): number {
  const map: Record<string, number> = { Desktop: 0.08, Laptop: 0.10 };
  return map[p.category] || 0.08;
}

export function getDiscountedPrice(p: Product): number {
  return Math.round(p.price * (1 - getDiscount(p)));
}

export function yen(n: number): string {
  return '¥' + Math.round(n).toLocaleString('ja-JP');
}

export function getCaseSize(p: Product | undefined, lang: string): string {
  if (!p) return '';
  const n = (p.name || '').toLowerCase();
  const c = p.category || '';
  if (c === 'Laptop') return lang === 'ja' ? 'ノートPC' : 'Notebook';
  if (n.includes('slim') || n.includes('スリム')) return lang === 'ja' ? 'スリム' : 'Slim';
  if (n.includes('mini') || n.includes('am-') || n.includes('as-') || n.includes('中古')) return lang === 'ja' ? 'コンパクト' : 'Compact';
  if (c === 'Desktop') return lang === 'ja' ? 'ミドルタワー' : 'Middle Tower';
  return lang === 'ja' ? 'その他' : 'Other';
}

export function caseSizeValue(p: Product): string {
  const n = (p.name || '').toLowerCase();
  if (p.category === 'Laptop') return 'Notebook';
  if (n.includes('slim') || n.includes('スリム')) return 'Slim';
  if (n.includes('mini') || n.includes('am-') || n.includes('as-') || n.includes('中古')) return 'Compact';
  if (p.category === 'Desktop') return 'Middle Tower';
  return 'Other';
}

export function getCpuGroup(p: Product): string {
  const cpu = (p.specs?.['CPU'] || '').toLowerCase();
  if (cpu.includes('i3')) return 'Core i3';
  if (cpu.includes('i5') || cpu.includes('ultra 5')) return 'Core i5 / Ultra 5';
  if (cpu.includes('i7') || cpu.includes('ultra 7')) return 'Core i7 / Ultra 7';
  if (cpu.includes('i9') || cpu.includes('ultra 9')) return 'Core i9 / Ultra 9';
  if (cpu.includes('ryzen 5')) return 'Ryzen 5';
  if (cpu.includes('ryzen 7')) return 'Ryzen 7';
  if (cpu.includes('ryzen ai') || cpu.includes('ryzen 9')) return 'Ryzen AI / 9';
  if (cpu) return 'Other CPU';
  return '—';
}

export function getGpuGroup(p: Product, lang: string): string {
  const gpu = (p.specs?.['グラフィック'] || p.specs?.['グラフィック機能'] || '').toLowerCase();
  if (gpu.includes('5080')) return 'RTX 5080';
  if (gpu.includes('5070')) return 'RTX 5070';
  if (gpu.includes('5060 ti')) return 'RTX 5060 Ti';
  if (gpu.includes('5060')) return 'RTX 5060';
  if (gpu.includes('5050')) return 'RTX 5050';
  if (gpu.includes('3050')) return 'RTX 3050';
  // Discrete Radeon RX (e.g. RX 7600M XT) must be checked BEFORE the integrated catch
  if (gpu.includes('radeon rx') || gpu.includes('rx 7') || gpu.includes('rx 6')) return 'Radeon RX';
  // Integrated: Intel UHD/Arc, AMD Radeon iGPU (760M, 880M, 890M, グラフィックス), empty
  const isIntegrated = gpu === '' ||
    gpu.includes('内蔵') || gpu.includes('オンボード') || gpu.includes('iris') ||
    gpu.includes('uhd') || gpu.includes('グラフィックス') || gpu.includes('graphics') ||
    gpu.includes('arc ') ||
    (gpu.includes('radeon') && !gpu.includes(' rx'));
  if (isIntegrated) return lang === 'ja' ? '内蔵GPU' : 'Integrated';
  return lang === 'ja' ? 'その他GPU' : 'Other GPU';
}

export function getDelivery(p: Product, lang: string): DeliveryInfo {
  const stockVal = p.specs?.['在庫'] || '';
  const isJa = lang === 'ja';
  if (stockVal === '在庫なし') return { stock: isJa ? '在庫なし' : 'Out of Stock', delivery: isJa ? '要確認' : 'Confirm availability', conf: 'Low', cls: 'spill-amber' };
  if (stockVal === '販売終了') return { stock: isJa ? '販売終了' : 'Discontinued', delivery: isJa ? '取り扱い終了' : 'No longer available', conf: 'Low', cls: 'spill-amber' };
  if (p.category === 'Desktop') return { stock: t(lang, 'stock_in'), delivery: t(lang, 'delivery_slow'), conf: 'Medium', cls: 'spill-blue' };
  return { stock: t(lang, 'stock_in'), delivery: t(lang, 'delivery_mid'), conf: 'High', cls: 'spill-green' };
}

export function getBaseCompatWarnings(p: Product, lang: string): CompatWarning[] {
  if (!p) return [];
  const ja = lang === 'ja';
  const _ = (en: string, jp: string) => ja ? jp : en;
  const cat = p.category || '';
  const specs = p.specs || {};
  const gpuStr = (specs['グラフィック'] || specs['グラフィック機能'] || '').toLowerCase();
  const memStr = (specs['メモリ'] || '').toLowerCase();
  const ssdStr = (specs['SSD'] || specs['ストレージ容量'] || '').toLowerCase();
  const isPC = cat === 'Desktop' || cat === 'Laptop';
  if (!isPC) return [];

  const warns: CompatWarning[] = [];
  const integrated = gpuStr.includes('内蔵') || gpuStr.includes('iris') || gpuStr.includes('radeon graphics') || gpuStr.includes('オンボード') || gpuStr.includes('vega') || gpuStr === '';
  if (integrated) {
    warns.push({
      label: _('GPU: Integrated Graphics — Dedicated GPU Recommended', 'GPU: 内蔵グラフィック — 専用GPU推奨'),
      desc: _('A dedicated GPU is recommended for gaming and video editing.', 'ゲームや映像編集には専用GPUを推奨します。'),
      rec: _('Consider RTX 5060 upgrade', 'RTX 5060へのアップグレードを検討してください'),
      level: 'warn' as const,
    });
  }
  const has500 = ssdStr.includes('500gb') || ssdStr.includes('500 gb');
  if (has500 && !integrated) {
    warns.push({
      label: _('Storage: 500GB — May Be Insufficient', 'ストレージ: 500GB — 容量不足の可能性'),
      desc: _('500GB fills up quickly with games and large project files.', 'ゲームや大容量ファイルには500GBでは不足する場合があります。'),
      rec: _('1TB SSD upgrade recommended', '1TB SSDへのアップグレードを推奨'),
      level: 'warn' as const,
    });
  }
  const has16gb = memStr.includes('16gb');
  const highEndGpu = gpuStr.includes('5070') || gpuStr.includes('5080') || gpuStr.includes('4070') || gpuStr.includes('4080') || gpuStr.includes('5060 ti');
  if (has16gb && highEndGpu) {
    warns.push({
      label: _('Memory: 16GB — Upgrade Recommended', 'メモリ: 16GB — アップグレードを推奨'),
      desc: _('32GB or more is recommended with a high-end GPU for best performance.', '高性能GPUとの組み合わせでは32GB以上が最適です。'),
      rec: _('32GB upgrade recommended', '32GBへのアップグレードを推奨'),
      level: 'error' as const,
    });
  }
  const price = getDiscountedPrice(p);
  const isHighEnd = price >= 150000 || gpuStr.includes('5070') || gpuStr.includes('5080') || gpuStr.includes('4070') || gpuStr.includes('4080') || gpuStr.includes('5060 ti');
  if (isHighEnd) {
    warns.push({
      label: _('Warranty: 1 Year Standard — Extension Recommended', '保証: 1年間標準 — 延長保証を推奨'),
      desc: _('High-value systems benefit from extended warranty for corporate use.', '高額システムには法人向け延長保証を強く推奨します。'),
      rec: _('3-Year Warranty (+¥12,000) recommended', '3年保証 (+¥12,000) を推奨'),
      level: 'warn' as const,
    });
  }
  return warns;
}

export function getCompareScore(p: Product, lang: string): CompareScore {
  const ja = lang === 'ja';
  const specs = p.specs || {};
  const gpu = (specs['グラフィック'] || '').toLowerCase();
  const mem = (specs['メモリ'] || '').toLowerCase();
  const ssd = (specs['SSD'] || specs['ストレージ容量'] || '').toLowerCase();
  const cpu = (specs['CPU'] || '').toLowerCase();
  const price = getDiscountedPrice(p);
  let score = 0;
  const breakdown: { key: string; val: number; max: number }[] = [];

  let perf = 0;
  if (gpu.includes('5080')) perf = 30;
  else if (gpu.includes('5070')) perf = 26;
  else if (gpu.includes('5060 ti')) perf = 23;
  else if (gpu.includes('5060')) perf = 20;
  else if (gpu.includes('5050')) perf = 16;
  else if (gpu.includes('3050')) perf = 12;
  else if (gpu.includes('iris') || gpu.includes('内蔵') || gpu.includes('radeon graphics') || gpu.includes('vega')) perf = 6;
  else perf = 14;
  if (cpu.includes('i9') || cpu.includes('ultra 9')) perf = Math.min(30, perf + 4);
  if (cpu.includes('i7') || cpu.includes('ultra 7') || cpu.includes('ryzen 7')) perf = Math.min(30, perf + 2);
  score += perf;
  breakdown.push({ key: ja ? 'パフォーマンス' : 'Performance', val: perf, max: 30 });

  let memScore = 0;
  if (mem.includes('128gb')) memScore = 20;
  else if (mem.includes('64gb')) memScore = 18;
  else if (mem.includes('32gb')) memScore = 15;
  else if (mem.includes('16gb')) memScore = 10;
  else if (mem.includes('8gb')) memScore = 5;
  else memScore = 8;
  score += memScore;
  breakdown.push({ key: ja ? 'メモリ' : 'Memory', val: memScore, max: 20 });

  let stoScore = 0;
  if (ssd.includes('4tb')) stoScore = 15;
  else if (ssd.includes('2tb')) stoScore = 13;
  else if (ssd.includes('1tb')) stoScore = 10;
  else if (ssd.includes('500gb') || ssd.includes('512gb')) stoScore = 6;
  else if (ssd.includes('256gb')) stoScore = 3;
  else stoScore = 5;
  score += stoScore;
  breakdown.push({ key: ja ? 'ストレージ' : 'Storage', val: stoScore, max: 15 });

  let valScore = 0;
  if (price < 50000) valScore = 20;
  else if (price < 100000) valScore = 17;
  else if (price < 150000) valScore = 14;
  else if (price < 200000) valScore = 11;
  else if (price < 250000) valScore = 8;
  else if (price < 300000) valScore = 5;
  else valScore = 3;
  score += valScore;
  breakdown.push({ key: ja ? 'コスパ' : 'Value', val: valScore, max: 20 });

  const del = getDelivery(p, lang);
  const delScore = del.cls === 'spill-green' ? 10 : del.cls === 'spill-blue' ? 7 : 4;
  score += delScore;
  breakdown.push({ key: ja ? '在庫・配送' : 'Stock/Ship', val: delScore, max: 10 });

  let compatScore = 5;
  const integrated = gpu.includes('内蔵') || gpu.includes('iris') || gpu.includes('radeon graphics') || gpu.includes('vega');
  if (integrated && (p.category === 'Desktop' || p.category === 'Laptop')) compatScore -= 2;
  if (ssd.includes('500gb') && !integrated) compatScore -= 1;
  if (mem.includes('16gb') && (gpu.includes('5070') || gpu.includes('5080'))) compatScore -= 1;
  compatScore = Math.max(0, compatScore);
  score += compatScore;
  breakdown.push({ key: ja ? '互換性' : 'Compat.', val: compatScore, max: 5 });

  const perf2 = breakdown[0]?.val ?? 0;
  const mem2 = breakdown[1]?.val ?? 0;
  const sto2 = breakdown[2]?.val ?? 0;
  const val2 = breakdown[3]?.val ?? 0;
  const del2 = breakdown[4]?.val ?? 0;
  const compat2 = breakdown[5]?.val ?? 0;
  return {
    total: Math.min(100, score),
    performance: perf2,
    memory: mem2,
    storage: sto2,
    value: val2,
    stockShip: del2,
    compat: compat2,
    breakdown,
  };
}

export function getCompareVerdict(p: Product, lang: string) {
  const ja = lang === 'ja';
  const sc = getCompareScore(p, lang).total;
  if (sc >= 85) return { label: ja ? '★ 最高評価' : '★ Top Pick', color: '#047857', bg: '#f0fdf4', border: '#a7f3d0' };
  if (sc >= 70) return { label: ja ? '✓ 推奨' : '✓ Recommended', color: '#1d4ed8', bg: '#eff6ff', border: '#bfdbfe' };
  if (sc >= 55) return { label: ja ? '△ 標準' : '△ Standard', color: '#92400e', bg: '#fffbeb', border: '#fde68a' };
  return { label: ja ? '▽ 要検討' : '▽ Consider Upgrade', color: '#9f1239', bg: '#fff1f2', border: '#fecdd3' };
}

export function getCompareStrengths(p: Product, lang: string) {
  const ja = lang === 'ja';
  const specs = p.specs || {};
  const gpu = (specs['グラフィック'] || '').toLowerCase();
  const mem = (specs['メモリ'] || '').toLowerCase();
  const ssd = (specs['SSD'] || '').toLowerCase();
  const price = getDiscountedPrice(p);
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  if (gpu.includes('5080') || gpu.includes('5070')) strengths.push(ja ? 'フラッグシップGPU搭載' : 'Flagship GPU');
  else if (gpu.includes('5060')) strengths.push(ja ? 'ゲーミングGPU搭載' : 'Gaming GPU');
  if (mem.includes('32gb') || mem.includes('64gb') || mem.includes('128gb')) strengths.push(ja ? '大容量メモリ' : 'High Memory');
  if (ssd.includes('1tb') || ssd.includes('2tb') || ssd.includes('4tb')) strengths.push(ja ? '大容量SSD' : 'Large SSD');
  if (price < 150000) strengths.push(ja ? 'コスパ優秀' : 'Great Value');
  const integrated = gpu.includes('内蔵') || gpu.includes('iris') || gpu.includes('radeon graphics');
  if (integrated) weaknesses.push(ja ? '専用GPU非搭載' : 'No Dedicated GPU');
  if (ssd.includes('500gb')) weaknesses.push(ja ? 'SSD容量が少ない' : 'Limited Storage');
  if (mem.includes('8gb')) weaknesses.push(ja ? 'メモリ少ない' : 'Low Memory');
  if (price > 250000) weaknesses.push(ja ? '高価格帯' : 'Premium Price');
  return { strengths, weaknesses };
}
