/**
 * Master feature flag registry for BrandForge.
 *
 * Each feature has:
 *   - tier:   which customer tier includes it
 *   - default: build-time default on/off
 *   - desc:   one-line description shown to admins
 *   - flagKey: optional override of `default` at runtime via FeatureFlag table
 *
 * Source of truth for: tier-aware UI gating, admin feature toggle panel,
 * and storefront/api gating checks.
 *
 * NOTE: This file is intentionally free of side effects.
 * It must remain import-safe from both server and client.
 */

export type Tier = "core" | "growth" | "scale";
export type FeatureKey =
  // ────── core ──────
  | "mega-menu"
  | "feature-rail"
  | "related-products"
  | "inventory-low-stock"
  | "search-postgres-fts"
  // ────── growth ──────
  | "reviews"
  | "wishlist"
  | "arabic-rtl"
  | "multi-currency"
  | "metaobject-fields"
  | "role-based-admin"
  | "analytics-plausible"
  | "cookie-consent"
  // ────── scale ──────
  | "abandoned-cart-email"
  | "audit-log"
  | "gift-cards"
  | "subscriptions"
  | "pos-light";

export interface FeatureDef {
  tier: Tier;
  default: boolean;
  desc: string;
  /** Optional path to the docs section explaining the feature. */
  docs?: string;
}

export const FEATURES = {
  // ─────────────────────────────────────────
  "mega-menu": {
    tier: "core",
    default: true,
    desc: "Audience-folder mega-menu (Woman / Man / Bed / etc.).",
  },
  "feature-rail": {
    tier: "core",
    default: true,
    desc: "<FeatureRail /> editorial block on home and category pages.",
  },
  "related-products": {
    tier: "core",
    default: true,
    desc: "PDP cross-sell rail (Complete the look).",
  },
  "inventory-low-stock": {
    tier: "core",
    default: true,
    desc: "Show 'low stock' badge when inventory below threshold.",
  },
  "search-postgres-fts": {
    tier: "core",
    default: true,
    desc: "Catalog search powered by Postgres full-text search.",
  },

  // ─────────────────────────────────────────
  "reviews": {
    tier: "growth",
    default: false,
    desc: "Customer reviews on PDP with moderation.",
  },
  "wishlist": {
    tier: "growth",
    default: false,
    desc: "Save-for-later wishlist for authenticated customers.",
  },
  "arabic-rtl": {
    tier: "growth",
    default: false,
    desc: "Arabic locale + RTL layout (gates next-intl locale + dir=rtl).",
  },
  "multi-currency": {
    tier: "growth",
    default: false,
    desc: "Sell in >1 currency per tenant with FX conversion.",
  },
  "metaobject-fields": {
    tier: "growth",
    default: false,
    desc: "Merchant can define custom fields per product type.",
  },
  "role-based-admin": {
    tier: "growth",
    default: false,
    desc: "OWNER / ADMIN / EDITOR / VIEWER roles in admin app.",
  },
  "analytics-plausible": {
    tier: "growth",
    default: false,
    desc: "Drop Plausible script onto storefront (cookieless).",
  },
  "cookie-consent": {
    tier: "growth",
    default: false,
    desc: "GDPR/CCPA cookie banner.",
  },

  // ─────────────────────────────────────────
  "abandoned-cart-email": {
    tier: "scale",
    default: false,
    desc: "Re-engagement email cron for abandoned carts.",
  },
  "audit-log": {
    tier: "scale",
    default: false,
    desc: "Merchant admin audit log of changes.",
  },
  "gift-cards": {
    tier: "scale",
    default: false,
    desc: "Sell and redeem gift cards.",
  },
  "subscriptions": {
    tier: "scale",
    default: false,
    desc: "Subscription products (auto-renewing).",
  },
  "pos-light": {
    tier: "scale",
    default: false,
    desc: "Tablet POS for staff to take orders in-store.",
  },
} as const satisfies Record<FeatureKey, FeatureDef>;

export const TIER_FEATURES: Record<Tier, FeatureKey[]> = {
  core: (Object.entries(FEATURES) as [FeatureKey, FeatureDef][])
    .filter(([, v]) => v.tier === "core")
    .map(([k]) => k),
  growth: (Object.entries(FEATURES) as [FeatureKey, FeatureDef][])
    .filter(([, v]) => v.tier === "growth")
    .map(([k]) => k),
  scale: (Object.entries(FEATURES) as [FeatureKey, FeatureDef][])
    .filter(([, v]) => v.tier === "scale")
    .map(([k]) => k),
};

export type FeatureState = Record<FeatureKey, boolean>;

/**
 * Returns the default feature state for a given tier.
 *
 * Example: defaultsForTier("growth") turns on all core + growth features,
 * leaves scale features off.
 */
export function defaultsForTier(tier: Tier): FeatureState {
  const out = {} as FeatureState;
  for (const [k, def] of Object.entries(FEATURES) as [FeatureKey, FeatureDef][]) {
    out[k] = tier === "scale"
      ? def.default || true         // scale: turn everything on
      : tier === "growth"
        ? (def.tier === "core" || def.tier === "growth") && def.default
        : def.tier === "core" && def.default;
  }
  return out;
}

/** Returns true if feature K is enabled given a {@link FeatureState}. */
export function isFeatureEnabled(
  state: FeatureState | undefined | null,
  feature: FeatureKey
): boolean {
  if (!state) return FEATURES[feature].default;
  return Boolean(state[feature]);
}
