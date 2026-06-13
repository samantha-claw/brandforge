/**
 * /features — feature flag panel (Phase 1: read-only display).
 * Phase 2: per-tenant toggles persisted via Prisma.
 */

import { FEATURES, TIER_FEATURES, type Tier } from "../../../../config/features.config";

const TIER_ORDER: Tier[] = ["core", "growth", "scale"];

export default function FeaturesPage() {
  return (
    <main style={{ padding: 32 }}>
      <h1>Features Registry</h1>
      <p>Source of truth lives in <code>config/features.config.ts</code>.</p>

      {TIER_ORDER.map((tier) => (
        <section key={tier} style={{ marginTop: 24 }}>
          <h2 style={{ marginBottom: 8 }}>
            {tier} <span style={{ opacity: 0.5 }}>({TIER_FEATURES[tier].length} features)</span>
          </h2>
          <div style={{ display: "grid", gap: 8 }}>
            {TIER_FEATURES[tier].map((k) => {
              const def = FEATURES[k];
              return (
                <div
                  key={k}
                  style={{
                    padding: 12,
                    border: "1px solid #e5e5e5",
                    borderRadius: 6,
                    background: def.default ? "#eef9f0" : "#fff",
                  }}
                >
                  <strong>
                    <code>{k}</code>
                  </strong>{" "}
                  <span style={{ opacity: 0.6, fontSize: 13 }}>
                    default: {def.default ? "on" : "off"}
                  </span>
                  <div style={{ opacity: 0.8, fontSize: 14, marginTop: 4 }}>{def.desc}</div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}
