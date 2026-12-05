import { z } from "zod";

// A stored choice. Anything else in the storage - another shape, another
// set of categories - is not a choice, and the banner asks again.
export const consentChoiceSchema = z.object({
  version: z.string(),
  decidedAt: z.iso.datetime(),
  categories: z.strictObject({ analytics: z.boolean() }),
});
