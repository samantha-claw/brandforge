/**
 * Smoke test for @brandforge/brand-tokens.
 * Run with: pnpm --filter @brandforge/brand-tokens test
 */

import { loadBrandCached, clearBrandCache, brandToCss } from "../src/index.js";
import { BrandSchema, type Brand } from "../src/schema.js";

let passed = 0;
let failed = 0;

function assert(cond: boolean, msg: string) {
  if (cond) {
    passed++;
    console.log(`  ✓ ${msg}`);
  } else {
    failed++;
    console.error(`  ✗ ${msg}`);
  }
}

async function main() {
  console.log("\n[smoke] brand-tokens tests\n");

  // 1. Load default brand
  console.log("→ loading default brand");
  const def = await loadBrandCached("_default");
  assert(def.id === "_default", "default brand id matches");
  assert(def.voice === "Editorial", "default voice is Editorial");
  assert(def.color.ink === "#111111", "default ink color matches");

  // 2. Load atelier-noir brand
  console.log("\n→ loading atelier-noir brand");
  const at = await loadBrandCached("atelier-noir");
  assert(at.locales.includes("ar-SA"), "atelier-noir has Arabic locale");
  assert(at.currencies.length === 2, "atelier-noir supports 2 currencies");
  assert(at.type.display.family === "Bebas Neue", "atelier-noir display font is Bebas Neue");

  // 3. CSS rendering
  console.log("\n→ rendering CSS");
  const css = brandToCss(def);
  assert(css.includes("--ink: #111111"), "CSS contains --ink variable");
  assert(css.includes("--font-display"), "CSS contains --font-display");
  assert(css.includes("--motion-easing"), "CSS contains --motion-easing");

  // 4. Schema validation rejects bad data
  console.log("\n→ schema validation");
  const bad = { id: "INVALID UPPER", name: "" };
  const r = BrandSchema.safeParse(bad);
  assert(!r.success, "schema rejects invalid id + empty name");

  // 5. Cache hit returns identical reference
  console.log("\n→ caching");
  const def2 = await loadBrandCached("_default");
  assert(def === def2, "cache returns identical object");
  clearBrandCache();
  console.log("  (cache cleared)");

  console.log(`\nResults: ${passed} passed, ${failed} failed\n`);
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error(`[smoke] FATAL: ${err.message}`);
  process.exit(1);
});
