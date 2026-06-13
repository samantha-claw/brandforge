# BrandForge

> Open-source brand-first website builder. One codebase → many branded ecommerce sites.

Each tenant ships a storefront derived from a `brand.json` token file plus a feature-flag configuration. Merchant admin is shared but themable. Powere by Next.js 15, Tailwind v4, Prisma, and a few surprises from the world's finest brand sites.

## Why?

Building a brand site is a hundred small decisions. The decisions are repeatable. BrandForge captures the patterns, leaves the brand surface to the brand.

Read the full design plan in [`/home/azureuser/agency/plan/builder-plan.md`](https://github.com/samantha-claw/brandforge). Brand-patterns research in [`brand-patterns.md`](./docs/brand-patterns.md).

## Quickstart

```bash
pnpm install
pnpm --filter @brandforge/brand-tokens build
pnpm --filter storefront dev
# visit http://localhost:3000/atelier-noir
```

## Workspaces

```
apps/
  storefront/    # customer-facing site
  admin/         # merchant backoffice
packages/
  brand-tokens/  # brand.json schema, loader, Theme provider
  ui-storefront/ # MegaMenu, FeatureRail, ProductCard, PDPStickyInfo, ...
  ui-admin/      # ProductEditor, DimensionComposer, BrandTokenPicker, ...
  commerce/      # provider abstraction: listProducts, getProduct, createOrder, ...
  db/            # Prisma schema + migrations + seed
  config/        # shared TS config
config/
  features.config.ts   # all features + tier
  tenant.example.json  # example tenant config
brands/
  _default/brand.json  # safe starting tokens
  atelier-noir/brand.json  # demo tenant (Phase 1)
```

## Tiers

| Tier | Features                                                                                              |
|------|-------------------------------------------------------------------------------------------------------|
| core | mega-menu, feature-rail, related-products, inventory-low-stock, search-postgres-fts                   |
| growth | core + reviews, wishlist, arabic-rtl, multi-currency, metaobject-fields, role-based-admin, ...     |
| scale | growth + abandoned-cart-email, audit-log, gift-cards, subscriptions, pos-light                        |

See `config/features.config.ts` for the source of truth.

## Status

**Phase 0 — scaffold & brand tokens.** Tracking in `/home/azureuser/agency/plan/builder-plan.md`.

## License

MIT — see `LICENSE`.

## Built by

Mustafa (@Aalalshikh) + Hermes Agent (autonomous overnight session, June 2026).
