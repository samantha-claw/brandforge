import Link from "next/link";
import { TIER_FEATURES, FEATURES } from "../../../config/features.config";

export default function AdminHome() {
  return (
    <main style={{ display: "grid", gridTemplateColumns: "240px 1fr", minHeight: "100vh" }}>
      <aside
        style={{
          borderRight: "1px solid #e5e5e5",
          padding: 24,
          background: "#fafafa",
        }}
      >
        <h2 style={{ marginTop: 0 }}>BrandForge Admin</h2>
        <nav style={{ display: "grid", gap: 8 }}>
          <Link href="/">Dashboard</Link>
          <Link href="/brands">Brands</Link>
          <Link href="/products">Products</Link>
          <Link href="/collections">Collections</Link>
          <Link href="/features">Features</Link>
        </nav>
      </aside>

      <section style={{ padding: 32 }}>
        <h1>Welcome back</h1>
        <p>Pick a section in the sidebar. Phase 1 scaffolds catalog admin.</p>

        <div
          style={{
            marginTop: 32,
            padding: 16,
            border: "1px solid #e5e5e5",
            borderRadius: 8,
            background: "#fff",
          }}
        >
          <strong>Available features across all tiers ({Object.keys(FEATURES).length}):</strong>
          <ul>
            <li>
              <strong>core</strong>: {TIER_FEATURES.core.length} features
            </li>
            <li>
              <strong>growth</strong>: {TIER_FEATURES.growth.length} features
            </li>
            <li>
              <strong>scale</strong>: {TIER_FEATURES.scale.length} features
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
