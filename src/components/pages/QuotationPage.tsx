'use client';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/lib/i18n';
import { yen, getDiscountedPrice } from '@/lib/utils';
import { products as allProducts } from '@/data/products';

function generateQuoteNumber(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(Math.random() * 9000) + 1000;
  return `QT-${y}${m}${d}-${rand}`;
}

export default function QuotationPage() {
  const { lang, cart, setPage } = useAppStore();

  const quoteNumber = generateQuoteNumber();
  const today = new Date().toLocaleDateString(lang === 'ja' ? 'ja-JP' : 'en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
  const validUntil = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toLocaleDateString(lang === 'ja' ? 'ja-JP' : 'en-US', {
      year: 'numeric', month: 'long', day: 'numeric',
    });
  })();

  const subtotal = cart.reduce((s, i) => s + i.amount, 0);
  const totalDiscount = cart.reduce((s, i) => {
    const orig = allProducts.find(p => p.id === i.productId);
    return orig ? s + (orig.price - i.unit) * i.qty : s;
  }, 0);
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);

  function downloadPDF() {
    const printContent = document.getElementById('quote-sheet-print');
    if (!printContent) return;
    const w = window.open('', '_blank', 'width=900,height=700');
    if (!w) return;
    w.document.write(`<!DOCTYPE html><html><head>
      <meta charset="utf-8">
      <title>Quotation ${quoteNumber}</title>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
      <style>
        *{box-sizing:border-box;margin:0;padding:0}
        body{font-family:'DM Sans',sans-serif;font-size:13px;color:#1E2D3D;background:#fff;padding:0}
        .quote-sheet{max-width:900px;margin:0 auto;background:#fff}
        .quote-sheet-header{padding:36px 42px 30px;border-bottom:3px solid #0D1B2A;display:flex;justify-content:space-between;align-items:flex-start}
        .quote-sheet-brand{font-size:22px;font-weight:700;color:#0D1B2A}
        .quote-sheet-brand span{color:#CC0011}
        .quote-sheet-title{font-size:38px;font-weight:700;letter-spacing:3px;color:#0D1B2A;margin-top:12px}
        .quote-meta{text-align:right}
        .quote-meta p{font-size:13px;color:#475467;margin-bottom:4px}
        .quote-meta b{font-weight:600;color:#0D1B2A}
        .quote-parties{display:grid;grid-template-columns:1fr 1fr;gap:30px;padding:24px 42px;border-bottom:1px solid #E2E8F0}
        .quote-party h4{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.08em;color:#6B7C93;margin-bottom:10px}
        .quote-party p{font-size:13px;color:#1E2D3D;line-height:1.7}
        .quote-table{width:100%;border-collapse:collapse}
        .quote-table th,.quote-table td{padding:13px 16px;border-bottom:1px solid #E2E8F0;text-align:left;font-size:13px;vertical-align:top}
        .quote-table thead th{background:#0D1B2A;color:#fff;font-size:11.5px;font-weight:600;text-transform:uppercase;letter-spacing:.04em;padding:10px 16px;border-bottom:0}
        .quote-summary-block{padding:24px 42px;text-align:right;border-top:1px solid #E2E8F0;background:#FAFCFF}
        .quote-summary-block p{font-size:13px;color:#1E2D3D;margin-bottom:6px}
        .quote-summary-block h2{font-size:28px;font-weight:700;color:#0D1B2A;margin-top:12px}
        .quote-notes-block{border-top:1px solid #E2E8F0;padding:20px 42px 32px;background:#FAFCFF}
        .quote-notes-block h4{font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:#6B7C93;margin-bottom:8px}
        .quote-notes-block p{font-size:13px;color:#6B7C93;line-height:1.7}
        @media print{body{padding:0}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
      </style>
    </head><body>`);
    w.document.write(printContent.innerHTML);
    w.document.write('</body></html>');
    w.document.close();
    w.focus();
    setTimeout(() => { w.print(); }, 600);
  }

  function downloadConfigurationSheet() {
    const BOM = '﻿';
    const headers = [
      t(lang, 'csvNo'),
      t(lang, 'csvProduct'),
      t(lang, 'csvCategory'),
      t(lang, 'csvConfig'),
      t(lang, 'csvQty'),
      t(lang, 'csvUnitPrice'),
      t(lang, 'csvTotal'),
    ];
    const rows = cart.map((item, idx) => [
      idx + 1,
      item.name,
      allProducts.find(p => p.id === item.productId)?.category || '',
      item.config,
      item.qty,
      item.unit,
      item.amount,
    ]);
    const summaryRows = [
      [],
      [t(lang, 'csvSubtotal'), '', '', '', totalQty, '', subtotal + totalDiscount],
      [t(lang, 'csvDiscount'), '', '', '', '', '', `-${totalDiscount}`],
      [t(lang, 'csvTotal'), '', '', '', '', '', subtotal],
    ];

    const allRows = [headers, ...rows, ...summaryRows];
    const csvContent = BOM + allRows
      .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${quoteNumber}_configuration.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      {/* Toolbar */}
      <div className="quote-toolbar">
        <button className="btn btn-secondary btn-sm" onClick={() => setPage('complete')}>
          ← {t(lang, 'back')}
        </button>
        <button className="btn btn-secondary btn-sm" onClick={downloadConfigurationSheet}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          {t(lang, 'downloadCSV')}
        </button>
        <button className="btn btn-primary btn-sm" onClick={downloadPDF}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2H14L20 8V22A2 2 0 0 1 18 24H6A2 2 0 0 1 4 22V4A2 2 0 0 1 6 2Z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
          {t(lang, 'downloadPDF')}
        </button>
      </div>

      {/* Quote sheet */}
      <div id="quote-sheet-print">
        <div className="quote-sheet">
          {/* Header */}
          <div className="quote-sheet-header">
            <div>
              <div className="quote-sheet-brand">
                THIRDWAVE <span>×</span> Dospara
              </div>
              <div className="quote-sheet-title">
                {t(lang, 'quotationTitle')}
              </div>
            </div>
            <div className="quote-meta">
              <p><b>{t(lang, 'quoteNumber')}:</b> {quoteNumber}</p>
              <p><b>{t(lang, 'quoteDate')}:</b> {today}</p>
              <p><b>{t(lang, 'quoteValid')}:</b> {validUntil}</p>
              <p><b>{t(lang, 'quoteItems')}:</b> {cart.length} {t(lang, 'items')}</p>
            </div>
          </div>

          {/* Parties */}
          <div className="quote-parties">
            <div className="quote-party">
              <h4>{t(lang, 'quoteTo')}</h4>
              <p>
                <strong>{t(lang, 'quoteToName')}</strong><br />
                {t(lang, 'quoteToAddress')}
              </p>
            </div>
            <div className="quote-party">
              <h4>{t(lang, 'quoteFrom')}</h4>
              <p>
                <strong>THIRDWAVE Corp. / Dospara</strong><br />
                {t(lang, 'quoteFromAddress')}
              </p>
            </div>
          </div>

          {/* Line items */}
          <div className="quote-table-wrap">
            <table className="quote-table">
              <thead>
                <tr>
                  <th style={{ width: 40 }}>#</th>
                  <th>{t(lang, 'quoteProduct')}</th>
                  <th>{t(lang, 'quoteConfig')}</th>
                  <th style={{ width: 60, textAlign: 'center' }}>{t(lang, 'quoteQty')}</th>
                  <th style={{ width: 120, textAlign: 'right' }}>{t(lang, 'quoteUnit')}</th>
                  <th style={{ width: 130, textAlign: 'right' }}>{t(lang, 'quoteAmount')}</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item, idx) => (
                  <tr key={item.cartId}>
                    <td>{idx + 1}</td>
                    <td>
                      <strong style={{ fontSize: 13 }}>{item.name}</strong>
                      {item.compatWarnings && item.compatWarnings.length > 0 && (
                        <div style={{ fontSize: 11, color: '#CC0011', marginTop: 3 }}>
                          ⚠️ {item.compatWarnings.length} {t(lang, 'warnings')}
                        </div>
                      )}
                    </td>
                    <td style={{ color: '#6B7C93', fontSize: 12 }}>{item.config}</td>
                    <td style={{ textAlign: 'center' }}>{item.qty}</td>
                    <td style={{ textAlign: 'right' }}>{yen(item.unit)}</td>
                    <td style={{ textAlign: 'right', fontWeight: 700 }}>{yen(item.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary */}
          <div className="quote-summary-block">
            <p>{t(lang, 'quoteSubtotal')}: <strong>{yen(subtotal + totalDiscount)}</strong></p>
            <p style={{ color: '#047857' }}>{t(lang, 'quoteDiscount')}: <strong>− {yen(totalDiscount)}</strong></p>
            <p>{t(lang, 'quoteTax')}: <strong>{t(lang, 'taxIncluded')}</strong></p>
            <h2>{t(lang, 'quoteTotal')}: {yen(subtotal)}</h2>
          </div>

          {/* Notes */}
          <div className="quote-notes-block">
            <h4>{t(lang, 'quoteNotesTitle')}</h4>
            <p>{t(lang, 'quoteNotes')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
