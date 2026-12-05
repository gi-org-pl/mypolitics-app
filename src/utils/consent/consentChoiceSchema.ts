import { z } from "zod";

import { CONSENT_OPTIONAL_CATEGORIES } from "@/constants/consent";
import type { OptionalConsentCategory } from "@/types/consent";

// A stored choice. Anything else in the storage - another shape, another
// set of scripts - is not a choice, and the dialog asks again.
export const consentChoiceSchema = z.object({
  version: z.string(),
  decidedAt: z.iso.datetime(),
  categories: z.strictObject(
    Object.fromEntries(
      CONSENT_OPTIONAL_CATEGORIES.map((category) => [category, z.boolean()]),
    ) as Record<OptionalConsentCategory, z.ZodBoolean>,
  ),
});
