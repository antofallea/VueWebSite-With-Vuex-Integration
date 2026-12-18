# RAM Ricambi Pro — Vue 3 + Vuex 4 Automotive Parts Storefront

A production-grade **Vue 3 + Vuex 4** Single Page Application for browsing and ordering B2B/B2C automotive spare parts (AGM/EFB batteries, Low-SAPS synthetic lubricants, LPR Samko braking kits, full service kits, and EST additives).

## Key Features

- **Modular Vuex 4 Store (`src/store/`)**:
  - `catalog` module: 12 structured OEM automotive SKUs with compatibility tags, technical specs, stock tracking, multi-criteria filtering (category, vehicle brand, live SKU/model search, wishlist), and dynamic sorting (`featured`, `price-asc`, `price-desc`, `rating`).
  - `cart` module: persistent `localStorage` cart state, quantity steppers with stock capping, promo code engine (`RAM10` -10%, `OFFICINA15` -15% B2B, `FREESHIP`), dynamic free-shipping threshold progress bar (€150), accurate Italian VAT (22%) invoice calculation, and persistent local order history.
- **Dual Shopping Modes**:
  - **Visual Catalog Grid** (`ProductsList.vue`) with brand logo quick filters, badges, ratings, wishlist toggle, and inline cart steppers.
  - **B2B Workshop Quick-Order Matrix** (`ProductsOrder.vue`) for fast SKU-by-SKU bulk ordering.
- **Interactive Quick-View & Checkout** (`PopUp.vue`, `ShoppingCart.vue`):
  - Technical datasheet modal with full OEM specs and vehicle compatibility chips.
  - Full checkout summary with SweetAlert2 confirmation dialogs and digital order receipt modal.

## Project Setup

```bash
npm install
npm run serve
```

### Production Build & Linting

```bash
npm run build
npm run lint
```

## Promo Codes (Demo)
- `RAM10` — 10% welcome discount
- `OFFICINA15` — 15% B2B workshop discount
- `FREESHIP` — Free 24/48h express shipping
