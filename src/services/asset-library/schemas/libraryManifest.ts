import { z } from "zod";

// The manifest of one kind of the asset library, as its schema
// (`manifest/schema.json` of the library) describes it. Only the fields the
// app reads are named; a field the library adds later is let through and
// dropped. Each asset is read on its own, so one the app cannot read leaves
// the others usable.

export const libraryManifestSchema = z.object({
  kind: z.string(),
  assets: z.array(z.unknown()),
});

export const libraryAssetSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)+$/),
  file: z
    .string()
    .regex(
      /^assets\/library\/[a-z0-9]+(-[a-z0-9]+)+\.[0-9a-f]{8}\.(svg|webp)$/,
    ),
  name: z.string().min(1),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  background: z
    .string()
    .regex(/^#[0-9a-f]{6}$/i)
    .optional(),
  author: z.string().min(1).optional(),
  licence: z.string().min(1),
  source: z.string().min(1),
  refs: z.record(z.string(), z.string()).optional(),
});
