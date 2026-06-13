# Brand Patterns for a Brand-First Website Builder — Research Brief

> Audience: Mustafa's parent agent. Goal: feed concrete patterns into the build plan for an open-source, multi-tenant, brand-respecting ecommerce foundation (Next.js 15, Tailwind v4, shadcn/ui, multi-tenant theming, feature flags).
>
> Method: read Mustafa's prior art (`ATELIER-NOIR/index.html`, `radiant-haven/specs/ui-modernization/*`, `fairshare-web`) for taste context, then web-scraped five live premium brand sites across four categories plus docs for four open-source commerce backends. No paid tooling, no screenshots — just patterns.

---

## 0. Mustafa's prior art — what flavours the builder already

| Source | What it signals about the brand surface |
|---|---|
| `ATELIER-NOIR/index.html` | Tokens-driven: `:root` CSS variables for ink/canvas/hairlines, two-font system (display Bebas Neue + UI Inter), strict spacing scale, 60px sticky primary nav over an "ATELIER NOIR" wordmark utility-bar. PDP layout is gallery-left + sticky info-right with disclosure rows, swatch dots + size pill grid, member-banner section. PLP uses filter chips + sort dropdown + sticky toolbar. This is the visual ground truth for what "premium-but-yours" should look like. |
| `radiant-haven` UI modernization spec | Tailwind token conventions are sacrosanct — `components/ui/` primitives shared across storefront + admin, all motion centralised in `components/motion/`, `next-intl` + RTL preserved, Magic MCP/21st.dev as pattern source. Critical path: primitives → storefront → admin. WCAG 2.1 AA, skeleton loaders, `prefers-reduced-motion` honored. |
| `fairshare-web` | Mature inline practical pattern: utility-bar + sticky dashed-border header, profile-subtitle computed from pathname (page-aware label, not hardcoded), mobile-drawer pattern, language switcher in-line with action icons, dark mode toggle. No admin app yet — that gap is exactly what brand-first fills. |

**Implication for the builder**: the brand-first foundation must expose the same primitives to *both* the storefront theme *and* the admin backoffice (single Tailwind token namespace, single motion vocabulary, single i18n surface), while letting each tenant swap fonts/colors/voice. Radiant Haven's spec is de facto the constitution.

---

## 1. Premium brand site patterns — comparative matrix

Sites studied live (Jun 2026): **Acne Studios** (clothing), **Aesop** (fragrance/cosmetics), **Allbirds** (shoes), **Mansur Gavriel** (bags/leather), **Floyd** (furniture).

