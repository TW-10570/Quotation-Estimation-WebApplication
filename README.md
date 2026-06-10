# Dospara × THIRDWAVE — Corporate BTO Quotation System

A full-featured B2B quotation management web application for THIRDWAVE corporate sales staff. Allows staff to browse Dospara BTO products, configure custom builds, check hardware compatibility, compare products side-by-side, and generate professional client-ready quotation documents — all in one bilingual (EN/JA) interface.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Getting Started](#getting-started)
5. [User Guide](#user-guide)
6. [Features](#features)
7. [Configuration & Customisation](#configuration--customisation)

---

## Project Overview

| Field | Detail |
|---|---|
| **Client** | THIRDWAVE Corp. × Dospara |
| **Type** | B2B Internal Sales Tool |
| **Users** | Corporate sales staff |
| **Languages** | English / Japanese (switchable live) |
| **Products** | 50 BTO products across 11 categories |
| **Deployment** | Static SPA — runs entirely in the browser, no backend required |

### What it does

Sales staff use this tool to walk customers through a guided workflow:

```
Login → Dashboard → Index Matrix → Product List → Specs & Config → Cart → Readiness Check → Quotation PDF
```

At each step they can filter, configure, compare, and ultimately generate a branded PDF quotation and CSV configuration sheet to send to the client.

---

## Tech Stack

### Core Framework

| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 14.2.5 | App framework (App Router, static export) |
| **React** | 18.3.1 | UI component library |
| **TypeScript** | 5.x | Type safety across all files |

### State Management

| Technology | Version | Purpose |
|---|---|---|
| **Zustand** | 4.5.4 | Lightweight global state (cart, page, filters, compare, modals) |

### Styling

| Technology | Purpose |
|---|---|
| **CSS Custom Properties** | Design system tokens (colours, spacing, shadows, radii) |
| **Plain CSS** (globals.css) | All component styles — no CSS-in-JS or utility framework |
| **DM Sans / DM Mono** | Google Fonts — UI text and monospace figures |

### No extra runtime dependencies

The app uses zero third-party UI libraries. PDF generation uses the browser's native `window.print()` API via a popup window. CSV download uses the `Blob` API with a UTF-8 BOM for Japanese Excel compatibility.

### Development Tools

| Tool | Purpose |
|---|---|
| **@types/react** | React type definitions |
| **@types/node** | Node.js type definitions |
| **next/image** | Optimised image loading from Dospara CDN |

---

## Project Structure

```
quotation-system/
├── app/
│   ├── globals.css            # Entire design system — CSS vars, components, responsive
│   ├── layout.tsx             # Root HTML layout, font loading, metadata
│   └── page.tsx               # Next.js entry → renders <App />
│
└── src/
    ├── types/
    │   └── index.ts           # TypeScript interfaces (Product, CartItem, CompatWarning, etc.)
    │
    ├── lib/
    │   ├── i18n.ts            # Full EN/JA bilingual dictionary + t() helper
    │   └── utils.ts           # Business logic: pricing, delivery, compat check, compare score
    │
    ├── data/
    │   └── products.ts        # 50 products with Japanese specs and Dospara CDN image URLs
    │
    ├── store/
    │   └── useAppStore.ts     # Zustand store — all global state and actions
    │
    └── components/
        ├── App.tsx            # Main SPA router — conditionally renders current page
        ├── layout/
        │   ├── Topbar.tsx         # Sticky header — branding, nav tabs, lang toggle, cart button
        │   ├── WizardBreadcrumb.tsx  # 6-step progress indicator
        │   └── CompareDrawer.tsx  # Side drawer — compare up to 3 products with scoring
        ├── modals/
        │   ├── Toast.tsx          # Fixed-position notification
        │   ├── LoginModal.tsx     # "Signing in…" spinner overlay
        │   └── QuoteCreateModal.tsx  # "Creating quotation…" spinner overlay
        └── pages/
            ├── LoginPage.tsx      # Split-panel login form
            ├── DashboardPage.tsx  # Category grid, KPI cards, search, cart banner
            ├── IndexPage.tsx      # CPU × GPU matrix + sidebar filters + result panel
            ├── ProductsPage.tsx   # Full product list with grid/list toggle, sort, filter
            ├── SpecsPage.tsx      # Spec table, customisation options, compat warnings
            ├── CartPage.tsx       # Cart items, qty controls, order summary
            ├── CompletePage.tsx   # Readiness checklist, compat review, action buttons
            └── QuotationPage.tsx  # Printable quotation sheet, PDF + CSV download
```

---

## Getting Started

### Prerequisites

- **Node.js** 18 or later
- **npm** 9 or later (comes with Node.js)

### Installation

```bash
# 1. Navigate to the project folder
cd quotation-system

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open your browser at **http://localhost:3000**

### Other commands

```bash
# Production build
npm run build

# Run production build locally
npm start
```

### Demo login credentials

The login form is pre-filled with demo credentials. Simply click **Sign In** or **Continue with Demo Account** — no real authentication is required.

| Field | Value |
|---|---|
| Email | `admin@thirdwave.co.jp` |
| Password | `password` |

---

## User Guide

### Step 1 — Login

1. Open the app at `http://localhost:3000`.
2. Click **Sign In** (credentials are pre-filled) or click **Continue with Demo Account**.
3. A short "Signing in…" animation plays, then you land on the Dashboard.
4. Use the **EN / JA** toggle in the top-right at any time to switch the interface language.

---

### Step 2 — Dashboard

The dashboard is your home base.

- **Quick Search bar** — type a keyword (e.g. "RTX 5070", "Ryzen 7", "slim") and press Enter or click Search. Results open in the product list.
- **Category tiles** — click any category card (Desktop, Laptop, Storage, etc.) to jump straight to filtered products.
- **KPI cards** — at a glance: total products in the catalog, categories, in-stock count, and current cart size.
- **Cart banner** (appears when cart is not empty) — shows the current total and lets you jump directly to the cart or quotation.
- **Start Product Wizard** button — begins the guided 6-step workflow.

---

### Step 3 — Index Matrix

The Index Matrix page gives a structured overview of Desktop and Laptop products mapped by CPU tier (rows) and GPU tier (columns).

- **Left sidebar filters** — choose Desktop or Laptop, filter by CPU group, or filter by GPU group.
- **Matrix cells** — each cell shows products matching that CPU × GPU combination. Click any cell or product name to open the result panel below.
- **Result panel** — shows product cards for the selected cell. Click **View Details** to go to the spec page, or **Compare** to add to the compare drawer.
- **Direct search bar** — search by name or spec above the matrix for quick lookups.

---

### Step 4 — Product List

A full browseable catalog with powerful filters.

| Control | What it does |
|---|---|
| **Category checkboxes** (left sidebar) | Filter by product type (Desktop, Laptop, Memory, etc.) |
| **Price range checkboxes** | Filter by price bracket |
| **Search box** (top bar) | Live text filter on name, description, and specs |
| **Sort dropdown** | Sort by name, price ascending, or price descending |
| **Grid / List toggle** | Switch between card grid view and compact list view |
| **View Details** button | Opens the Specs & Configuration page for that product |
| **Compare** button | Adds the product to the Compare drawer (max 3) |

---

### Step 5 — Specs & Configuration

This page shows the full technical spec sheet and lets you configure the build before adding to cart.

**Spec table** (left panel)
- Displays all Japanese spec rows: CPU, GPU, Memory, SSD, OS, Display, Weight, Stock, etc.
- Stock and delivery information is shown with colour-coded badges.
- Compatibility warnings appear automatically if the system detects: integrated-GPU-only, limited storage, RAM/GPU mismatch, or a high-value system without extended warranty.

**Configuration panel** (right panel)
- **Quick Presets** — click Basic / Standard / Pro / Enterprise to auto-fill sensible upgrade selections.
- **Upgrade options** — individually choose Storage, Memory, Warranty, and OS upgrades from dropdowns.
- **Quantity** — use the +/− buttons to set how many units.
- **Internal Note** — add a free-text note (e.g. "for 3F server room") that appears on the quotation.
- **Price summary** — unit price and total update live as you change options.
- Click **Add to Cart** to add the configured item. You are taken to the cart automatically.

---

### Step 6 — Cart

Lists all configured items you have added.

- **Quantity controls** — use +/− to adjust quantities per line item.
- **Remove** — deletes a line item from the cart.
- **Compatibility warnings** per item — shown inline if the product had compat issues flagged during configuration.
- **Order summary** (right panel, sticky) — shows subtotal, corporate discount, and grand total.
- Click **Create Quotation** to proceed.

---

### Step 7 — Readiness Check (Complete)

After clicking Create Quotation, this screen runs a readiness checklist:

| Check | What is verified |
|---|---|
| Cart items | At least one item is in the cart |
| Compatibility | Whether any compat warnings are present |
| Pricing | Corporate discount applied correctly |
| Delivery | Stock and lead-time status reviewed |

If compatibility warnings exist, they are listed here with full detail. You can still proceed — you will be asked to confirm before moving to the quotation.

**Action buttons:**
- **View Client Quotation** — go to the printable quotation sheet.
- **Add More Products** — go back to the product list.
- **Edit Cart** — go back to the cart.

---

### Step 8 — Quotation

The final client-ready quotation document.

**Toolbar buttons:**

| Button | Action |
|---|---|
| **Download CSV** | Downloads a UTF-8 BOM CSV file (opens correctly in Japanese Excel) containing all line items, unit prices, totals, discount summary |
| **Download PDF** | Opens a clean print-styled popup window and triggers the browser's print/save-as-PDF dialog |

**Quotation sheet includes:**
- Auto-generated quotation number (e.g. `QT-20260610-4821`)
- Issue date and 30-day validity date
- Bill-to and issued-by party information
- Line items table with product name, configuration note, qty, unit price, amount
- Compatibility warning flags per line item
- Subtotal, corporate discount, tax status, and grand total
- Standard terms and notes block

---

### Product Comparison (Compare Drawer)

Available from any product card or spec page.

1. Click **Compare** on up to 3 products.
2. Click the **Compare (n)** button in the top navigation bar to open the drawer.
3. The drawer shows:
   - A 100-point composite score for each product (Performance 30 + Memory 20 + Storage 15 + Value 20 + Stock/Ship 10 + Compat 5)
   - Score verdict badge: Top Pick / Recommended / Standard / Consider Upgrade
   - Breakdown bar charts per scoring dimension
   - Detected strengths and weaknesses
   - A side-by-side spec comparison table
4. Click **View Details** on any compared product to go directly to its spec page.
5. Click **Clear All** to reset the comparison.

---

## Features

| Feature | Detail |
|---|---|
| Bilingual UI | Switch between English and Japanese at any time without page reload |
| 50 Products | Desktop (25), Laptop (12), Storage (3), Memory (4), CPU (2), Motherboard (3), Monitor (2), Network (1), Accessory (4), Audio (1), Tablet (1) |
| Corporate discount | Desktop 8%, Laptop 10%, other categories 8% — applied automatically |
| Compatibility engine | Checks integrated GPU, 500GB storage, 16GB RAM with high-end GPU, warranty on premium systems |
| Compare scoring | 100-point scale across 6 dimensions; winner auto-detected |
| PDF generation | Browser-native print popup — no third-party PDF library |
| CSV export | UTF-8 BOM encoding for correct rendering in Japanese Microsoft Excel |
| Cart persistence | Cart state survives page navigation within the session |
| Responsive layout | Adapts to desktop, tablet, and mobile screen sizes |
| No backend required | Fully client-side SPA — can be hosted on any static file server |

---

## Configuration & Customisation

### Adding or editing products

Edit `src/data/products.ts`. Each product follows this shape:

```ts
{
  id: 51,
  name: "Product Name",
  category: "Desktop",        // Desktop | Laptop | Storage | Memory | CPU | Motherboard | Monitor | Network | Accessory | Audio | Tablet
  spec: "desktop",
  brand: "THIRDWAVE",
  priceRange: "high",
  price: 199980,              // Price in JPY (before discount)
  url: "https://...",
  icon: "🖥️",
  desc: "Short description",
  specs: {
    "CPU": "AMD Ryzen 7 ...",
    "グラフィック": "NVIDIA GeForce RTX ...",
    "メモリ": "16GB DDR5",
    "SSD": "1TB M.2 NVMe",
    "在庫": "翌日出荷",        // Controls stock badge colour
    // ...any additional spec rows
  }
}
```

To add a product image, add its CDN URL to the `productImages` map in `src/lib/utils.ts` keyed by product `id`.

### Changing discount rates

Edit the `getDiscount()` function in `src/lib/utils.ts`:

```ts
export function getDiscount(p: Product): number {
  const map: Record<string, number> = { Desktop: 0.08, Laptop: 0.10 };
  return map[p.category] || 0.08;
}
```

### Adding UI strings

Edit `src/lib/i18n.ts`. Add your key to both the `enExtra` and `jaExtra` objects, then use `t(lang, 'yourKey')` in any component.

### Changing the default language

In `src/store/useAppStore.ts`, change:

```ts
lang: 'en',   // change to 'ja' for Japanese default
```
