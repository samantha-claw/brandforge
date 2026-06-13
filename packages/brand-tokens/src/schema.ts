/**
 * Brand schema — Zod-validated shape of `brand.json`.
 *
 * A brand.json is the single source of truth for a tenant's identity.
 * Storefront + admin both consume it; tokens reach CSS via the loader in `./css.ts`.
 */

import { z } from "zod";

const hex = z.string().regex(/^#[0-9a-fA-F]{3,8}$/, "must be a hex color");
const cssValue = z.string().min(1);

const FontSchema = z.object({
  family: z.string().min(1),
  weight: z.number().int().min(100).max(900),
  lineHeight: z.number().positive().optional(),
  tracking: z.string().optional(),
  italic: z.boolean().optional(),
});

const LocaleSchema = z.string().regex(/^[a-z]{2,3}(-[A-Z]{2})?$/);

export const BrandSchema = z.object({
  $schema: z.string().optional(),
  id: z.string().regex(/^[a-z0-9-]+$/, "lowercase, digits, dashes only"),
  name: z.string().min(1),
  handle: z.string().regex(/^[a-z0-9-]+$/),
  locales: z.array(LocaleSchema).min(1),
  defaultLocale: LocaleSchema,
  currencies: z.array(z.string().regex(/^[A-Z]{3}$/)).min(1),
  timezone: z.string().min(1),

  logo: z.object({
    mark: z.string().min(1),
    wordmark: z.string().min(1),
    favicon: z.string().optional(),
  }),

  color: z.record(z.string(), hex),
  type: z.object({
    display: FontSchema,
    body: FontSchema,
    mono: FontSchema.optional(),
  }),
  radius: z.record(z.string(), cssValue),
  spacing: z.record(z.string(), cssValue),
  shadow: z.record(z.string(), cssValue),

  motion: z.object({
    durationFast: cssValue,
    durationBase: cssValue,
    durationSlow: cssValue.optional(),
    easing: cssValue,
  }),

  voice: z.enum(["Editorial", "Utility", "Playful", "Technical"]),
  heroStyle: z.enum(["image-led", "type-led"]),

  pdFieldOrder: z
    .array(
      z.enum([
        "title",
        "price",
        "variant",
        "add-to-cart",
        "description",
        "disclosure",
        "related",
      ])
    )
    .min(1),

  /** Optional Phase-2 onward. */
  fonts: z
    .object({
      googleFontsImports: z.array(z.string()).optional(),
    })
    .optional(),

  /** Optional Phase-2 onward. */
  social: z
    .object({
      instagram: z.string().optional(),
      twitter: z.string().optional(),
      tiktok: z.string().optional(),
    })
    .optional(),
});

export type Brand = z.infer<typeof BrandSchema>;
export type Font = z.infer<typeof FontSchema>;
export type Voice = Brand["voice"];
export type HeroStyle = Brand["heroStyle"];
export type PdFieldOrder = Brand["pdFieldOrder"];