| Site | Category | Hero treatment | Navigation | Product card anatomy | PDP sections | Collection/listing | Editorial blocks outside catalog | Distinctive trait |
|---|---|---|---|---|---|---|---|---|
| **Acne Studios** | Clothing | Full-bleed editorial fashion imagery (some video), serif/condensed type led overlay with photo subtitle, scrolled by section. No carousel — manual scroll "story" blocks. | Left-edge logo + center mega-menu bar (Woman/Man/Denim/Bags/Sale) + right cluster (search/account/bag). Mega-menu is columnar per gender with sub-feature rows ("The Soccer Capsule", "1996 Logo Essentials") above category links. | Image-only first; on hover shows alt colour thumbnail dots, name, price. Wishlist heart top-right. No badge styled-in (Sold out shown via pill). | Left vertical image gallery with thumbnail rail, right sticky info: title, price, color selector (named rows), size selector pill grid, then **accordion disclosure rows** (Materials, Care, Shipping, Size & Fit), suggested-completions strip. | Centered header with H1 collection name + description + filter toggle + sort. Grid 3-up desktop / 2-up tablet / 1-up mobile. Hidden filters behind drawer on small, sidebar on desktop. | "Services & Campaigns" — three editorial cards (Free shipping, ACNE PAPER PALAIS ROYAL gallery, GIFT CARD) interleaved between category rotators. Runway teaser rows. Live-chat + phone + email peeks with online/offline dots. | **Editorial density**: every collection page has a paragraph preview at the top describing the season's intent ("_Our signature Bucket Bag and Tote are designed to travel with you everywhere…_"). MPa Gavriel family. Acne folds this into the mega-menu as **named capsule rows**. |
| **Aesop** | Fragrance / cosmetics | Type-led full-bleed — single editorial photograph, generous whitespace, **serif heading as the hero**. CTA is a small underline link, never a button. Scroll reveals a vertical mosaic of editorial cards interleaved with product cards. | Top-bar is wordmark centered, nav items in text-only orbit ("Skin Hair Body Fragrance Home"). Search/account/bag icons right. No mega menu — clicking a section opens a slim accordion-expanding full-screen panel on desktop with image+item rows. | Image, product name (serif), short descriptor ("A gentle, invigorating gel cleanser"), never price on grid card. | Single image left, single column right: name, price, **radial segment selector** for variants (size in ml shown as labeled discs), quantity, Add-to-cart, long paragraph description, then disclosure rows (How to use, Ingredients, Aroma). | Minimalist featurettes ("Favoured formulations", "Twelve mesmeric Eaux de Parfum") that act as **curated rails** rather than full PLPs. Filter is rare — Aesop leans on discovery URLs and curated rails. | Heavy: filler paragraphs between every two rails ("Each Aesop store is a quiet sanctuary…"), botanical / poetry quotes (`'Fragrance is the voice of inanimate things.' — Mary Webb`), scrolling photography. | **Editorial rail-as-listing**: categories never appear as giant filterable grids; instead, rails of 4–6 hand-picked products with a small H2 and a "Discover" linkout. Builders should support a "rail" primitives as a first-class block, not just PLPs. |
| **Allbirds** | Shoes / apparel | Full-bleed lifestyle photo, ≤60vh on mobile, headline over image with a small "Shop Men/Shop Women" link pair rather than a single CTA. Hero is one image per landing — no rotation. | Top-bar promo strip "Free ground shipping over $100", then sticky nav with **mega-menu columns by gender**, each column grouped: Featured (New/Bestsellers), Shoes (Shop All/Sneakers/Slip Ons), Customer Favorites (named product list), Apparel & Accessories. Right: search, account, bag with count badge. | Image, name, **colour swatch dots** (3–8), price (sometimes with a strike-through if discounted). Sell-out flag is a small pill overlay. Hover swaps to alt colourway via swatch pick (not auto-alt-image). Sticky CTA on mobile PDP. | Two-column desktop: gallery with thumbnail strip (5–8 shots, mostly lifestyle + on-foot), right column sticky. Sequence: name → price → colour swatches → size selector (pill grid; greyed-out OOS sizes) → Add-to-cart → size guide link. **Below the fold**: "Tree" **material story block** (Material · Carbon footprint · End-of-life · Care) — this is the brand's signature. Then tabs: Details / Reviews / Sustainability / Shipping. Then "Wear it with" carousel. | Grid 4-up desktop. Filter bar chips above grid: Gender, Size, Colour, Material (Tree / Wool / Canvas / Terralux), Activity, Width, Price. Sort dropdown (Featured, New, Best selling, Price ↑↓). Mobile hides filter chips, opens drawer. Header padding-tight so grid feels dense but breathable. | **The Materials page is a separate CMS template** (`/pages/our-materials-tree`) — each material is a long-form essay page with: sensory name ("Smooth & Breezy"), single-word tag, full-width image, paragraph, CTA pair. The store's "centre of gravity" is this content, not its products. | **Material as product dimension**: material is both a filter and a first-class entity with its own landing page. The builder must support a custom product dimension (e.g., `material` for shoes, `scent family` for fragrance, `stone/finish` for jewellery, `wood type` for furniture). |
| **Mansur Gavriel** | Bags / leather | Minimal hero — one large carousel of 1–4 images per landing with no overlay type; small H1 below then description paragraph then product grid. The brand uses the homepage **as the collection**. | Sticky header: left wordmark, then plain-text nav row (Bestsellers / Icons / Shop / Stories), right: search, account, wishlist, country/region selector. **No category mega-menu in primary nav** — categories are addressed by visiting `/collections/<name>`. Hamburger drawer on mobile. | Image, name (below image, serif), price, then small text "View". Hover lifts the card and reveals alt-colour swatch dots (click through to that variant — **single SKU per product, swatches change variant URL**). No "Add to bag" — card is a link to PDP. | Single product = one colourway sold. PDP sequence: gallery thumb rail + main image, name, price, current variant dropdown **or** swatch (one row, click to switch image), Add-to-cart OR "ADD TO WAITLIST" if sold out (with email capture), 2–3 sentence description, then a "Discover Other Sizes" carousel (smaller variants), then **Details** disclosure (W x H x D in both imperial & metric, weight, composition, origin), then **Materials** disclosure (essay), then a brand-story footer module. | Collections are minimal: H1 title + one-line description + 4-col grid. Sort = Featured default, no chips, only the "Filter" disclosure on the left that groups: Colour, Material, Size. Mobile opens a bottom sheet. | "Icons" page is a dedicated editorial page telling the story of two landmark bags, with two-paragraph essay front and centre. "Brand Story" + "Croissant" resale story both have their own CMS pages. Footer is dense with policy / social / newsletter. | **Variant-as-separate-page optionality**: every colourway is its own PDP URL — that's a stronger SEO play than Medusa's default variant model. Brands that have many "edition" products (fragrance 50/100ml, jewellery gold/platinum) may want this. |
| **Floyd** | Furniture / design objects | Type-led hero with editorial pull-quote ("**Everything you need, nothing you don't**"), single product photo to the right, single SHOP NOW link, **no carousel**. Sectional: alternating full-bleed product photo rows with H2 + paragraph + SHOP NOW link. | Standard mega-menu by product line (Bed Frame / Sectional / Sofa), Member Program + Trade & Contract in a separate top-bar dropdown. Heavy mid-page CTAs for membership. | Image, name (h2), price, then "Add to Cart" inline. Variant swatches shown inline on card (color/fabric). "Bundle & Save" badge on cards that unlock member pricing. | Single product: large gallery (5–8 images incl. lifestyle, dimensions, on-room), name, price (with optional "Member Price"/"Regular" pair), variant variant selector (Fabric/Color), **Add to Cart** button. Below: 3–4 modular components you can add ("Add a Headboard", "Add Drawers") — each is its own card with image, name, price, add button. Disclosure rows for Dimensions, Assembly, Shipping, Warranty. "Members save 20%" inline callout at top of PDP. | Filtered by **Design System** which is its own concept (Bed vs Seating vs Storage vs Desks). Each page is one such system; sort/filter is minimal — Floyd explicitly emphasizes discovery browsing, not comparators. | "Stay Floyd" + "Civilian Surf Club" travel/lookbook content. Trade & Contract dedicated section. Mid-page "MEMBER PROGRAM" half-banner CTA reduxed every 2 sections. **"Design Systems" taxonomy rather than flat categories** — products belong to systems of which they're parts. | **Modular add-on commerce**: PDP is a kit with buyable parts. Far more relevant for furniture/design than fashion. Worth a "compose a product" admin in the builder (linked SKUs belonging to a parent product). |

