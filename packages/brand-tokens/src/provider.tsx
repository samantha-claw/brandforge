"use client";
/**
 * <BrandProvider /> — top-of-tree component that fetches (or accepts) a Brand
 * and exposes it via React context. Injects CSS variables.
 *
 * Server components can call `loadBrand()` directly and pass `initialBrand`
 * to skip the client fetch — recommended for Next.js App Router.
 */

import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Brand } from "./schema.js";
import { brandToCss } from "./css.js";

export interface BrandProviderProps {
  tenantId: string;
  children: ReactNode;
  /** Pass server-resolved brand to skip client fetcher. */
  initialBrand?: Brand;
  /** Load function override — useful for tests or DB-backed brands. */
  loadBrandFn?: () => Promise<Brand>;
}

export const BrandContext = createContext<Brand | null>(null);

export function BrandProvider({
  tenantId,
  children,
  initialBrand,
  loadBrandFn,
}: BrandProviderProps) {
  const [brand, setBrand] = useState<Brand | null>(initialBrand ?? null);
  const [loading, setLoading] = useState(!initialBrand);

  useEffect(() => {
    if (initialBrand) return;
    let cancelled = false;

    async function go() {
      try {
        const fetcher =
          loadBrandFn ??
          (async () => {
            const { loadBrand } = await import("./loader.js");
            return loadBrand(tenantId);
          });

        const b = await fetcher();
        if (!cancelled) {
          setBrand(b);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          // eslint-disable-next-line no-console
          console.error(`[BrandProvider] failed to load ${tenantId}:`, err);
          setLoading(false);
        }
      }
    }

    void go();
    return () => {
      cancelled = true;
    };
  }, [tenantId, initialBrand, loadBrandFn]);

  if (loading) {
    return (
      <div
        aria-busy="true"
        style={{
          display: "flex",
          minHeight: "100vh",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
          opacity: 0.6,
        }}
      >
        Loading brand…
      </div>
    );
  }

  if (!brand) {
    return (
      <div
        role="alert"
        style={{
          display: "flex",
          minHeight: "100vh",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <p>
          Tenant <code>{tenantId}</code> not configured.
          <br />
          Add <code>brands/{tenantId}/brand.json</code>.
        </p>
      </div>
    );
  }

  return (
    <BrandContext.Provider value={brand}>
      <style
        id="brand-vars"
        // brand.json is server-trusted; tokens are Zod-validated.
        dangerouslySetInnerHTML={{ __html: brandToCss(brand) }}
      />
      {children}
    </BrandContext.Provider>
  );
}
