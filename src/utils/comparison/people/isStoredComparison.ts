import { z } from "zod";

import { MAX_COMPARED_PEOPLE } from "@/constants/comparison";
import { ComparisonMode, type StoredComparison } from "@/types/comparison";

const storedComparisonSchema = z.object({
  mode: z.enum(ComparisonMode),
  people: z
    .array(
      z.object({
        resultId: z.uuidv4(),
        slot: z
          .int()
          .min(0)
          .max(MAX_COMPARED_PEOPLE - 1),
        name: z.string().optional(),
      }),
    )
    .max(MAX_COMPARED_PEOPLE),
  isLettered: z.boolean(),
});

// Whether what was read from the storage is a comparison this app wrote. The
// storage is the browser's: anything else - an older shape, a change by hand -
// is not used.
export const isStoredComparison = (value: unknown): value is StoredComparison =>
  storedComparisonSchema.safeParse(value).success;
