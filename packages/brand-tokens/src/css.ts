/**
 * Brand → CSS variable generator.
 *
 * Renders a string of `:root { --ink: #111; ... }` declarations
 * suitable for `<style>` injection or for inclusion in a stylesheet.
 *
 * This is the seam where brand identity reaches paint.
 */

import type { Brand } from "./schema.js";

/** Render a CSS rule body for a single color/space/shadow record. */
function renderVars(prefix: string, record: Record<string, string>): string {
  const entries = Object.entries(record);
  if (entries.length === 0) return "";
  return entries
    .map(([k, v]) => `  --${prefix}-${k}: ${escapeCssValue(v)};`)
    .join("\n");
}

function escapeCssValue(v: string): string {
  // Conservative: block obvious CSS injection. Allows: letters, digits,
  // whitespace, #, %, ., -, /, (, ), comma.
  if (!/^[#%a-zA-Z0-9\s.,()/_-]*$/.test(v)) {
    // eslint-disable-next-line no-console
    console.warn(`[brand-tokens] Suspicious CSS value rejected: ${v}`);
    return "";
  }
  return v;
}

/** Compose all brand tokens into a single CSS variable declaration. */
export function brandToCss(brand: Brand): string {
  const lines: string[] = [];

  // Color tokens — exposed both as `--color-ink` (semantic) and `--ink`
  // (raw, for shadcn-aligned components).
  lines.push("/* colors */");
  for (const [k, v] of Object.entries(brand.color)) {
    lines.push(`  --color-${k}: ${v};`);
    lines.push(`  --${k}: ${v};`);
  }

  lines.push("\n/* typography */");
  lines.push(`  --font-display: "${brand.type.display.family}", sans-serif;`);
  lines.push(`  --font-body: "${brand.type.body.family}", sans-serif;`);
  if (brand.type.mono) {
    lines.push(`  --font-mono: "${brand.type.mono.family}", monospace;`);
  }
  lines.push(`  --font-display-weight: ${brand.type.display.weight};`);
  if (brand.type.display.tracking) {
    lines.push(`  --font-display-tracking: ${brand.type.display.tracking};`);
  }
  lines.push(`  --font-body-line-height: ${brand.type.body.lineHeight ?? 1.5};`);

  lines.push("\n/* radii */");
  lines.push(renderVars("radius", brand.radius));
  lines.push("\n/* spacing */");
  lines.push(renderVars("spacing", brand.spacing));
  lines.push("\n/* shadow */");
  lines.push(renderVars("shadow", brand.shadow));

  lines.push("\n/* motion */");
  lines.push(`  --motion-duration-fast: ${brand.motion.durationFast};`);
  lines.push(`  --motion-duration-base: ${brand.motion.durationBase};`);
  if (brand.motion.durationSlow) {
    lines.push(`  --motion-duration-slow: ${brand.motion.durationSlow};`);
  }
  lines.push(`  --motion-easing: ${escapeCssValue(brand.motion.easing)};`);

  lines.push("\n/* voice + hero */");
  lines.push(`  --brand-voice: ${brand.voice};`);
  lines.push(`  --brand-hero-style: ${brand.heroStyle};`);

  return `:root {\n${lines.join("\n")}\n}\n`;
}

/**
 * Compose Tailwind v4 `@theme inline` tokens for inclusion in app
 * stylesheets. (Optional — Tailwind utilities use `var(--token)` directly.)
 */
export function brandToTailwindTheme(brand: Brand): string {
  // Tailwind v4's @theme block uses CSS vars + raw values.
  const themeEntries: string[] = [];

  for (const [k, v] of Object.entries(brand.color)) {
    themeEntries.push(`  --color-${k}: ${v};`);
  }
  themeEntries.push(`  --font-display: "${brand.type.display.family}", sans-serif;`);
  themeEntries.push(`  --font-body: "${brand.type.body.family}", sans-serif;`);
  if (brand.type.mono) {
    themeEntries.push(`  --font-mono: "${brand.type.mono.family}", monospace;`);
  }
  for (const [k, v] of Object.entries(brand.radius)) {
    themeEntries.push(`  --radius-${k}: ${v};`);
  }

  return `@theme inline {\n${themeEntries.join("\n")}\n}\n`;
}