---

## 2. Cross-cutting pattern distillation

### 2.1 Hero / homepage
- **Image-led over type-led is fashion's default** (Acne, Allbirds, Floyd) — full-bleed photo of one season campaign, 70–90vh on desktop, 60vh on mobile, single CTA, sometimes a small headline subtitle.
- **Type-led is fragrance/cosmetics' and design objects' default** (Aesop, Floyd editorial sections) — generous whitespace, serif display, one or two short paragraphs, single small link.
- **No hero rotation/carousel** in 4/5 sites — single impactful image, page is the campaign.
- **Editorial mosaic pattern** (Aesop, Floyd) — interleave product rails with full-width lifestyle imagery and short paragraphs.

### 2.2 Navigation
- **Utility-bar above primary nav** (promo strip + account/help/sign-in link) — present in 4/5 sites; ATELIER-NOIR has this too.
- **Sticky primary nav with mega-menu by gender/audience**, not by category. Categories live under audience folders in 4/5 sites (Acne = Woman/Man, Allbirds = Men/Women, Floyd = Bed/Seating).
- **One site (Mansur) goes flat**: no mega-menu, all nav items are content sections (/icons, /stories) and categories live by URL convention only.
- **Right cluster pattern**: search pill (sometimes expandable), account icon, bag icon with count, and country/region selector (Mansur) or theme toggle (fairshare). Missing: **gender/audience switcher inside the right cluster** — not seen.
- **Mobile**: hamburger reveals a slide-in drawer with the same mega-menu flattened; on Floyd and Aesop it can be a full-screen panel.

