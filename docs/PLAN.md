# Brand-First Website Builder — Implementation Plan

> Audience: Mustafa (solo dev, zero budget, multi-tenant brand ecommerce).
> Status: Ready for greenlight. Will start coding as soon as this lands.
> Source evidence: `/home/azureuser/agency/research/brand-patterns.md` + Mustafa's prior art (ATELIER-NOIR, fairshare-web, radiant-haven).

---

## 0. Premise

**One codebase → many branded ecommerce sites.** Each tenant ships a storefront derived from a `brand.json` token file plus a feature-flag configuration. Merchant admin is shared but themable.

Borrowing the Spine: Tailwind v4 + CSS-variable theming (radiant-haven's constitution), audience-folder mega-menu, dimension-as-first-class-entity, canonical PDP info sequence, `<FeatureRail />` editorial primitive, provider abstraction boundary at `commerce/*.ts` (vercel/commerce pattern), facet model (Vendure), widget injection zones (Medusa).

---

## 1. Repo layout (monorepo, pnpm workspaces)

```
brandforge/                          # repo name
├── apps/
│   ├── storefront/                  # customer-facing site (Next.js 15 App Router)
│   │   ├── app/
│   │   │   ├── (storefront)/
│   │   │   │   └── [tenant]/
│   │   │   │       ├── page.tsx     # home
│   │   │   │       ├── collections/[slug]/page.tsx   # PLP
│   │   │   │       ├── products/[handle]/page.tsx    # PDP
│   │   │   │       ├── stories/[slug]/page.tsx       # editorial
│   │   │   │       ├── cart/page.tsx
│   │   │   │       └── checkout/page.tsx
│   │   │   └── layout.tsx           # <BrandProvider>, i18n, theme
│   │   ├── components/              # storefront UI primitives
│   │   ├── lib/
│   │   └── next.config.ts
│   │
│   ├── admin/                       # merchant backoffice (Next.js 15 same monorepo)
│   │   ├── app/
│   │   │   ├── (auth)/login
│   │   │   ├── (dashboard)/
│   │   │   │   ├── products/
│   │   │   │   ├── collections/
│   │   │   │   ├── stories/         # editorial blocks
│   │   │   │   ├── orders/
│   │   │   │   ├── customers/
│   │   │   │   ├── brand/           # brand token editor
│   │   │   │   ├── features/        # feature flags toggle
│   │   │   │   └── settings/
│   │   └── components/
│   │
│   └── docs/                        # storybook + docs + token playground
│
├── packages/
│   ├── brand-tokens/                # brand.json schema + loader + types
│   │   ├── schema.ts                # Zod schema
│   │   ├── loader.ts                # read brand.json, generate CSS vars
│   │   ├── Provider.tsx             # <BrandProvider tenantId>
│   │   ├── use-brand.ts             # hook for tokens, voice, locales
│   │   └── brands/_default.json     # safe starting tokens
│   │
│   ├── ui-storefront/               # storefront primitives (Button, Card, MegaMenu...)
│   │   ├── src/
│   │   │   ├── MegaMenu/
│   │   │   ├── FeatureRail/
│   │   │   ├── ProductCard/
│   │   │   ├── PDPStickyInfo/
│   │   │   ├── DisclosureRow/
│   │   │   ├── EditorialRail/       # Aesop's "Favoured formulations"
│   │   │   └── HeroCampaign/        # type-led or image-led
│   │   └── package.json
│   │
│   ├── ui-admin/                    # merchant backoffice primitives
│   │   ├── src/
│   │   │   ├── ProductEditor/
│   │   │   ├── DimensionComposer/
│   │   │   ├── BrandTokenPicker/
│   │   │   ├── FacetManager/
│   │   │   ├── EditorialComposer/   # drag-drop block builder
│   │   │   ├── MegaMenuEditor/
│   │   │   └── Table.tsx
│   │   └── package.json
│   │
│   ├── commerce/                    # provider abstraction boundary
│   │   ├── src/
│   │   │   ├── types.ts             # Product, Variant, Order, etc.
│   │   │   ├── interface.ts         # Commerce interface
│   │   │   ├── prisma/              # default impl (Postgres)
│   │   │   ├── medusa/              # adapter — Phase 4+
│   │   │   └── saleor/              # adapter — Phase 4+
│   │   └── package.json
│   │
│   ├── db/                          # Prisma schema + migrations + seed
│   │   ├── schema.prisma
│   │   ├── migrations/
│   │   └── seed.ts
│   │
│   ├── auth/                        # NextAuth v5 shared config
│   │
│   └── config/                      # shared TS config (tsconfig.base.json)
│
├── config/
│   ├── features.config.ts           # all available features + tier
│   ├── tenant.example.json          # example tenant config
│   └── eslint/
│
├── .github/workflows/ci.yml        # lint + typecheck + build
├── package.json                     # workspace root
├── pnpm-workspace.yaml
├── turbo.json                        # build pipeline (optional)
└── README.md
```

**Why pnpm workspaces over Turborepo at MVP**: zero infra overhead. Add Turborepo in Phase 2 when there are 4+ packages.

---

## 2. Tech stack (locked, no negotiation)

| Layer | Choice | Reason |
|-------|--------|--------|
| Framework | **Next.js 15 (App Router)** + React 19 | Mustafa uses it. Server components ⟂ multi-tenant. |
| Language | **TypeScript strict** | type-safety for tenant tokens |
| Styling | **Tailwind v4** (`@theme inline` + CSS vars) | brand tokens reach CSS natively — radiant-haven's way |
| Component base | **shadcn/ui (New York, neutral)** | commodity primitives (Button, Modal, Drawer) — leaves brand-distinctive to us |
| Motion | **Framer Motion** | already in radiant-haven + ATELIER-NOIR sketches |
| i18n / RTL | **next-intl** | fairshare-web already has Arabic RTL working |
| Schema | **Zod** | for `brand.json` and form validation |
| ORM | **Prisma** | will back the default `commerce/prisma/` adapter |
| DB | **PostgreSQL** (dev: docker-compose; prod: neon/supabase free tier) | real relational data |
| Auth | **NextAuth v5** | admin auth, supports role-based access (Phase 2) |
| Payments | **Stripe skeleton** | wallet is tier-3 feature, just structure Phase 1 |
| Email | **Resend** free tier or nodemailer+mailtrap | order confirmations, newsletter |
| Storage | **Vercel Blob** (or local FS in dev) | tenant logo, product media |
| Analytics | **Plausible** self-hosted or Umami | free, no cookie banner needed |
| Search | **Postgres FTS** at MVP, Algolia/Meilisearch in Phase 3 | costs zero |

---

## 3. Brand tokens system

### 3.1 File shape → `brand.json`

```jsonc
{
  "$schema": "https://brandforge.dev/schemas/brand.v1.json",
  "id": "atelier-noir",
  "name": "ATELIER NOIR",
  "handle": "atelier-noir",
  "locales": ["en-US", "ar-SA"],
  "defaultLocale": "en-US",
  "currencies": ["USD", "SAR"],
  "timezone": "Asia/Riyadh",

  "logo": { "mark": "/brands/atelier-noir/mark.svg", "wordmark": "/brands/atelier-noir/wordmark.svg" },

  "color": {
    "ink":        "#111111",
    "canvas":     "#ffffff",
    "soft-cloud": "#f5f5f5",
    "hairline":   "#cacacb",
    "mute":       "#707072",
    "charcoal":   "#39393b",
    "sale":       "#d30005",
    "accent":     "#7a5af8"
  },

  "type": {
    "display":   { "family": "Bebas Neue",     "weight": 400, "tracking": "0.01em" },
    "body":      { "family": "Inter",          "weight": 400, "lineHeight": 1.5 },
    "mono":      { "family": "JetBrains Mono", "weight": 400 }
  },

  "radius":    { "sm": "18px", "md": "24px", "lg": "30px" },
  "spacing":   { "1": "4px",  "2": "8px",   "3": "12px", "4": "16px", "8": "32px" },
  "shadow":    { "soft": "0 1px 2px rgba(0,0,0,.06)", "lift": "0 8px 24px rgba(0,0,0,.08)" },

  "motion":    { "durationFast": "120ms", "durationBase": "240ms", "easing": "cubic-bezier(.2,.6,.2,1)" },

  "voice":     "Editorial",        // Editorial | Utility | Playful | Technical
  "heroStyle": "image-led",        // image-led | type-led

  "pdFieldOrder": ["title","price","variant","add-to-cart","description","disclosure","related"]
}
```

### 3.2 Schema → `Zod`

```ts
export const BrandSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  handle: z.string().regex(/^[a-z0-9-]+$/),
  locales: z.array(z.string()).min(1),
  defaultLocale: z.string(),
  currencies: z.array(z.string()).min(1),
  timezone: z.string(),
  logo: z.object({ mark: z.string(), wordmark: z.string() }),
  color: z.record(z.string(), z.string().regex(/^#[0-9a-fA-F]{3,8}$/)),
  type: z.object({
    display: FontSchema, body: FontSchema, mono: FontSchema
  }),
  radius:    z.record(z.string(), z.string()),
  spacing:   z.record(z.string(), z.string()),
  shadow:    z.record(z.string(), z.string()),
  motion:    z.object({ durationFast: z.string(), durationBase: z.string(), easing: z.string() }),
  voice:     z.enum(["Editorial","Utility","Playful","Technical"]),
  heroStyle: z.enum(["image-led","type-led"]),
  pdFieldOrder: z.array(z.enum(["title","price","variant","add-to-cart","description","disclosure","related"]))
});
```

### 3.3 Loader → CSS variables

```ts
export async function loadBrand(tenantHandle: string) {
  const path = `${process.cwd()}/brands/${tenantHandle}/brand.json`;
  const raw = JSON.parse(await fs.readFile(path, "utf-8"));
  return BrandSchema.parse(raw);                  // throws on bad file
}

export function brandToCssVars(b: Brand) {
  return `:root{${Object.entries(b.color).map(([k,v])=>`  --${k}:${v};`).join("")}
:root{${Object.entries(b.radius).map(([k,v])=>`  --radius-${k}:${v};`).join("")}
:root{${Object.entries(b.shadow).map(([k,v])=>`  --shadow-${k}:${v};`).join("")}
:root{${Object.entries(b.motion).map(([k,v])=>`  --motion-${k}:${v};`).join("")}}
@font-face{font-family:${b.type.display.family};src:url(${b.logo.wordmark}) format('woff2');}`;
}
```

### 3.4 Provider + hook

```tsx
// packages/brand-tokens/Provider.tsx
export function BrandProvider({ tenantId, children }: { tenantId: string; children: ReactNode }) {
  const [brand, setBrand] = useState<Brand | null>(null);
  useEffect(() => { loadBrand(tenantId).then(setBrand); }, [tenantId]);
  if (!brand) return null;
  return (
    <BrandContext.Provider value={brand}>
      <style id="brand-vars" dangerouslySetInnerHTML={{ __html: brandToCssVars(brand) }} />
      {children}
    </BrandContext.Provider>
  );
}

export const useBrand = () => {
  const b = useContext(BrandContext);
  if (!b) throw new Error("useBrand must be inside <BrandProvider>");
  return b;
};
```

Components consume tokens via Tailwind utilities like `bg-[var(--ink)]` (Tailwind v4 resolves `var()` natively) — no Tailwind config fork per tenant.

---

## 4. Data model (Prisma, Vendor-faithful)

### 4.1 Entities

| Entity | Key fields | Notes |
|--------|-----------|-------|
| **Tenant** | id, handle, name, plan (core/growth/scale), brandJsonPath, createdAt | one row per customer site |
| **User** | id, tenantId, email, role (`OWNER`/`ADMIN`/`EDITOR`/`VIEWER`) | multi-tenant safe |
| **Locale** | tenantId, code (en-SA), direction (ltr/rtl), label | per-tenant |
| **Currency** | tenantId, code (SAR), symbol, rate, decimals | per-tenant |
| **Brand** | (derived from brand.json, not in DB) | source of truth = file |
| **Category** | id, tenantId, parentId (tree), handle, name[i18n], depth, position | tree structure |
| **Collection** | id, tenantId, handle, name[i18n], description[i18n], heroAssetId, rule (`MANUAL`/`AUTOMATED_TAGGED`), products[] | both manual + auto |
| **Product** | id, tenantId, handle, status (`DRAFT`/`ACTIVE`/`ARCHIVED`), title[i18n], description[i18n], vendor, categoryIds[], collectionIds[], tags[], dimensions (see 4.2), assets[], variants[], meta | the core |
| **ProductVariant** | id, productId, sku, price, compareAtPrice, currency, inventoryQty, options ({size, color, scent}) | per SKU |
| **Asset** | id, tenantId, url, alt, width, height, type (`IMAGE`/`VIDEO`/`PDF`) | |
| **Dimension** | id, tenantId, key (`material`/`scent_family`/`stone`), label, values (`tree`, `wool`, `woody`, ...) | typed, AC-native |
| **DimensionValue** | (inline in Dimension.values[] for MVP) | |
| **EditorialBlock** | id, tenantId, page (`HOME`/`COLLECTION`), position, type (`HeroCampaign`/`FeatureRail`/`EditorialMosaic`/`Story`/`Newsletter`/`Lookbook`), config (json per block type) | the page composer |
| **Page** | id, tenantId, handle, slug, type (`STORY`/`POLICY`/`LANDING`), body (json: blocks[]) | CMS pages |
| **Order** | id, tenantId, number, customerEmail, currency, items[], totals, status (`PENDING`/`PAID`/`FULFILLED`/`REFUNDED`), shippingAddress, billingAddress | |
| **Customer** | id, tenantId, email, name, locale, currency, acceptsMarketing | |
| **FeatureFlag** | tenantId, key (`reviews`/`wishlist`/`arabic-rtl`), enabled (bool), config (json) | runtime override of `features.config.ts` |
| **AuditLog** | id, tenantId, actorUserId, entity, entityId, action, diffJson, createdAt | Phase 2 |

### 4.2 Dimensions — the brand-distinctive part

Dimensions are first-class entities. Example for Allbirds-style shoe store:

```json
{
  "dimensions": [
    { "key": "material",      "label": "Material",  "values": ["tree","wool","canvas","terralux"] },
    { "key": "activity",      "label": "Activity",  "values": ["running","everyday","lounge"]    },
    { "key": "carbon_score",  "label": "Carbon",    "values": ["low","med","high"]              }
  ]
}
```

For a fragrance tenant (Aesop-style):

```json
{
  "dimensions": [
    { "key": "scent_family",  "label": "Scent",     "values": ["woody","floral","green","citrus","spice"] },
    { "key": "concentration", "label": "Type",      "values": ["EDP","EDT","parfum"] },
    { "key": "longevity",     "label": "Longevity", "values": ["light","moderate","long"] }
  ]
}
```

Product variants reference dimensions → filter chips + dedicated dimension landing pages (`/collections/material/wool`) come "free."

### 4.3 EditorialBlock config

Composer's block types — each has a typed config:

| Block | Config shape | Inspired by |
|-------|--------------|-------------|
| `HeroCampaign` | `{ image, headline, subline, cta, ctaHref, eyebrow, alignment }` | Aesop / Floyd |
| `FeatureRail` | `{ heading, subline, productHandles[], ctaLabel, ctaHref }` | Aesop / Floyd / Acne |
| `EditorialMosaic` | `{ tiles: [{ image, headline, href, span }] }` | Aesop / Mansur |
| `Lookbook` | `{ cover, slides: [{ image, caption, hotspotProductHandles[] }] }` | Mansur |
| `StoryPage` | `{ slug, hero} + links to /stories/<slug>` | Mansur / Allbirds |
| `Newsletter` | `{ headline, subline, list }` | Universal |
| `PromoStrip` | `{ message, href?, dismissible }` | Mansur marquee |
| `RawHTML` | `{ html }` (admin-only, sanitized) | Escape hatch |

Block-based composer (drag-drop) ships in Phase 2, MVP uses a JSON-file fallback.

---

## 5. Feature flags (build + runtime tier)

`config/features.config.ts`:

```ts
export const FEATURES = {
  reviews:                 { tier: "growth", default: false, desc: "Customer reviews on PDP" },
  wishlist:                { tier: "core",   default: false, desc: "Save-for-later" },
  "mega-menu":             { tier: "core",   default: true,  desc: "Audience-folder mega-menu" },
  "feature-rail":          { tier: "core",   default: true,  desc: "<FeatureRail /> editorial block" },
  "arabic-rtl":            { tier: "core",   default: false, desc: "Arabic locale + RTL layout" },
  "multi-currency":        { tier: "growth", default: false, desc: "Sell in >1 currency per tenant" },
  "inventory-low-stock":   { tier: "growth", default: true,  desc: "Show low-stock badge" },
  "related-products":      { tier: "core",   default: true,  desc: "PDP cross-sell rail" },
  "abandoned-cart-email":  { tier: "scale",  default: false, desc: "Re-engagement email cron" },
  "metaobject-fields":     { tier: "growth", default: false, desc: "Admin-defined custom fields per product type" },
  "audit-log":             { tier: "scale",  default: false, desc: "Merchant admin audit trail" },
  "role-based-admin":      { tier: "growth", default: false, desc: "OWNER / EDITOR / VIEWER roles" },
  "search-postgres-fts":   { tier: "core",   default: true,  desc: "Use Postgres FTS for catalog search" },
  "analytics-plausible":   { tier: "growth", default: false, desc: "Plug Plausible into storefront" },
  "cookie-consent":        { tier: "growth", default: false, desc: "GDPR/CCPA banner" },
  "gift-cards":            { tier: "scale",  default: false, desc: "Sell & redeem gift cards" },
  "subscriptions":         { tier: "scale",  default: false, desc: "Subscription products (Phase 4)" },
  "pos-light":             { tier: "scale",  default: false, desc: "Tablet POS for staff (Phase 4)" },
} as const;

export type FeatureKey = keyof typeof FEATURES;
export type Tier       = "core" | "growth" | "scale";
```

Tier map (which tiers include which features):

| Tier | Customer promise | Includes |
|------|------------------|----------|
| **core**   | Brand storefront, catalog, cart, checkout, basic admin | mega-menu, feature-rail, related-products, inventory-low-stock, search-postgres-fts |
| **growth** | + Marketing & conversion layers | reviews, wishlist, arabic-rtl, multi-currency, metaobject-fields, role-based-admin, analytics-plausible, cookie-consent |
| **scale**  | + Operational & retention | abandoned-cart-email, audit-log, gift-cards, subscriptions, pos-light |

Tenant toggle at runtime via `FeatureFlag` table overrides the build-time default. Storefront components check via `<Feature feature="reviews">{...}</Feature>` wrapper.

---

## 6. Storefront UX (what gets painted with the tokens)

### 6.1 Page taxonomy
- **Home** — composed of `EditorialBlock[]` + featured collection rail
- **Collection / PLP** — H1, paragraph, filter sidebar/drawer + sort + grid
- **Product / PDP** — canonical sequence (see §6.2)
- **Story** — `/stories/[slug]` (long-form content pages, Mansur / Allbirds style)
- **Cart** — line items, totals, upsell rail
- **Checkout** — multi-step (address → shipping → payment) via Stripe
- **Account / Orders** — basic customer self-service (Phase 2)

### 6.2 Canonical PDP info sequence (from brand research, 5/5 convergence)

```
[ Gallery (left)         ] [ Sticky info (right)                       ]
[                        ] [ Title                                      ]
[                        ] [ Price (or member/sale pair)                ]
[                        ] [ Variant selector 1 (color/material swatches)]
[                        ] [ Variant selector 2 (size/scent pills)       ]
[                        ] [ Quantity stepper                           ]
[                        ] [ Add to Cart / Waitlist                     ]
[                        ] [ Description paragraph                      ]
[                        ] [ Disclosure accordion rows:                  ]
[                        ]   ├ Materials                                ]
[                        ]   ├ Dimensions                               ]
[                        ]   ├ Care                                     ]
[                        ]   ├ Shipping                                 ]
[                        ]   └ Size / Fit                               ]
[ Below the fold                                                     ]
[ Brand-specific block: material story / scent notes / kit add-ons   ]
[ Reviews tab (Phase 2)                                             ]
[ Complete-the-look / related rail (<FeatureRail />)                 ]
```

`brand.pdFieldOrder` from `brand.json` lets tenants reorder, but block types are constrained.

### 6.3 Mega-menu primitive (the steal #1)

```tsx
type Audience = { slug: string; label: string; href: string };
type FeaturedRow = { label: string; href: string; image?: string };

type MegaMenuProps = {
  audiences: Audience[];
  categoriesByAudience: Record<string, { slug: string; label: string; href: string }[]>;
  featuredRowsByAudience?: Record<string, FeaturedRow[]>;
};

function MegaMenu({ audiences, categoriesByAudience, featuredRowsByAudience = {} }: MegaMenuProps) {
  return (
    <nav className="border-b" style={{ borderColor: "var(--hairline)" }}>
      {audiences.map(a => (
        <Dropdown key={a.slug}>
          <DropdownTrigger>{a.label}</DropdownTrigger>
          <DropdownPanel>
            {featuredRowsByAudience[a.slug] && <FeatureRowList items={featuredRowsByAudience[a.slug]} />}
            <Columns items={categoriesByAudience[a.slug] ?? []} />
          </DropdownPanel>
        </Dropdown>
      ))}
    </nav>
  );
}
```

---

## 7. Admin UX

### 7.1 Dashboard nav
```
BrandForge / [Tenant Switcher]
├ Dashboard           tiles: today's orders, low stock, recent activity
├ Products            list + bulk actions
├ Collections         list + manual + automated rules editor
├ Categories          tree editor
├ Stories / Pages     block composer
├ Orders              table
├ Customers           list
├ Brand               ← brand token picker (logo upload, color tiles, font picker, voice selector)
├ Dimensions          ← dimension manager (typed enum per dimension)
├ Features            ← tier defaults + per-tenant toggle matrix
├ Inventory           (Phase 2)
├ Marketing           (Phase 2 — email campaigns)
└ Settings            shop policies, payments, shipping, locale/currency
```

### 7.2 Product editor — sidebar field groups (Saleor/Medusa-inspired)

```
┌─ Title bar ──────────────────────────────────────────────────────┐
│  Product handle: atelier-noir/oversized-wool-coat    [Save] [⋯]  │
└──────────────────────────────────────────────────────────────────┘
┌── Tabs ────┬─────────────────────────────────────────────────────┐
│ Basics     │ Title [en] [ar]                                     │
│ Media      │ Description [en] [ar] (rich text)                     │
│ Variants   │ Vendor                                              │
│ Pricing    │ Category (tree picker)                              │
│ Inventory  │ Tags                                                │
│ SEO        │ ── Dimensions (per tenant schema) ──                │
│ Metafields │ Material: [Tree ▾]                                  │
│ Related    │ Scent:  [Woody ▾]                                   │
│ Schedule   │ Activity: [Everyday ▾]                              │
│            │                                                     │
└────────────┴─────────────────────────────────────────────────────┘
```

The Metafields section is dynamic — tenant admin adds custom fields there (stone, year, edition…). Comes free with "metaobject-fields" feature flag.

---

## 8. Phased delivery (4 phases)

### Phase 0 — Scaffold & foundation (1 day)
- Repo on GitHub (samantha-claw/brandforge), pnpm workspaces, base config
- packages/brand-tokens (schema, loader, Provider, hook) — verified with `atelier-noir` seeded tenant
- packages/ui-storefront skeleton (HeroCampaign, MegaMenu stub)
- packages/ui-admin skeleton (ProductEditor stub)
- README with quickstart
- CI: typecheck + lint

### Phase 1 — Catalog admin + tokenized storefront (1–2 weeks)
- Prisma schema (full §4.1) + migration + seed
- packages/commerce/* (Prisma adapter for now)
- Admin: login (NextAuth credentials for MVP), Tenant switcher, Products list + editor (basics/media/pricing/inventory/SEO), Categories (tree), Collections (manual), Dimensions manager, Brand token picker, Feature flag toggles
- Storefront: Tenant resolver at `[tenant]` route, `<BrandProvider>`, Home (HeroCampaign + FeatureRail), PLP (filter sidebar via dimensions, sort, grid), PDP (canonical sequence), Cart (no checkout yet)
- Seed: 1 demo tenant (`atelier-noir`) with 8 products across 3 categories

**Screenable artifact**: visit `localhost:3000/atelier-noir` → see a brand-themed storefront. Edit a product in admin → see it update.

### Phase 2 — Checkout, customer accounts, editorial composer (2 weeks)
- Stripe checkout skeleton (test mode keys)
- Customer accounts: order history, addresses
- Block-based page composer (drag-drop with dnd-kit)
- MegaMenu visual editor
- Stories/Editorial CMS pages
- FeatureFlag admin UI
- Email (Resend or nodemailer) for order confirmations
- AuditLog

### Phase 3 — Growth features & provider abstraction (2 weeks)
- Wishlist, Reviews, Related products engine
- Arabic-RTL locale per tenant
- Multi-currency
- Metafields admin
- Cookie consent + Plausible
- `commerce/medusa-adapter` & `commerce/saleor-adapter` skeletons (interfaces only, no full impl)

### Phase 4 — Scale features (2–3 weeks, optional)
- Abandoned-cart email cron
- Gift cards
- Subscription products
- POS-lite (tablet)

---

## 9. Open questions (asking Mustafa in the morning)

Defaults are rubber-stamp-able.

1. **Repo name?** → *default*: `brandforge` (handle `samantha-claw/brandforge`)
2. **Keep Supabase or move to self-hosted Postgres?** → *default*: self-hosted Postgres (Docker for dev, Neon free tier for prod)
3. **Should `email` be `email` or `mail`?** → ok, just asking.
4. **Token loading: brand.json on disk vs DB?** → *default*: file on disk (clean git-ops) + Brand admin UI writes back. Compose with `apps/admin/brand` editor later.
5. **Wait for Vercel Blob or use local FS at MVP?** → *default*: local FS (`public/brands/<tenant>/`) at MVP — Vercel Blob adapter later

---

## 10. Risk register

| Risk | Likelihood | Mitigation |
|------|-----------|------------|
| Tailwind v4 still moving | Med | Pin minor, follow release notes weekly |
| Multi-tenant data leak | High | DB queries always start `where tenantId = ...`, ESLint rule blocks raw `prisma.product.*` outside `commerce/` |
| RTL bugs after Phase 1 | Med | `dir` attribute at root + RTL-aware components from day 1 |
| Stripe / payment complexity | Med | Skeleton only in Phase 2, real impl deferred to Phase 3 |
| Solo dev burnout | High | Each phase ships a screencast / link, momentum > features |

---

## 11. Immediate next actions (after greenlight)

1. `gh repo create samantha-claw/brandforge --public --clone`
2. Push initial scaffold (`phase 0` artifact)
3. Cron schedule for nightly awareness + plan review
4. Send karma-good-night message to Mustafa
