/**
 * /brands — list known tenants (Phase 1 reads brand.json files on disk).
 */

import { readdir } from "node:fs/promises";
import { join } from "node:path";
import Link from "next/link";

const BRANDS_DIR = join(process.cwd(), "..", "..", "brands");

interface BrandSummary {
  id: string;
  name: string;
  defaultLocale: string;
  voice: string;
  heroStyle: string;
}

async function listBrands(): Promise<BrandSummary[]> {
  const entries = await readdir(BRANDS_DIR, { withFileTypes: true }).catch(() => []);
  const out: BrandSummary[] = [];
  for (const e of entries) {
    if (!e.isDirectory()) continue;
    try {
      const fs = await import("node:fs/promises");
      const raw = await fs.readFile(join(BRANDS_DIR, e.name, "brand.json"), "utf-8");
      const parsed = JSON.parse(raw);
      out.push({
        id: parsed.id,
        name: parsed.name,
        defaultLocale: parsed.defaultLocale,
        voice: parsed.voice,
        heroStyle: parsed.heroStyle,
      });
    } catch {
      // skip — broken brand.json will be flagged elsewhere
    }
  }
  return out;
}

export default async function BrandsPage() {
  const brands = await listBrands();
  return (
    <main style={{ padding: 32 }}>
      <h1>Brands</h1>
      <p>Each brand resolves at <code>/[tenant]</code> on the storefront.</p>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 16 }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #e5e5e5" }}>
            <th style={{ textAlign: "left", padding: 12 }}>Name</th>
            <th style={{ textAlign: "left", padding: 12 }}>ID</th>
            <th style={{ textAlign: "left", padding: 12 }}>Locale</th>
            <th style={{ textAlign: "left", padding: 12 }}>Voice</th>
            <th style={{ textAlign: "left", padding: 12 }}>Hero</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {brands.map((b) => (
            <tr key={b.id} style={{ borderBottom: "1px solid #f0f0f0" }}>
              <td style={{ padding: 12 }}>{b.name}</td>
              <td style={{ padding: 12 }}>
                <code>{b.id}</code>
              </td>
              <td style={{ padding: 12 }}>{b.defaultLocale}</td>
              <td style={{ padding: 12 }}>{b.voice}</td>
              <td style={{ padding: 12 }}>{b.heroStyle}</td>
              <td style={{ padding: 12 }}>
                <Link
                  href={`/${b.id}` as never}
                  target="_blank"
                  rel="noreferrer"
                >
                  Preview →
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