### 2.3 Product card
- **6 fields max** on PLP cards: image, name, optional short descriptor (Mansur/Aesop), price, optional color/material swatches, optional badge (NEW / SALE / SOLD OUT). Allbirds also has a hover-only "alt colourway" swap.
- **Wishlist heart top-right** is now standard (Acne, Mansur, Vercel Commerce template).
- **Swatches are first-class** for variable goods (Acne, Allbirds, Mansur, Floyd). The PLP card itself often lets you switch variant by swatch click without leaving the page.
- **No card-level "Add to Cart"** in fashion/fragrance; bag is added only on PDP. Furniture (Floyd) and Vercel Commerce template allow card-level Quick Add.

### 2.4 Product detail page (PDP)
- **Two-column desktop**: gallery left (vertical thumbnail strip + main image), info right (sticky on long-scroll).
- **PDP info sequence is almost canonical across sites**:
  1. Product name
  2. Price (member/sale variant flagged here)
  3. Variant selector(s) — color swatches or size pills; OOS variants greyed out with strike
  4. Quantity stepper (less common in fashion — more in furniture)
  5. Add to Cart (or ADD TO WAITLIST with email capture if sold out)
  6. Description paragraph (40–80 words)
  7. Disclosure rows (Materials, Dimensions, Care, Shipping, Size & Fit)
- **Distinctive blocks below the fold**:
  - Allbirds: material story (Material · Carbon footprint · End-of-life · Care)
  - Mansur: dimensions table (imperial + metric), followed by materials essay
  - Floyd: buyable modular add-on cards (parts of a kit)
  - All fashion: "Complete the look" carousel
- **Reviews** are buried, not a first-class tab — they appear late in PDP or as a `/reviews` subpage.

### 2.5 Collection / listing / filter UX
- **PLP header is unfussy**: H1, one-line description paragraph (Acne, Mansur, Allbirds), filter toggle + count, sort dropdown. That's it.
- **Filter pattern**:
  - Filter **chips** for low-cardinality facets (gender, material) on Allbirds + ATELIER-NOIR → click toggles sidebar filter.
  - Filter **drawer (mobile)** and **sidebar (desktop)** with grouped checkboxes for: Color, Size, Material, Price. Mansur is the leanest (Color, Material, Size alone).
  - Sort options are: Featured (default), Newest, Best seller, Price ↑ / ↓, sometimes "Curated", sometimes Position.
- **Grid density**: 3-up desktop for fashion, 4-up for shoes/apparel and design objects (Floyd). 12–24px gutter. Image aspect 1:1 for fashion, 3:4 for cosmetics (consistent product shots), aspect-ratio-varied for furniture.

### 2.6 Editorial blocks outside catalog
- **Editorial / "story" rails** — Aeop ("Favoured formulations"), Floyd ("Bed Frame shoppable peek"), Allbirds ("Material Story") are the most repeatable pattern. 3–6 curated products + header paragraph + "Discover" linkout.
- **Landing pages are collections-of-pages**: `/icons` is a mini-site, not a PLP. Important because tenants need an *unlisted* content surface.
- **Newsletter capture** at the end of every editorial rail.
- **Promo/announcement bar** with marquee (Mansur "SHOP SALE UP TO 40% OFF") at the very top.

