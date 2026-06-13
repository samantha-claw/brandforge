/**
 * Tenant home — Phase 1 minimal.
 * Renders wordmark + tagline. Phase 2: Hero block + FeatureRail from CMS.
 */

import { useBrand } from "@brandforge/brand-tokens";

export function TenantHome() {
  const b = useBrand();

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "120px 48px 64px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 32,
      }}
    >
      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: "var(--font-display-weight)",
          letterSpacing: "var(--font-display-tracking)",
          fontSize: "clamp(48px, 8vw, 96px)",
          margin: 0,
          textAlign: "center",
        }}
      >
        {b.name}
      </h1>

      <p
        style={{
          maxWidth: 560,
          textAlign: "center",
          opacity: 0.7,
          fontSize: 18,
        }}
      >
        Hero style: <code>{b.heroStyle}</code> · Voice: <code>{b.voice}</code> ·
        Locales: <code>{b.locales.join(", ")}</code> ·
        Currencies: <code>{b.currencies.join(", ")}</code>
      </p>

      <ul
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: 12,
          listStyle: "none",
          padding: 0,
          margin: 24,
          width: "100%",
          maxWidth: 720,
        }}
      >
        {Object.entries(b.color).map(([k, v]) => (
          <li
            key={k}
            style={{
              padding: 12,
              border: "1px solid var(--hairline)",
              borderRadius: "var(--radius-sm)",
              fontSize: 13,
            }}
          >
            <div
              style={{
                width: "100%",
                aspectRatio: 1,
                background: v,
                borderRadius: "var(--radius-sm)",
                marginBottom: 8,
              }}
            />
            <code>{k}</code>
            <div style={{ opacity: 0.6, fontSize: 11 }}>{v}</div>
          </li>
        ))}
      </ul>

      <p style={{ opacity: 0.5, fontSize: 13 }}>
        Phase 1 scaffold — collection, PDP, and editor are coming.
      </p>
    </main>
  );
}
