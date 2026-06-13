"use client";
/**
 * useBrand — consume the current Brand from context.
 * Throws if used outside <BrandProvider>.
 */

import { useContext } from "react";
import { BrandContext } from "./provider.js";
import type { Brand, Voice, HeroStyle } from "./schema.js";

export function useBrand(): Brand {
  const ctx = useContext(BrandContext);
  if (!ctx) {
    throw new Error(
      "useBrand() called outside <BrandProvider>. Wrap the tree at app root."
    );
  }
  return ctx;
}

export function useBrandVoice(): Voice {
  return useBrand().voice;
}

export function useHeroStyle(): HeroStyle {
  return useBrand().heroStyle;
}

/** Convenience: pick CSS variable-ready colors by semantic name. */
export function useBrandColor(name: keyof Brand["color"]): string {
  const b = useBrand();
  return `var(--${name})`;
}