### 2.7 What's brand-distinctive vs commodity

| Commodity (let shadcn/ui handle) | Brand-distinctive (tenant theming required) |
|---|---|
| Buttons, Inputs, Modals, Pagination, Drawers, Toasts | Display font family + Display scale (Bebas vs Cormorant vs Frank Ruhl) |
| Tables, Forms, Form fields | Body font + line-height (Inter at 1.5 vs Source Serif at 1.6) |
| Toggle switches, Steppers, Sliders | Color tokens (ink/canvas/accent/sale) — must be CSS vars |
| Disclosure / Accordion primitives | Hero composition (image-vs-type ratio, CTA verb-case) |
| Mobile drawer | Mega-menu column count per audience (Acne = 3, Allbirds = 4) |
| Card container with image | Card image aspect ratio + hover-zoom intensity |
| PDP sticky scroll behavior | PDP order of fields (Mansur puts variant first; Allbirds puts size first) |

---

## 3. Open-source backend references (for product/category/admin modeling)

### Medusa.js — *catalog + admin*

Medusa 2.x models products as a **parent + variants** with a separate Product, ProductVariant, ProductOption, ProductOptionValue, ProductCollection, ProductCategory split. Categories + collections are separate concepts; collections have themes (sales, seasonal), categories have a tree. The admin dashboard at `localhost:9000/app` is a **React SPA** with explicit **widget injection zones** (e.g. `product.details.before`, `order.list.after`) — that is the lever a brand-first foundation most wants, since it lets each tenant add brand-specific fields to product detail without forking. The good: DML (Data Model Language) lets you declare new entities in code with a TypeScript schema and link them to existing modules via `defineLink`. The bad: the admin is configurable but it's a *foreign* UI — every new tenant ends up shipping their own admin anyway. **What to borrow**: the **widget injection zone pattern** (most leverage, lowest effort for tenants) and the DML approach (avoids hand-writing SQL migrations). **What to avoid**: wholesale adoption of Medusa Admin — brand visual identity dies as soon as admin looks generic.

### Saleor

Saleor is GraphQL-only with a **grown-up admin dashboard** (separate repo `saleor/dashboard`, ~1k stars). The product model is Channel-aware (multi-currency, multi-warehouse per product variant), with `ProductType → Product → ProductVariant`, attributes as key-value bags, and a *Channels* concept that maps cleanly to multi-tenant theming. The dashboard is data-dense, polished, and beginner-hostile by design — it's the strongest showcase but the highest learning curve. **What to borrow**: the **attribute-as-key-value model** — let tenants add structured fields (`stone`, `scent family`, `material`, `year`, `edition`) without code changes. **What to avoid**: coupling pricing/inventory to channels (overkill at MVP). Saleor's strength also becomes its complexity cost.

### Vendure

