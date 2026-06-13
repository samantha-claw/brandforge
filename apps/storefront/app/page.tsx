import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: 48 }}>
      <h1>BrandForge Storefront</h1>
      <p>
        Multi-tenant brand-first ecommerce foundation. Pick a tenant:
      </p>
      <ul>
        <li>
          <Link href="/atelier-noir">/atelier-noir</Link> — featured demo tenant
        </li>
        <li>
          <Link href="/_default">/_default</Link> — safe baseline
        </li>
      </ul>
    </main>
  );
}
