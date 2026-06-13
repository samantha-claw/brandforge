/**
 * Tenant resolver — reads `brand.json` server-side, wraps the tree in <BrandProvider>.
 *
 * Phase-1 tenant pages are intentionally lightweight — visual primitives
 * live in @brandforge/ui-storefront (Phase 1 work, scaffolded next).
 */

import { BrandProvider, type Brand } from "@brandforge/brand-tokens";

interface Props {
  tenantHandle: string;
  initialBrand: Brand;
  children: React.ReactNode;
}

export function TenantShell({ tenantHandle, initialBrand, children }: Props) {
  return (
    <BrandProvider tenantId={tenantHandle} initialBrand={initialBrand}>
      <div data-hero-style={initialBrand.heroStyle} data-voice={initialBrand.voice}>
        {children}
      </div>
    </BrandProvider>
  );
}