Vendure is TypeScript-first, **GraphQL-native**, with a structured **Product + ProductVariant + ProductOption + Asset + Facet/FacetValue** model. **Facets** are explicit typed filter dimensions (a "Brand" facet, a "Material" facet, a "Color" facet) — and this matches *exactly* what's needed for a multi-tenant brand builder. The admin UI uses Angular (the team's choice) and is functional but visually dated. **What to borrow**: the **Facet model** (most clean of the four for filter chips), the **custom-field plugin system** for extending entities per tenant. **What to avoid**: Angular admin (we're Next.js). Vendure's actual storefront starters (Remix, Next.js) are a fair reference for catalog/pagination.

### Vercel Commerce (`vercel/commerce`)

This is a **storefront-only** template — 14k stars, hosts the canonical "swap your provider" pattern: everything in `lib/shopify/*` is the *abstraction boundary* (Shopify, BigCommerce, Medusa, Saleor all fork this repo and replace that single file). The UI uses Tailwind + a small in-house component lib, no shadcn. **What to borrow above all else**: the **provider abstraction boundary**. The brand-first builder's *catalog/admin* talks to a thin `commerce/` interface (`commerce.listProducts()`, `commerce.getProduct()`, `commerce.createOrder()`), with Medusa/Saleor/Vendure/Medusa-via-vercel-commerce as alternate implementations. For an MVP, default to a self-hosted Postgres schema (Prisma) that mirrors Vendure's facet model, and leave the Medusa/Saleor adapters as future options. **What to avoid**: the demo's opacity on *theme tokenization* — its tokens live in Tailwind config, not in CSS vars, which kills runtime tenant theming we'll need.

---

## 4. Admin product / category management — synthesized UX

Across Medusa, Saleor, Vendure and the Vercel template, the admin **product list page** has converged onto the same shape: a **search bar**, **filter chips** (status, category, collection, tagged brand), a **table** with thumbnail + name + status + variant count + price + stock + updated-at columns, and **bulk-action** toggle (publish, archive, delete). The **product detail** is a long **tabbed form** (General / Variants / Pricing / Inventory / SEO / Media / Metadata).

What the brand-first builder must add on top of a stock Medusa/Vendure/Saleor-style admin:

- **Brand tokens picker** in settings → "Upload logo, choose display font, body font, primary/accent colors, voice tag (Editorial / Utility / Playful / Technical)". Generates a CSS variables file.
- **Custom field editor** per product type — add `"Fragrance" type` and pick from common fields (scent family, concentration, longevity hours, year) or define your own. Borrowed from Saleor attributes.
- **Editorial rail composer** — drag product blocks INTO a rail on a landing page, with linked anchor headings ("Hero / Story / Rail / Lookbook / Footer"). Aesop's "Favoured formulations" pattern must be a first-class block, not a hack.
- **Campaign module** at `cms/campaigns/:slug` — bind a hero image, paragraph, and CTA to a homepage rail; supports publish-dates and preview.
- **Mega-menu visual editor** — flatten audience folders (Man/Woman/Fragrance/Bed/Sectional) into editable columns with feature rows (Capsule stories) — Acne's pattern in admin.
- **Facet manager** — Vendure-style explicit typed filters (Color, Size, Material, Scent family, Stone). This is what powers Allbirds-filter-chip behaviour on the storefront side.

---

## 5. Top 5 patterns to steal

1. **Audience-folder mega-menu, not category-folder.** All five brands lead with audience (Woman/Man/Men/Women/Bed/Seating/Skin/Hair/Body/Fragrance) — *then* categories inside it. Build mega-menu as a typed component with two columns: `[Audience → [{name, href}, ...]]` and `[Featured row {name, href, image}, ...]`.
2. **Custom dimension as a first-class entity (the "Material/Scent/Stone" axis).** Allbirds, Floyd and Aesop all push a brand-specific dimension to first-class. Model it as a typed `Dimension { slug, label, values[] }` in catalog: e.g., `material=tree|wool|canvas|terralux`, `scent_family=woody|floral|green`, `stone=brass|marble|walnut`. Power both filter chips and dedicated material landing pages from one source of truth.
3. **Editorial rail primitive (`<FeatureRail />`).** Aesop's "Favoured formulations", Floyd's "Modular systems", Acne's "Capsule" — the same block powers editorial + commerce. Build it as a CMS block (admin-composable) that renders 3–6 product cards with a heading, subline, and discovery link. Reusable on home, collection, post-add-cart.
4. **Single canonical PDP info sequence with disclosure rows below.** Title → Price → Variant → Add-to-cart → Description → (Materials, Dimensions, Care, Shipping, Fit) accordions → Cross-sell rail. Constrain the order shopify-style via a `[PDP_FIELD_ORDER]` tenant config so departments can reorder but not invent field types.
5. **Provider abstraction boundary at `commerce/*.ts`.** Like `vercel/commerce`, put every backend call behind a thin interface (`listProducts`, `getProduct`, `createOrder`, `listCollections`). Default impl = Prisma+Postgres with a Vendure-shaped facet model. Medusa/Saleor/Vendure ship as alternate impls on tenant demand. This lets the brand-first builder stay ownable without painting tenants into a single backend forever.
