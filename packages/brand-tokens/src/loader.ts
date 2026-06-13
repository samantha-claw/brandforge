/**
 * brand.json loader.
 *
 * Reads from disk in a server context (Node), validates with Zod,
 * and returns a fully-typed Brand object.
 *
 * Two strategies:
 *  - loadBrand(tenantHandle)        — file-based, default.
 *  - loadBrandFromObject(rawObject) — when DB-stored.
 */

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { Brand, BrandSchema } from "./schema.js";

const DEFAULT_BRANDS_DIR = join(process.cwd(), "brands");

export interface LoadBrandOptions {
  /** Override default brands directory. */
  brandsDir?: string;
  /** Override brand.json path entirely. */
  filePath?: string;
}

/**
 * Load a brand by tenant handle.
 * Looks for `<brandsDir>/<handle>/brand.json`, validates with Zod.
 *
 * @throws if file not found.
 * @throws if file fails schema validation.
 */
export async function loadBrand(
  tenantHandle: string,
  opts: LoadBrandOptions = {}
): Promise<Brand> {
  if (!/^[a-z0-9-]+$/.test(tenantHandle)) {
    throw new Error(`[brand-tokens] Invalid tenant handle: "${tenantHandle}"`);
  }

  const filePath =
    opts.filePath ?? join(opts.brandsDir ?? DEFAULT_BRANDS_DIR, tenantHandle, "brand.json");

  let raw: unknown;
  try {
    const text = await readFile(filePath, "utf-8");
    raw = JSON.parse(text);
  } catch (err: any) {
    if (err?.code === "ENOENT") {
      throw new Error(
        `[brand-tokens] Brand file not found: ${filePath}. Copy brands/_default/brand.json to ${tenantHandle}/brand.json and customize.`
      );
    }
    throw new Error(`[brand-tokens] Failed to read ${filePath}: ${err?.message ?? err}`);
  }

  const result = BrandSchema.safeParse(raw);
  if (!result.success) {
    const issues = result.error.issues.map((i) => `  • ${i.path.join(".")}: ${i.message}`).join("\n");
    throw new Error(
      `[brand-tokens] Brand ${tenantHandle} failed schema validation:\n${issues}\nSee packages/brand-tokens/src/schema.ts for the contract.`
    );
  }
  return result.data;
}

/**
 * Validate an arbitrary object as a brand.
 * Useful when the brand lives in the DB instead of on disk.
 */
export function parseBrand(raw: unknown): Brand {
  const result = BrandSchema.safeParse(raw);
  if (!result.success) {
    throw new Error(`[brand-tokens] Invalid brand: ${result.error.message}`);
  }
  return result.data;
}

/**
 * In-memory cache keyed by (handle + mtime). Optional export for callers
 * that want to dedupe loads within a single request.
 */
const cache = new Map<string, { brand: Brand; stat: number }>();

export async function loadBrandCached(
  tenantHandle: string,
  opts: LoadBrandOptions = {}
): Promise<Brand> {
  const filePath =
    opts.filePath ?? join(opts.brandsDir ?? DEFAULT_BRANDS_DIR, tenantHandle, "brand.json");
  const { stat } = await import("node:fs/promises");
  const stats = await stat(filePath);
  const mtime = stats.mtimeMs;

  const cached = cache.get(filePath);
  if (cached && cached.stat === mtime) {
    return cached.brand;
  }

  const brand = await loadBrand(tenantHandle, opts);
  cache.set(filePath, { brand, stat: mtime });
  return brand;
}

export function clearBrandCache() {
  cache.clear();
}
