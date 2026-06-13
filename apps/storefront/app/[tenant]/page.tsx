/**
 * /[tenant]/page.tsx — root tenant page.
 *
 * Server component: loads brand.json, resolves tenant shell, renders home.
 */

import { notFound } from "next/navigation";
import { loadBrand } from "@brandforge/brand-tokens";
import { TenantShell } from "@/components/tenant-shell";
import { TenantHome } from "@/components/tenant-home";

interface Props {
  params: Promise<{ tenant: string }>;
}

export default async function TenantRoot({ params }: Props) {
  const { tenant } = await params;

  let brand;
  try {
    brand = await loadBrand(tenant);
  } catch {
    notFound();
  }

  return (
    <TenantShell tenantHandle={tenant} initialBrand={brand}>
      <TenantHome />
    </TenantShell>
  );
}

export async function generateMetadata({ params }: Props) {
  const { tenant } = await params;
  try {
    const brand = await loadBrand(tenant);
    return { title: brand.name, description: `${brand.voice} brand storefront` };
  } catch {
    return { title: "Tenant not found" };
  }
}
